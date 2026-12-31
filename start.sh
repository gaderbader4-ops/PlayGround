#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="${PROJECT_DIR:-$(cd "$(dirname "$0")" && pwd)}"
PORT="${PORT:-3000}"
GAME_DIR="$PROJECT_DIR/game"
DEPLOYMENT_FILE="${RUNNER_TEMP:-/home/runner/work/_temp}/omgithub-web/deployment-output.json"

cd "$GAME_DIR"
/usr/bin/time -p npm ci
/usr/bin/time -p npm run build
/usr/bin/time -p mkdir -p "$(dirname "$DEPLOYMENT_FILE")"
/usr/bin/time -p node -e 'const fs=require("node:fs"); const path=require("node:path"); const project=path.resolve(process.argv[1]); const directory=path.join(project,"game","dist"); fs.writeFileSync(process.argv[2], JSON.stringify({project,directory},null,2)+"\n")' "$PROJECT_DIR" "$DEPLOYMENT_FILE"
/usr/bin/time -p npm run preview -- --host 0.0.0.0 --port "$PORT" --strictPort
