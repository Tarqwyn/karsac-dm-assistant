#!/usr/bin/env bash
# Publish the filtered player bundle + player state to the private corpus bucket.
# GATE: the leak tests must pass first. Never uploads anything but the player JSON files (bundle, state, scenes).
source "$(dirname "$0")/common.sh"
cd "$ROOT/karsac-registry"
npm run -s karsac:index
npx vitest run tests/player-leak.test.ts tests/player-state.test.ts
npm run -s karsac:player-bundle
npm run -s karsac:player-state
npm run -s karsac:player-scenes
B="$(out CorpusBucketName)"
D="$ROOT/karsac-registry/.karsac-index/player"
echo "Bundle sha: $(python3 -c "import json;print(json.load(open('$D/player-bundle.json'))['manifest']['contentSha256'])")"
[[ "${DRYRUN:-}" == "1" ]] && { echo "dry run: would upload to s3://$B/player/"; exit 0; }
confirm "Upload player bundle + state to s3://$B/player/ ?" || exit 1
aws s3 cp "$D/player-bundle.json" "s3://$B/player/player-bundle.json" --content-type application/json
aws s3 cp "$D/player-scenes.json" "s3://$B/player/player-scenes.json" --content-type application/json
aws s3 cp "$D/player-state.json" "s3://$B/player/player-state.json" --content-type application/json
echo "Done. Warm Lambdas pick it up within ~60s."
