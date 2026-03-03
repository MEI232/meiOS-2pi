(function () {
  "use strict";

  const API_BASE = window.location.protocol === "file:" ? "http://127.0.0.1:3000" : "";

  const state = {
    backendOnline: false,
    systemInfo: null,
    currentPath: "/",
    homeDir: "/home/pi",
    selectedFilePath: null,
    terminalCwd: "/",
    terminalBusy: false,
    initialized: false,
  };

  const legacy = {
    changeDirectory: window.changeDirectory,
    createFile: window.createFile,
    openApp: window.open,
    showScript: window.showScript,
    showVersion: window.showVersion,
    shutdown: window.shutdown,
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function joinPath(basePath, childName) {
    if (!basePath || basePath === "/") {
      return `/${childName}`;
    }

    return `${basePath.replace(/\/$/, "")}/${childName}`;
  }

  function setStatusText(message, isError) {
    const statusNode = byId("pi-files-status");
    if (!statusNode) {
      return;
    }

    statusNode.textContent = message;
    statusNode.className = isError ? "pi-files-status pi-files-status-error" : "pi-files-status";
  }

  function setBackendIndicator(isOnline) {
    const indicator = byId("news");
    if (!indicator) {
      return;
    }

    indicator.style.display = "inline";
    indicator.style.marginLeft = "12px";
    indicator.textContent = isOnline ? "Pi Backend: online" : "Pi Backend: offline";
    indicator.style.color = isOnline ? "#b7ff8a" : "#ffd18a";
  }

  async function apiRequest(endpoint, options) {
    const requestOptions = {
      method: "GET",
      headers: {},
      ...(options || {}),
    };

    if (requestOptions.body && typeof requestOptions.body !== "string") {
      requestOptions.headers["Content-Type"] = "application/json";
      requestOptions.body = JSON.stringify(requestOptions.body);
    }

    const response = await fetch(`${API_BASE}${endpoint}`, requestOptions);
    const text = await response.text();

    let payload = {};
    if (text) {
      try {
        payload = JSON.parse(text);
      } catch {
        payload = { raw: text };
      }
    }

    if (!response.ok) {
      throw new Error(payload.error || payload.raw || `Request failed (${response.status})`);
    }

    return payload;
  }

  async function refreshSystemInfo() {
    const info = await apiRequest("/api/system/info");
    state.systemInfo = info;
    state.homeDir = info.homeDir || state.homeDir;

    if (!state.currentPath || state.currentPath === "/") {
      state.currentPath = state.homeDir;
    }

    if (!state.terminalCwd || state.terminalCwd === "/") {
      state.terminalCwd = state.homeDir;
    }
  }

  function renderFiles(entries) {
    const listNode = byId("pi-files-list");
    if (!listNode) {
      return;
    }

    listNode.innerHTML = "";

    if (!entries.length) {
      const emptyNode = document.createElement("p");
      emptyNode.textContent = "Directory is empty.";
      listNode.appendChild(emptyNode);
      return;
    }

    entries.forEach((entry) => {
      const row = document.createElement("div");
      row.className = "pi-files-row";

      const openButton = document.createElement("button");
      openButton.className = "pi-files-entry-btn";
      openButton.textContent = `${entry.isDirectory ? "DIR" : "FILE"} ${entry.name}`;

      if (entry.isDirectory) {
        openButton.addEventListener("click", () => {
          listDirectory(entry.path).catch((error) => setStatusText(error.message, true));
        });
      } else {
        openButton.addEventListener("click", () => {
          openFile(entry.path).catch((error) => setStatusText(error.message, true));
        });
      }

      row.appendChild(openButton);

      const meta = document.createElement("span");
      meta.className = "pi-files-meta";
      meta.textContent = entry.isDirectory ? "folder" : `${entry.size} bytes`;
      row.appendChild(meta);

      const deleteButton = document.createElement("button");
      deleteButton.className = "pi-files-delete-btn";
      deleteButton.textContent = "Delete";
      deleteButton.addEventListener("click", async () => {
        const okay = window.confirm(`Delete ${entry.path}?`);
        if (!okay) {
          return;
        }

        try {
          await apiRequest("/api/fs/delete", {
            method: "POST",
            body: { path: entry.path },
          });
          setStatusText(`Deleted ${entry.path}`, false);
          await listDirectory(state.currentPath);
        } catch (error) {
          setStatusText(error.message, true);
        }
      });
      row.appendChild(deleteButton);

      listNode.appendChild(row);
    });
  }

  async function listDirectory(requestedPath) {
    const targetPath = requestedPath || state.currentPath || state.homeDir || "/";
    const payload = await apiRequest(`/api/fs/list?path=${encodeURIComponent(targetPath)}`);

    state.currentPath = payload.path;

    const pathNode = byId("pi-files-path");
    if (pathNode) {
      pathNode.value = payload.path;
    }

    renderFiles(payload.entries || []);
    setStatusText(`Loaded ${payload.path}`, false);
  }

  async function openFile(filePath) {
    const payload = await apiRequest(`/api/fs/read?path=${encodeURIComponent(filePath)}`);
    state.selectedFilePath = payload.path;

    const editor = byId("pi-file-editor");
    const editorPath = byId("pi-file-editor-path");
    const editorContent = byId("pi-file-editor-content");

    if (editorPath) {
      editorPath.textContent = payload.path;
    }

    if (editorContent) {
      editorContent.value = payload.content || "";
    }

    if (editor) {
      editor.style.display = "block";
    }

    setStatusText(`Opened ${payload.path}`, false);
  }

  async function saveOpenFile() {
    if (!state.selectedFilePath) {
      setStatusText("No file is currently open.", true);
      return;
    }

    const editorContent = byId("pi-file-editor-content");
    const content = editorContent ? editorContent.value : "";

    await apiRequest("/api/fs/write", {
      method: "POST",
      body: {
        path: state.selectedFilePath,
        content,
      },
    });

    setStatusText(`Saved ${state.selectedFilePath}`, false);
    await listDirectory(state.currentPath);
  }

  async function createSystemFile() {
    if (!state.backendOnline) {
      if (typeof legacy.createFile === "function") {
        legacy.createFile();
      }
      return;
    }

    const fileName = window.prompt("File name (relative to current folder):");
    if (!fileName) {
      return;
    }

    const initialContent = window.prompt("Initial content:", "") || "";
    const fullPath = joinPath(state.currentPath || state.homeDir || "/", fileName.trim());

    try {
      await apiRequest("/api/fs/write", {
        method: "POST",
        body: {
          path: fullPath,
          content: initialContent,
        },
      });
      setStatusText(`Created ${fullPath}`, false);
      await listDirectory(state.currentPath);
    } catch (error) {
      setStatusText(error.message, true);
    }
  }

  async function createDirectory() {
    const directoryName = window.prompt("Directory name (relative to current folder):");
    if (!directoryName) {
      return;
    }

    const fullPath = joinPath(state.currentPath || state.homeDir || "/", directoryName.trim());

    try {
      await apiRequest("/api/fs/mkdir", {
        method: "POST",
        body: { path: fullPath },
      });
      setStatusText(`Created ${fullPath}`, false);
      await listDirectory(state.currentPath);
    } catch (error) {
      setStatusText(error.message, true);
    }
  }

  function closeEditor() {
    state.selectedFilePath = null;
    const editor = byId("pi-file-editor");
    if (editor) {
      editor.style.display = "none";
    }
  }

  function buildFilesUi() {
    const filesHeader = byId("files1");
    const filesBody = byId("files2");
    if (!filesBody) {
      return;
    }

    if (filesHeader) {
      filesHeader.textContent = "System Files";
    }

    ["file1", "file2", "file3", "file4", "file5"].forEach((id) => {
      const oldNode = byId(id);
      if (oldNode) {
        oldNode.style.display = "none";
      }
    });

    filesBody.innerHTML = `
      <div id="pi-files-root">
        <div class="pi-files-toolbar">
          <button id="pi-files-home-btn">Home</button>
          <button id="pi-files-up-btn">Up</button>
          <button id="pi-files-refresh-btn">Refresh</button>
          <button id="pi-files-new-file-btn">New File</button>
          <button id="pi-files-new-dir-btn">New Folder</button>
        </div>
        <div class="pi-files-path-row">
          <input id="pi-files-path" type="text" readonly value="/" />
        </div>
        <div id="pi-files-list" class="pi-files-list"></div>
        <div id="pi-file-editor" class="pi-file-editor" style="display:none;">
          <div id="pi-file-editor-path" class="pi-file-editor-path"></div>
          <textarea id="pi-file-editor-content" spellcheck="false"></textarea>
          <div class="pi-file-editor-actions">
            <button id="pi-file-save-btn">Save</button>
            <button id="pi-file-close-btn">Close</button>
          </div>
        </div>
        <div id="pi-files-status" class="pi-files-status"></div>
      </div>
    `;

    byId("pi-files-home-btn").addEventListener("click", () => {
      listDirectory(state.homeDir).catch((error) => setStatusText(error.message, true));
    });

    byId("pi-files-up-btn").addEventListener("click", () => {
      const parent = state.currentPath === "/" ? "/" : state.currentPath.replace(/\/[^/]+$/, "") || "/";
      listDirectory(parent).catch((error) => setStatusText(error.message, true));
    });

    byId("pi-files-refresh-btn").addEventListener("click", () => {
      listDirectory(state.currentPath).catch((error) => setStatusText(error.message, true));
    });

    byId("pi-files-new-file-btn").addEventListener("click", () => {
      createSystemFile().catch((error) => setStatusText(error.message, true));
    });

    byId("pi-files-new-dir-btn").addEventListener("click", () => {
      createDirectory().catch((error) => setStatusText(error.message, true));
    });

    byId("pi-file-save-btn").addEventListener("click", () => {
      saveOpenFile().catch((error) => setStatusText(error.message, true));
    });

    byId("pi-file-close-btn").addEventListener("click", closeEditor);
  }

  function appendTerminalLine(text, className) {
    const history = byId("pi-terminal-history");
    if (!history) {
      return;
    }

    const node = document.createElement("div");
    node.className = className;
    node.textContent = text;
    history.appendChild(node);
    history.scrollTop = history.scrollHeight;
  }

  async function runTerminalCommand(command) {
    if (!command.trim()) {
      return;
    }

    if (!state.backendOnline) {
      appendTerminalLine("Backend offline. Start the Pi runtime service first.", "console-output-log");
      return;
    }

    if (state.terminalBusy) {
      appendTerminalLine("Terminal is busy. Wait for current command to finish.", "console-output-log");
      return;
    }

    state.terminalBusy = true;
    appendTerminalLine(`$ ${command}`, "console-input-log");

    const input = byId("pi-terminal-input");
    if (input) {
      input.disabled = true;
    }

    try {
      const payload = await apiRequest("/api/terminal/run", {
        method: "POST",
        body: {
          command,
          cwd: state.terminalCwd || state.currentPath || state.homeDir || "/",
        },
      });

      state.terminalCwd = payload.cwd || state.terminalCwd;

      if (payload.stdout) {
        appendTerminalLine(payload.stdout, "console-output-log");
      }

      if (payload.stderr) {
        appendTerminalLine(payload.stderr, "console-output-log pi-terminal-error");
      }

      appendTerminalLine(`[exit ${payload.code}] ${state.terminalCwd}`, "console-output-log");
    } catch (error) {
      appendTerminalLine(error.message, "console-output-log pi-terminal-error");
    }

    state.terminalBusy = false;
    if (input) {
      input.disabled = false;
      input.focus();
    }
  }

  function buildTerminalUi() {
    const terminal = document.querySelector("#appStore .console");
    if (!terminal) {
      return;
    }

    terminal.innerHTML = `
      <div id="pi-terminal-history" class="console-history"></div>
      <form id="pi-terminal-form" class="pi-terminal-form">
        <span class="pi-terminal-prefix">$</span>
        <input id="pi-terminal-input" class="console-input" type="text" autocomplete="off" spellcheck="false" placeholder="Type a bash command" />
      </form>
    `;

    appendTerminalLine("System terminal ready. Commands run on the Raspberry Pi host.", "console-output-log");

    const form = byId("pi-terminal-form");
    const input = byId("pi-terminal-input");

    if (form && input) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const command = input.value;
        input.value = "";
        runTerminalCommand(command).catch((error) => appendTerminalLine(error.message, "console-output-log pi-terminal-error"));
      });
    }
  }

  async function systemPowerAction(action) {
    if (!state.backendOnline) {
      if (action === "shutdown" && typeof legacy.shutdown === "function") {
        legacy.shutdown();
      }
      return;
    }

    const confirmed = window.confirm(action === "shutdown" ? "Shutdown this Raspberry Pi now?" : "Restart this Raspberry Pi now?");
    if (!confirmed) {
      return;
    }

    try {
      await apiRequest(`/api/system/${action === "shutdown" ? "shutdown" : "reboot"}`, {
        method: "POST",
        body: {},
      });

      if (action === "shutdown" && typeof legacy.shutdown === "function") {
        legacy.shutdown();
      }
    } catch (error) {
      window.alert(`Power action failed: ${error.message}`);
    }
  }

  function showBackendConfig() {
    if (!state.backendOnline) {
      if (typeof legacy.showScript === "function") {
        legacy.showScript();
      }
      return;
    }

    if (typeof window.open === "function") {
      window.open("txtViewer");
    }

    const title = byId("theTextTitle");
    const text = byId("theText");

    if (title) {
      title.textContent = "Raspberry Pi Runtime";
    }

    if (text) {
      text.innerHTML = `Backend URL: ${API_BASE || window.location.origin}<br>Filesystem root: ${state.systemInfo ? state.systemInfo.fsRoot : "unknown"}<br>Current directory: ${state.currentPath}<br>Host: ${state.systemInfo ? state.systemInfo.hostname : "unknown"}`;
    }
  }

  function mapLegacyDirectory(alias) {
    if (!alias) {
      return state.currentPath || state.homeDir || "/";
    }

    if (alias === "system" || alias === "meiOS") {
      return "/";
    }

    if (alias === "apps") {
      return "/usr/share/applications";
    }

    if (alias === "chrome") {
      return "/usr/bin";
    }

    if (alias.startsWith("/")) {
      return alias;
    }

    return joinPath(state.currentPath || state.homeDir || "/", alias);
  }

  function attachMenuRestartAction() {
    const dropDown = byId("appTitleDrop");
    if (!dropDown) {
      return;
    }

    const existingRestart = dropDown.querySelector('a[href="javascript:restartSystem()"]');
    if (existingRestart) {
      existingRestart.id = "pi-restart-action";
      return;
    }

    if (byId("pi-restart-action")) {
      return;
    }

    const restartLink = document.createElement("a");
    restartLink.id = "pi-restart-action";
    restartLink.href = "javascript:restartSystem()";
    restartLink.textContent = "Restart";

    const shutdownLink = dropDown.querySelector('a[href="javascript:shutdown()"]');
    if (shutdownLink && shutdownLink.nextSibling) {
      dropDown.insertBefore(restartLink, shutdownLink.nextSibling);
    } else {
      dropDown.appendChild(restartLink);
    }
  }

  function patchOpenHandler() {
    if (typeof legacy.openApp !== "function") {
      return;
    }

    window.open = function patchedOpen(appId) {
      legacy.openApp(appId);

      if (appId === "files" && state.backendOnline) {
        listDirectory(state.currentPath || state.homeDir || "/").catch((error) => setStatusText(error.message, true));
      }

      if (appId === "store") {
        const terminalInput = byId("pi-terminal-input");
        if (terminalInput) {
          terminalInput.focus();
        }
      }
    };
  }

  function patchPublicApi() {
    window.shutdown = function patchedShutdown() {
      systemPowerAction("shutdown").catch((error) => window.alert(error.message));
    };

    window.restartSystem = function restartSystem() {
      systemPowerAction("reboot").catch((error) => window.alert(error.message));
    };

    window.changeDirectory = function patchedChangeDirectory(alias) {
      if (!state.backendOnline) {
        if (typeof legacy.changeDirectory === "function") {
          legacy.changeDirectory(alias);
        }
        return;
      }

      const targetPath = mapLegacyDirectory(alias);
      if (typeof window.open === "function") {
        window.open("files");
      }
      listDirectory(targetPath).catch((error) => setStatusText(error.message, true));
    };

    window.createFile = function patchedCreateFile() {
      createSystemFile().catch((error) => setStatusText(error.message, true));
    };

    window.showScript = function patchedShowScript() {
      showBackendConfig();
    };

    window.showVersion = function patchedShowVersion() {
      if (!state.backendOnline || !state.systemInfo) {
        if (typeof legacy.showVersion === "function") {
          legacy.showVersion();
        }
        return;
      }

      const infoTitle = byId("sysInfo1");
      const infoBody = byId("sysInfo2");

      if (infoTitle) {
        infoTitle.innerHTML = `meiOS Raspberry Pi Runtime<br>${state.systemInfo.platform} ${state.systemInfo.release}`;
      }

      if (infoBody) {
        infoBody.innerHTML = `Host: ${state.systemInfo.hostname}<br>User: ${state.systemInfo.user}<br>Home: ${state.systemInfo.homeDir}<br>Filesystem root: ${state.systemInfo.fsRoot}`;
      }
    };
  }

  async function detectBackend() {
    try {
      await apiRequest("/api/health");
      state.backendOnline = true;
      await refreshSystemInfo();
    } catch {
      state.backendOnline = false;
    }

    setBackendIndicator(state.backendOnline);
  }

  async function initialize() {
    if (state.initialized) {
      return;
    }

    state.initialized = true;

    attachMenuRestartAction();
    buildFilesUi();
    buildTerminalUi();
    patchOpenHandler();
    patchPublicApi();

    await detectBackend();

    if (state.backendOnline) {
      listDirectory(state.currentPath || state.homeDir || "/").catch((error) => setStatusText(error.message, true));
      window.showVersion();
    } else {
      setStatusText("Backend offline. Start pi-runtime/server.js on Raspberry Pi.", true);
      appendTerminalLine("Backend offline. Terminal commands are disabled.", "console-output-log pi-terminal-error");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initialize().catch((error) => console.error(error));
    });
  } else {
    initialize().catch((error) => console.error(error));
  }
})();
