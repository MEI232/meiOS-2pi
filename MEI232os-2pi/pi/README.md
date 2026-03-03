# Raspberry Pi Deployment (Desktop Replacement)

This project now supports Raspberry Pi desktop-replacement mode with:

- boot to web desktop in Chromium kiosk mode
- real system shutdown and reboot
- real filesystem browser/editor (host files)
- bash command execution from the terminal app
- persistence across reboots via systemd + normal Linux filesystem

## 1) Install on Raspberry Pi

From the project root on the Pi:

```bash
sudo PI_USER=pi ./pi/install.sh
```

Replace `pi` if your login user is different.

The installer will:

- copy the app to `/opt/mei232os`
- install dependencies (`nodejs`, `chromium-browser`, X11 tools)
- enable `meios-backend.service` (auto-start on boot)
- configure Chromium kiosk autostart for your desktop session
- grant limited passwordless sudo for `shutdown` and `reboot`

## 2) Configure auto-login desktop mode

Use Raspberry Pi configuration:

```bash
sudo raspi-config
```

Set:

- `System Options` -> `Boot / Auto Login` -> `Desktop Autologin`

Then reboot:

```bash
sudo reboot
```

## 3) Verify runtime after boot

Check backend service:

```bash
systemctl status meios-backend.service
```

Check API health:

```bash
curl http://127.0.0.1:3000/api/health
```

## 4) Update after code changes

From project root on Pi:

```bash
sudo PI_USER=pi ./pi/install.sh
```

This redeploys files and restarts service config.

## Notes

- Power actions require the generated `/etc/sudoers.d/meios-backend` entry.
- Files app now targets real host files, not the old in-memory 5-file store.
- Terminal now runs real bash commands on the Pi host.
- Browser should open `http://127.0.0.1:3000/` (not `file:///...`).
