#!/usr/bin/env bash
set -euo pipefail

if [[ "${EUID}" -ne 0 ]]; then
  echo "Run this installer with sudo."
  exit 1
fi

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
INSTALL_ROOT="${INSTALL_ROOT:-/opt/mei232os}"
PI_USER="${PI_USER:-${SUDO_USER:-pi}}"

if ! id "${PI_USER}" >/dev/null 2>&1; then
  echo "User '${PI_USER}' does not exist. Set PI_USER to your Raspberry Pi login user."
  exit 1
fi

PI_HOME="$(getent passwd "${PI_USER}" | cut -d: -f6)"
if [[ -z "${PI_HOME}" ]]; then
  echo "Could not resolve home directory for '${PI_USER}'."
  exit 1
fi

echo "Installing runtime packages..."
apt-get update
apt-get install -y rsync xserver-xorg x11-xserver-utils openbox
if ! command -v node >/dev/null 2>&1; then
  apt-get install -y nodejs
fi
if ! apt-get install -y chromium-browser; then
  apt-get install -y chromium
fi

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is not available after installation. Install Node.js manually, then re-run this script."
  exit 1
fi

echo "Deploying MEI232os files to ${INSTALL_ROOT}..."
mkdir -p "${INSTALL_ROOT}"
if [[ "$(realpath "${PROJECT_ROOT}")" != "$(realpath "${INSTALL_ROOT}")" ]]; then
  rsync -a --delete "${PROJECT_ROOT}/" "${INSTALL_ROOT}/"
fi

BACKEND_SERVICE_PATH="/etc/systemd/system/meios-backend.service"

echo "Writing ${BACKEND_SERVICE_PATH}..."
cat > "${BACKEND_SERVICE_PATH}" <<SERVICE
[Unit]
Description=MEI232os Raspberry Pi backend
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=${PI_USER}
WorkingDirectory=${INSTALL_ROOT}
Environment=MEIOS_HOST=127.0.0.1
Environment=MEIOS_PORT=3000
Environment=MEIOS_STATIC_ROOT=${INSTALL_ROOT}
Environment=MEIOS_FS_ROOT=/
ExecStart=/usr/bin/env node ${INSTALL_ROOT}/pi-runtime/server.js
Restart=always
RestartSec=2

[Install]
WantedBy=multi-user.target
SERVICE

SUDOERS_PATH="/etc/sudoers.d/meios-backend"
echo "Granting power-control sudo permissions for ${PI_USER} in ${SUDOERS_PATH}..."
cat > "${SUDOERS_PATH}" <<SUDOERS
${PI_USER} ALL=(root) NOPASSWD: /sbin/shutdown, /usr/sbin/shutdown, /sbin/reboot, /usr/sbin/reboot
SUDOERS
chmod 0440 "${SUDOERS_PATH}"

AUTOSTART_DIR="${PI_HOME}/.config/lxsession/LXDE-pi"
AUTOSTART_FILE="${AUTOSTART_DIR}/autostart"
mkdir -p "${AUTOSTART_DIR}"

echo "Configuring Chromium kiosk autostart at ${AUTOSTART_FILE}..."
cat > "${AUTOSTART_FILE}" <<AUTOSTART
@xset s off
@xset -dpms
@xset s noblank
@sh -c 'chromium-browser --kiosk --incognito --disable-infobars --app=http://127.0.0.1:3000/ || chromium --kiosk --incognito --disable-infobars --app=http://127.0.0.1:3000/'
AUTOSTART

chown -R "${PI_USER}:${PI_USER}" "${PI_HOME}/.config"

echo "Enabling backend service..."
systemctl daemon-reload
systemctl enable --now meios-backend.service

echo
echo "Installation complete."
echo "1) Ensure your Pi is set to auto-login desktop mode (raspi-config > System Options > Boot / Auto Login)."
echo "2) Reboot: sudo reboot"
