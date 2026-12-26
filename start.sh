#!/usr/bin/env bash
# Build the Vite app into PROJECT_DIR/dist, declare it as the static deployment
# output, and serve it in the foreground on $PORT (default 3000).
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
DIST_DIR="$PROJECT_DIR/dist"
PORT="${PORT:-3000}"
export PORT DIST_DIR

run() {
  local label="$1"
  shift
  printf '\n[start] %s\n' "$label"
  /usr/bin/time -p "$@"
}

cd "$PROJECT_DIR"

run "prepare worker metadata directory" mkdir -p "$WEB_DIR"

# Install dependencies only when node_modules is missing or older than the manifests.
if [[ ! -d node_modules/vite ]] || [[ ! -f node_modules/.package-lock.json ]] \
  || [[ package.json -nt node_modules/.package-lock.json ]] \
  || [[ package-lock.json -nt node_modules/.package-lock.json ]]; then
  run "install dependencies" npm ci --no-audit --no-fund
  run "record dependency install" touch node_modules/.package-lock.json
else
  run "verify installed dependencies" test -d node_modules/vite
fi

# Build on every start so the served bundle always matches the current source.
run "build production bundle into dist/" npm run build
run "verify built index.html exists" test -f "$DIST_DIR/index.html"

# Publish deployment metadata only after the build has been verified.
run "write deployment-output.json" node -e '
const fs = require("node:fs");
const path = require("node:path");
const [project, webDir] = process.argv.slice(1);
const output = { project, directory: path.resolve(project, "dist") };
const target = path.join(webDir, "deployment-output.json");
const temporary = target + "." + process.pid + ".tmp";
fs.writeFileSync(temporary, JSON.stringify(output));
fs.renameSync(temporary, target);
console.log(JSON.stringify(output));
' "$PROJECT_DIR" "$WEB_DIR"

# Serve the built static files in the foreground.
printf '\n[start] serving %s on http://0.0.0.0:%s\n' "$DIST_DIR" "$PORT"
exec /usr/bin/time -p node --input-type=module - <<'SERVER'
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';

const root = resolve(process.env.DIST_DIR || 'dist');
const port = Number(process.env.PORT || 3000);
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.txt': 'text/plain; charset=utf-8',
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', ...headers });
  res.end(body);
}

const server = createServer((req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      send(res, 405, 'Method not allowed', { Allow: 'GET, HEAD' });
      return;
    }
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch {
      send(res, 400, 'Bad request');
      return;
    }
    let file = resolve(root, '.' + pathname);
    if (file !== root && !file.startsWith(root + sep)) {
      send(res, 403, 'Forbidden');
      return;
    }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    // Single-page app fallback for extension-less navigation routes.
    if (!existsSync(file) && extname(pathname) === '') file = join(root, 'index.html');
    if (!existsSync(file) || !statSync(file).isFile()) {
      send(res, 404, 'Not found');
      return;
    }
    const stat = statSync(file);
    const ext = extname(file).toLowerCase();
    res.writeHead(200, {
      'Content-Type': mime[ext] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    res.end(readFileSync(file));
  } catch (error) {
    send(res, 500, 'Internal server error');
  }
});

server.on('error', (error) => {
  console.error('Static server error:', error.message);
  process.exit(1);
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Static server ready: http://0.0.0.0:${port} -> ${root}`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => process.exit(0));
}
SERVER
