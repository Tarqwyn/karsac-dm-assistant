#!/usr/bin/env bash
# Bundle the player Lambda to dist/player-api/lambda.mjs (AWS SDK v3 is provided by the Node runtime).
source "$(dirname "$0")/common.sh"
cd "$ROOT/karsac-registry"
rm -rf "$ROOT/dist/player-api"; mkdir -p "$ROOT/dist/player-api"
npx esbuild src/player/api/lambda.ts --bundle --platform=node --target=node22 --format=esm \
  --external:'@aws-sdk/*' --outfile="$ROOT/dist/player-api/lambda.mjs" --banner:js="import{createRequire}from'module';const require=createRequire(import.meta.url);"
ls -l "$ROOT/dist/player-api"
