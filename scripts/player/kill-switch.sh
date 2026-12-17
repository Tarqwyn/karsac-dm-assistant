#!/usr/bin/env bash
# usage: kill-switch.sh on|off     (on = assistant disabled; takes effect within ~15s)
source "$(dirname "$0")/common.sh"
[[ "${1:-}" == "on" || "${1:-}" == "off" ]] || { echo "usage: $0 on|off"; exit 1; }
aws ssm put-parameter --name /karsac/player/kill-switch --type String --overwrite --value "$1" >/dev/null && echo "kill switch: $1"
