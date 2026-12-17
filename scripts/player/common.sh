#!/usr/bin/env bash
# Shared settings for the player-app deploy scripts. Override via env.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
export AWS_PROFILE="${AWS_PROFILE:-tarquindandy}"
export AWS_REGION="${AWS_REGION:-us-east-1}"
export AWS_DEFAULT_REGION="$AWS_REGION"
STACK="${STACK:-karsac-player}"
out() { aws cloudformation describe-stacks --stack-name "$STACK" --query "Stacks[0].Outputs[?OutputKey=='$1'].OutputValue" --output text; }
confirm() { [[ "${YES:-}" == "1" ]] && return 0; read -r -p "$1 [y/N] " a; [[ "$a" == "y" ]]; }
