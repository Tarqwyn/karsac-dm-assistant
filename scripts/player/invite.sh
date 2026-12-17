#!/usr/bin/env bash
# Issue one-time invite codes into the LIVE users object (existing passwords are kept).
# usage: invite.sh name1 name2 dm:gmname      Codes print once; give each to that person privately.
source "$(dirname "$0")/common.sh"
B="$(out CorpusBucketName)"; K=player/users.json; T="$(mktemp)"; trap 'rm -f "$T"' EXIT
ETAG=""
if aws s3api head-object --bucket "$B" --key "$K" >/dev/null 2>&1; then
  ETAG="$(aws s3api get-object --bucket "$B" --key "$K" "$T" --query ETag --output text | tr -d '"')"
else echo '{"users":{}}' > "$T"; fi
( cd "$ROOT/karsac-registry" && npm run -s karsac:player-invite -- "$T" "$@" )
# Conditional write: fails (412) if someone logged in meanwhile; re-run in that case.
if [[ -n "$ETAG" ]]; then aws s3api put-object --bucket "$B" --key "$K" --body "$T" --content-type application/json --if-match "\"$ETAG\"" >/dev/null
else aws s3api put-object --bucket "$B" --key "$K" --body "$T" --content-type application/json --if-none-match '*' >/dev/null; fi
echo "users object updated"
