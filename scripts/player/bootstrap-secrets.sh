#!/usr/bin/env bash
# One-time: create the session signing key as an SSM SecureString (free standard tier). Won't overwrite.
source "$(dirname "$0")/common.sh"
N=/karsac/player/signing-key
if aws ssm get-parameter --name "$N" >/dev/null 2>&1; then echo "$N already exists; leaving it (rotating logs everyone out)."; exit 0; fi
confirm "Create SecureString $N ?" || exit 1
aws ssm put-parameter --name "$N" --type SecureString --value "$(openssl rand -base64 48)" >/dev/null && echo created
