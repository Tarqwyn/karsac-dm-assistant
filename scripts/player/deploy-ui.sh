#!/usr/bin/env bash
# Sync the static UI to S3 and invalidate CloudFront.   usage: deploy-ui.sh [ui-dir]
source "$(dirname "$0")/common.sh"
UI="${1:-$ROOT/karsac-player-ui/dist}"
[[ -f "$UI/index.html" ]] || { echo "no index.html in $UI"; exit 1; }
B="$(out UiBucketName)"; DIST="$(out DistributionId)"
confirm "Sync $UI to s3://$B and invalidate $DIST ?" || exit 1
aws s3 sync "$UI" "s3://$B" --delete --cache-control "public,max-age=300"
aws cloudfront create-invalidation --distribution-id "$DIST" --paths '/*' --query 'Invalidation.Id' --output text
