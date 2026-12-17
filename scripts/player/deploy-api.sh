#!/usr/bin/env bash
# Build the Lambda and deploy the stack.  usage: ALERT_EMAIL=you@example.com deploy-api.sh
# Creates billable/IAM resources on first run: show the changeset and confirm.
source "$(dirname "$0")/common.sh"
: "${ALERT_EMAIL:?set ALERT_EMAIL (budget alarm recipient)}"
"$(dirname "$0")/build-api.sh"
cd "$ROOT/infra/player"
sam deploy --template-file template.yaml --stack-name "$STACK" --region "$AWS_REGION" \
  --capabilities CAPABILITY_IAM --resolve-s3 ${CHANGESET_FLAG:---confirm-changeset} --no-fail-on-empty-changeset \
  --parameter-overrides "AlertEmail=$ALERT_EMAIL"
