#!/bin/bash
cd "$(dirname "$0")" || exit 1
umask 077
mkdir -p "$HOME/Library/Logs"
DSD_TERMINAL=1 /bin/sh "./Dynamic Social Democracy.app/Contents/MacOS/DSD" 2>&1 | tee "$HOME/Library/Logs/DSD-launch.log"
echo "Launcher exited with status ${PIPESTATUS[0]}"
read -r -p "Press Return to close."
