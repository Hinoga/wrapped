#!/usr/bin/env bash
set -euo pipefail
repo="${1:?usage: scripts/deploy.sh <git remote url>}"
test -f out/index.html || { echo "run npm run build first"; exit 1; }
staging="$(mktemp -d)"
cp out/index.html out/robots.txt "$staging"
git -C "$staging" init -q -b gh-pages
git -C "$staging" add .
git -C "$staging" -c user.name=wrapped -c user.email=wrapped@localhost commit -q -m "chore: publish"
git -C "$staging" push -f "$repo" gh-pages
rm -rf "$staging"
