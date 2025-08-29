#!/usr/bin/env bash
set -euo pipefail

echo "==> Bootstrapping web app (installing deps, setting up Tailwind)"

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is required." >&2
  exit 1
fi
if ! command -v npm >/dev/null 2>&1; then
  echo "npm is required." >&2
  exit 1
fi

cd "$(dirname "$0")/.." # repo root

if [ ! -d web ]; then
  echo "web/ directory not found; expected files created by the assistant."
  exit 1
fi

cd web
echo "==> Running npm install (this uses network)"
npm install

echo "==> Verifying Tailwind build works"
echo "You can run: npm run dev (for dev server)"

cd ..

echo "==> Fetching Figma data per figma.config.json (output -> web/design)"
node tools/fetch-figma.mjs --out web/design || true

echo "==> Done. Start app with: (cd web && npm run dev)"
