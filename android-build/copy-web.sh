#!/usr/bin/env bash
# Copies the web app (repository root) into www/ for the Android build.
set -euo pipefail
cd "$(dirname "$0")"
rm -rf www && mkdir -p www/lib
cp ../index.html ../manifest.json ../icon-192.png ../icon-512.png ../firebase-config.js www/
cp ../lib/firebase.js ../lib/capacitor.js www/lib/
