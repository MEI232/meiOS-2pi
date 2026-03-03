"use strict";

const http = require("http");
const fs = require("fs");
const fsp = fs.promises;
const path = require("path");
const os = require("os");
const { spawn } = require("child_process");

const HOST = process.env.MEIOS_HOST || "127.0.0.1";
const PORT = Number.parseInt(process.env.MEIOS_PORT || "3000", 10);
const STATIC_ROOT = path.resolve(process.env.MEIOS_STATIC_ROOT || path.resolve(__dirname, ".."));
const FS_ROOT = path.resolve(process.env.MEIOS_FS_ROOT || "/");
const MAX_BODY_BYTES = Number.parseInt(process.env.MEIOS_MAX_BODY_BYTES || "1048576", 10);
const MAX_FILE_BYTES = Number.parseInt(process.env.MEIOS_MAX_FILE_BYTES || "1048576", 10);
const MAX_OUTPUT_BYTES = Number.parseInt(process.env.MEIOS_MAX_OUTPUT_BYTES || "65536", 10);
const COMMAND_TIMEOUT_MS = Number.parseInt(process.env.MEIOS_COMMAND_TIMEOUT_MS || "20000", 10);

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp3": "audio/mpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".wav": "audio/wav",
};

function setCorsHeaders(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function sendJson(res, statusCode, payload) {
  setCorsHeaders(res);
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function sendText(res, statusCode, payload) {
  setCorsHeaders(res);
  res.writeHead(statusCode, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(payload);
}

function streamFile(res, filePath) {
  const extension = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[extension] || "application/octet-stream";

  setCorsHeaders(res);
  res.writeHead(200, { "Content-Type": contentType });

  const stream = fs.createReadStream(filePath);
  stream.on("error", () => {
    if (!res.headersSent) {
      sendText(res, 500, "Unable to read static file.");
    } else {
      res.end();
    }
  });
  stream.pipe(res);
}

async function readJsonBody(req, maxBytes = MAX_BODY_BYTES) {
  return new Promise((resolve, reject) => {
    let total = 0;
    let chunks = "";

    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error("Request body too large."));
        req.destroy();
        return;
      }
      chunks += chunk.toString("utf8");
    });

    req.on("end", () => {
      if (!chunks.trim()) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(chunks));
      } catch {
        reject(new Error("Invalid JSON request body."));
      }
    });

    req.on("error", (error) => reject(error));
  });
}

function isPathAllowed(resolvedPath) {
  if (FS_ROOT === "/") {
    return true;
  }

  return resolvedPath === FS_ROOT || resolvedPath.startsWith(`${FS_ROOT}${path.sep}`);
}

function resolveFsPath(rawPath) {
  const fallbackPath = os.homedir();
  const requestedPath = typeof rawPath === "string" && rawPath.trim() ? rawPath.trim() : fallbackPath;

  const absolutePath = path.isAbsolute(requestedPath)
    ? path.resolve(requestedPath)
    : path.resolve(path.join(os.homedir(), requestedPath));

  if (!isPathAllowed(absolutePath)) {
    throw new Error(`Path is outside allowed root: ${FS_ROOT}`);
  }

  return absolutePath;
}

function truncateOutput(value, maxBytes) {
  const buffer = Buffer.from(value, "utf8");
  if (buffer.length <= maxBytes) {
    return value;
  }

  return `${buffer.subarray(0, maxBytes).toString("utf8")}\n...[truncated]`;
}

function runBash(command, options = {}) {
  const cwd = options.cwd || os.homedir();
  const timeoutMs = Number.isFinite(options.timeoutMs) ? options.timeoutMs : COMMAND_TIMEOUT_MS;

  return new Promise((resolve) => {
    const child = spawn("/bin/bash", ["-lc", command], {
      cwd,
      env: {
        ...process.env,
        TERM: process.env.TERM || "xterm-256color",
      },
    });

    let stdout = "";
    let stderr = "";
    let timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGTERM");
    }, timeoutMs);

    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString("utf8");
      stdout = truncateOutput(stdout, MAX_OUTPUT_BYTES);
    });

    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString("utf8");
      stderr = truncateOutput(stderr, MAX_OUTPUT_BYTES);
    });

    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({
        code: code ?? 0,
        cwd,
        stdout,
        stderr,
        timedOut,
      });
    });

    child.on("error", (error) => {
      clearTimeout(timer);
      resolve({
        code: 1,
        cwd,
        stdout,
        stderr: `${stderr}\n${error.message}`.trim(),
        timedOut,
      });
    });
  });
}

async function runPowerCommand(mode) {
  const command =
    mode === "shutdown"
      ? "sudo -n /sbin/shutdown -h now || sudo -n /usr/sbin/shutdown -h now || sudo -n shutdown -h now"
      : "sudo -n /sbin/reboot || sudo -n /usr/sbin/reboot || sudo -n reboot";

  return runBash(command, { cwd: "/", timeoutMs: 10000 });
}

async function listDirectory(rawPath) {
  const directoryPath = resolveFsPath(rawPath);
  const stats = await fsp.stat(directoryPath);

  if (!stats.isDirectory()) {
    throw new Error("Path is not a directory.");
  }

  const entries = await fsp.readdir(directoryPath, { withFileTypes: true });
  const mappedEntries = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(directoryPath, entry.name);
      let size = 0;
      let mtime = 0;

      try {
        const entryStats = await fsp.stat(entryPath);
        size = entryStats.size;
        mtime = entryStats.mtimeMs;
      } catch {
        size = 0;
        mtime = 0;
      }

      return {
        name: entry.name,
        path: entryPath,
        isDirectory: entry.isDirectory(),
        size,
        mtime,
      };
    })
  );

  mappedEntries.sort((a, b) => {
    if (a.isDirectory !== b.isDirectory) {
      return a.isDirectory ? -1 : 1;
    }

    return a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
  });

  return {
    path: directoryPath,
    parent: path.dirname(directoryPath),
    entries: mappedEntries,
  };
}

async function readFileContents(rawPath) {
  const filePath = resolveFsPath(rawPath);
  const stats = await fsp.stat(filePath);

  if (stats.isDirectory()) {
    throw new Error("Path is a directory.");
  }

  if (stats.size > MAX_FILE_BYTES) {
    throw new Error(`File exceeds ${MAX_FILE_BYTES} bytes.`);
  }

  const content = await fsp.readFile(filePath, "utf8");

  return {
    path: filePath,
    size: stats.size,
    content,
  };
}

async function writeFileContents(rawPath, content) {
  const filePath = resolveFsPath(rawPath);
  const parentDirectory = path.dirname(filePath);

  await fsp.mkdir(parentDirectory, { recursive: true });
  await fsp.writeFile(filePath, content ?? "", "utf8");

  const stats = await fsp.stat(filePath);

  return {
    path: filePath,
    size: stats.size,
    updatedAt: stats.mtimeMs,
  };
}

async function makeDirectory(rawPath) {
  const directoryPath = resolveFsPath(rawPath);
  await fsp.mkdir(directoryPath, { recursive: true });
  return { path: directoryPath };
}

async function deletePath(rawPath) {
  const targetPath = resolveFsPath(rawPath);
  if (targetPath === "/" || targetPath === FS_ROOT) {
    throw new Error("Refusing to delete filesystem root.");
  }
  await fsp.rm(targetPath, { recursive: true, force: true });
  return { path: targetPath };
}

async function handleApi(req, res, urlObject) {
  if (req.method === "OPTIONS") {
    setCorsHeaders(res);
    res.writeHead(204);
    res.end();
    return true;
  }

  if (req.method === "GET" && urlObject.pathname === "/api/health") {
    sendJson(res, 200, {
      ok: true,
      now: Date.now(),
      staticRoot: STATIC_ROOT,
      fsRoot: FS_ROOT,
    });
    return true;
  }

  if (req.method === "GET" && urlObject.pathname === "/api/system/info") {
    sendJson(res, 200, {
      hostname: os.hostname(),
      platform: os.platform(),
      release: os.release(),
      arch: os.arch(),
      uptime: os.uptime(),
      user: os.userInfo().username,
      homeDir: os.homedir(),
      cwd: process.cwd(),
      fsRoot: FS_ROOT,
    });
    return true;
  }

  if (req.method === "POST" && urlObject.pathname === "/api/system/shutdown") {
    const result = await runPowerCommand("shutdown");
    const success = result.code === 0;

    sendJson(res, success ? 200 : 500, {
      ok: success,
      action: "shutdown",
      ...result,
    });
    return true;
  }

  if (req.method === "POST" && urlObject.pathname === "/api/system/reboot") {
    const result = await runPowerCommand("reboot");
    const success = result.code === 0;

    sendJson(res, success ? 200 : 500, {
      ok: success,
      action: "reboot",
      ...result,
    });
    return true;
  }

  if (req.method === "GET" && urlObject.pathname === "/api/fs/list") {
    try {
      const payload = await listDirectory(urlObject.searchParams.get("path"));
      sendJson(res, 200, payload);
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
    return true;
  }

  if (req.method === "GET" && urlObject.pathname === "/api/fs/read") {
    try {
      const payload = await readFileContents(urlObject.searchParams.get("path"));
      sendJson(res, 200, payload);
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
    return true;
  }

  if (req.method === "POST" && urlObject.pathname === "/api/fs/write") {
    try {
      const body = await readJsonBody(req);
      const payload = await writeFileContents(body.path, body.content);
      sendJson(res, 200, payload);
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
    return true;
  }

  if (req.method === "POST" && urlObject.pathname === "/api/fs/mkdir") {
    try {
      const body = await readJsonBody(req);
      const payload = await makeDirectory(body.path);
      sendJson(res, 200, payload);
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
    return true;
  }

  if (req.method === "POST" && urlObject.pathname === "/api/fs/delete") {
    try {
      const body = await readJsonBody(req);
      const payload = await deletePath(body.path);
      sendJson(res, 200, payload);
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
    return true;
  }

  if (req.method === "POST" && urlObject.pathname === "/api/terminal/run") {
    try {
      const body = await readJsonBody(req);
      const command = typeof body.command === "string" ? body.command.trim() : "";
      if (!command) {
        sendJson(res, 400, { error: "A command is required." });
        return true;
      }

      const targetCwd = resolveFsPath(body.cwd);
      const payload = await runBash(command, { cwd: targetCwd });

      sendJson(res, 200, payload);
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
    return true;
  }

  return false;
}

async function serveStatic(req, res, urlObject) {
  const requestedPath = decodeURIComponent(urlObject.pathname);
  const safePath = requestedPath === "/" ? "/index.html" : requestedPath;
  const absolutePath = path.resolve(path.join(STATIC_ROOT, `.${safePath}`));

  if (!absolutePath.startsWith(STATIC_ROOT)) {
    sendText(res, 403, "Forbidden.");
    return;
  }

  try {
    const stats = await fsp.stat(absolutePath);

    if (stats.isDirectory()) {
      const indexPath = path.join(absolutePath, "index.html");
      const indexStats = await fsp.stat(indexPath);
      if (!indexStats.isFile()) {
        sendText(res, 404, "Not found.");
        return;
      }

      streamFile(res, indexPath);
      return;
    }

    if (!stats.isFile()) {
      sendText(res, 404, "Not found.");
      return;
    }

    streamFile(res, absolutePath);
  } catch {
    sendText(res, 404, "Not found.");
  }
}

const server = http.createServer(async (req, res) => {
  if (!req.url) {
    sendText(res, 400, "Invalid request.");
    return;
  }

  const hostHeader = req.headers.host || `${HOST}:${PORT}`;

  try {
    const urlObject = new URL(req.url, `http://${hostHeader}`);
    const isApiRequest = urlObject.pathname.startsWith("/api/");

    if (isApiRequest) {
      const handled = await handleApi(req, res, urlObject);
      if (!handled) {
        sendJson(res, 404, { error: "API route not found." });
      }
      return;
    }

    await serveStatic(req, res, urlObject);
  } catch (error) {
    sendJson(res, 500, { error: `Server error: ${error.message}` });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`MEI232os Pi runtime listening on http://${HOST}:${PORT}`);
  console.log(`Static root: ${STATIC_ROOT}`);
  console.log(`Filesystem root: ${FS_ROOT}`);
});
