# MEI232os Pi Runtime Backend

Run locally on Raspberry Pi:

```bash
node pi-runtime/server.js
```

Environment variables:

- `MEIOS_HOST` (default `127.0.0.1`)
- `MEIOS_PORT` (default `3000`)
- `MEIOS_STATIC_ROOT` (default project root)
- `MEIOS_FS_ROOT` (default `/`)
- `MEIOS_MAX_BODY_BYTES` (default `1048576`)
- `MEIOS_MAX_FILE_BYTES` (default `1048576`)
- `MEIOS_MAX_OUTPUT_BYTES` (default `65536`)
- `MEIOS_COMMAND_TIMEOUT_MS` (default `20000`)

Main API routes:

- `GET /api/health`
- `GET /api/system/info`
- `POST /api/system/shutdown`
- `POST /api/system/reboot`
- `GET /api/fs/list?path=/path`
- `GET /api/fs/read?path=/path/file.txt`
- `POST /api/fs/write` with `{ "path": "...", "content": "..." }`
- `POST /api/fs/mkdir` with `{ "path": "..." }`
- `POST /api/fs/delete` with `{ "path": "..." }`
- `POST /api/terminal/run` with `{ "command": "ls -la", "cwd": "/home/pi" }`
