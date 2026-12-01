#!/usr/bin/env bash
# Publish the structure gallery into the website repo (NOT run automatically).
# Run from the website repo: it copies the finished gallery from render-structures/web.
#
#   bin/sync-carbon-structures.sh [path/to/render-structures]   (default: ../render-structures)
#
# Refuses to copy uncommitted changes; records the source commit in SOURCE.
set -euo pipefail
SITE="$(cd "$(dirname "$0")/.." && pwd)"
SRC_REPO="$(cd "${1:-$SITE/../render-structures}" && pwd)"
SRC="$SRC_REPO/website_project/site"   # the small web version: 16 structures, built by website_project/build_site.py
DST="$SITE/assets/carbon-structures"
[ -f "$SRC/manifest.json" ] && [ -d "$SRC/sheets" ] || { echo "Run website_project/build_site.py first" >&2; exit 1; }
if [ -n "$(git -C "$SRC_REPO" status --porcelain -- website_project)" ]; then
  echo "render-structures has uncommitted gallery changes; commit them first." >&2; exit 1
fi
rm -rf "$DST"; mkdir -p "$DST"
cp -r "$SRC/index.html" "$SRC/manifest.json" "$SRC/sheets" "$SRC/thumbs" "$SRC/LICENSE.txt" "$DST/"
cp "$SRC_REPO/website_project/carbon_structures.jpg" "$SITE/assets/img/carbon_structures.jpg"
cp "$SRC_REPO/website_project/carbon_structures.md" "$SITE/_projects/1_carbon_structures.md"
printf 'Copied from render-structures/website_project/site, commit %s.\n' "$(git -C "$SRC_REPO" rev-parse --short HEAD)" > "$DST/SOURCE"
