#!/usr/bin/env bash
# Copy the TEMPURA app (called Live HRTEM until 2026-11-28) from its source repo (live-tem, github.com/nandobike/live-tem) into assets/livetem/.
# live-tem/app is the only place to edit it; this folder is a published copy.
# Normally run by live-tem's bin/release.sh, which tags the version first.
#
#   bin/sync-livetem.sh [path/to/live-tem]     (default: ../live-tem)
#
# Refuses to copy uncommitted changes, so every published copy maps to a commit,
# recorded in assets/livetem/SOURCE.
set -euo pipefail

SITE="$(cd "$(dirname "$0")/.." && pwd)"
SRC_REPO="$(cd "${1:-$SITE/../live-tem}" && pwd)"
SRC="$SRC_REPO/app"
DST="$SITE/assets/livetem"

[ -f "$SRC/index.html" ] || { echo "No app/index.html in $SRC_REPO" >&2; exit 1; }
if [ -n "$(git -C "$SRC_REPO" status --porcelain -- app)" ]; then
  echo "live-tem/app has uncommitted changes; commit them first." >&2
  exit 1
fi

rm -rf "$DST"
mkdir -p "$DST"
cp -r "$SRC/index.html" "$SRC/structures.json" "$SRC/LICENSE.txt" "$SRC/atoms" "$DST/"

commit="$(git -C "$SRC_REPO" rev-parse --short HEAD)"
version="$(grep -oE 'const VERSION = "[^"]+"' "$SRC/index.html" | cut -d'"' -f2)"
printf 'Copied from live-tem/app, v%s, commit %s. Edit it there and release with its bin/release.sh.\n' \
  "$version" "$commit" > "$DST/SOURCE"
echo "assets/livetem <- live-tem@$commit (v$version)"
