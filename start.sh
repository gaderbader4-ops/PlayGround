#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

OPENCODE_WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
PORT="${PORT:-3000}"

timed() {
  local label="$1"
  shift
  local started ended status
  started=$(date +%s%N)
  set +e
  "$@"
  status=$?
  set -e
  ended=$(date +%s%N)
  printf '[timing] %s: %d ms (exit %d)\n' "$label" "$(( (ended - started) / 1000000 ))" "$status" >&2
  return "$status"
}

write_deployment_output() {
  mkdir -p "$OPENCODE_WEB_DIR"
  printf '{"project":"%s","directory":"%s"}\n' "$PROJECT_DIR" "$PROJECT_DIR/dist" > "$OPENCODE_WEB_DIR/deployment-output.json"
}
timed "write deployment-output.json" write_deployment_output

install_dependencies() {
  local stamp="$OPENCODE_WEB_DIR/dependencies-stamp"
  local hash
  hash="$(node -e "const {createHash}=require('node:crypto');const {readFileSync,existsSync}=require('node:fs');const h=createHash('sha256').update(readFileSync('package.json'));if(existsSync('package-lock.json'))h.update(readFileSync('package-lock.json'));process.stdout.write(h.digest('hex'))")"

  local recorded=""
  if [[ -f "$stamp" ]]; then
    recorded="$(cat "$stamp")"
  elif [[ -f "$OPENCODE_WEB_DIR/default-dependencies" ]]; then
    recorded="$(cat "$OPENCODE_WEB_DIR/default-dependencies")"
  fi

  if [[ -x node_modules/.bin/vite && -d node_modules/three && "$recorded" == "$hash" ]]; then
    printf '%s\n' "$hash" > "$stamp"
    return 0
  fi

  if [[ -f package-lock.json ]]; then
    npm ci --no-audit --no-fund
  else
    npm install --no-audit --no-fund
  fi
  mkdir -p "$OPENCODE_WEB_DIR"
  printf '%s\n' "$hash" > "$stamp"
}
timed "install dependencies" install_dependencies

build_if_needed() {
  local rebuild=0
  if [[ ! -f dist/index.html || ! -d dist/assets ]]; then
    rebuild=1
  elif [[ -n "$(find src public index.html vite.config.js package.json package-lock.json -newer dist/index.html -print -quit 2>/dev/null)" ]]; then
    rebuild=1
  fi

  if [[ "$rebuild" == 1 ]]; then
    ./node_modules/.bin/vite build --base ./
  else
    echo "[start] dist is up to date; skipping build" >&2
  fi
}
timed "build" build_if_needed

if [[ ! -f dist/index.html ]]; then
  echo "[start] build did not produce dist/index.html" >&2
  exit 1
fi

echo "[start] serving $PROJECT_DIR/dist on 0.0.0.0:$PORT" >&2
printf '[timing] serve static: starting at %s\n' "$(date -Is)" >&2
export PORT
exec node --input-type=module - <<'NODE'
import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { extname, join, resolve, sep } from 'node:path'

const started = Date.now()
const port = Number(process.env.PORT || 3000)
const root = resolve(process.cwd(), 'dist')
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.glb': 'model/gltf-binary',
}

const server = createServer((req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' })
      res.end('Method Not Allowed')
      return
    }
    const parsed = new URL(req.url || '/', 'http://localhost')
    let pathname
    try {
      pathname = decodeURIComponent(parsed.pathname)
    } catch {
      res.writeHead(400)
      res.end('Bad Request')
      return
    }
    let file = resolve(root, '.' + pathname)
    if (file !== root && !file.startsWith(root + sep)) {
      res.writeHead(403)
      res.end('Forbidden')
      return
    }
    let stat
    try {
      stat = statSync(file)
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Not found')
      return
    }
    if (stat.isDirectory()) {
      file = join(file, 'index.html')
      try {
        stat = statSync(file)
      } catch {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
        res.end('Not found')
        return
      }
    }
    res.writeHead(200, {
      'Content-Type': mime[extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    })
    if (req.method === 'HEAD') {
      res.end()
      return
    }
    const stream = createReadStream(file)
    stream.on('error', () => {
      if (!res.headersSent) res.writeHead(500)
      res.end()
    })
    stream.pipe(res)
  } catch (error) {
    console.error('[start] request failed:', error)
    if (!res.headersSent) res.writeHead(500)
    res.end('Internal Server Error')
  }
})

server.on('error', (error) => {
  console.error('[start] server error:', error.message)
  process.exit(1)
})

server.listen(port, '0.0.0.0', () => {
  console.log(`[start] static server listening on http://0.0.0.0:${port} (root: ${root})`)
  console.error(`[timing] serve static startup: ${Date.now() - started} ms`)
})

let closing = false
function shutdown() {
  if (closing) return
  closing = true
  server.close(() => {
    console.error(`[timing] serve static: ${Date.now() - started} ms`)
    process.exit(0)
  })
  server.closeAllConnections?.()
  setTimeout(() => process.exit(0), 500).unref()
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
process.on('SIGHUP', shutdown)
NODE
