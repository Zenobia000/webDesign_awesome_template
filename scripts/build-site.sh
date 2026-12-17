#!/usr/bin/env bash
# Assemble the public site into _site/ for Firebase Hosting.
# Allowlist only: a file is published because it is named here, never by default.
# Course material, agent skills (.claude/), docs and tooling stay out.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
out="$root/_site"

rm -rf "$out"
mkdir -p "$out"

cp "$root/index.html" "$out/index.html"
cp -R "$root/styles" "$out/styles"
cp -R "$root/atlas" "$out/atlas"

# Tooling that lives beside the app but is not part of it.
rm -rf "$out/atlas/scripts"
find "$out" \( -name '__pycache__' -o -name '.*' \) -mindepth 1 -prune -exec rm -rf {} +

for required in index.html atlas/index.html atlas/landing.html atlas/skills/atlas-style-direction/SKILL.md; do
  if [ ! -s "$out/$required" ]; then
    echo "build-site: missing $required" >&2
    exit 1
  fi
done

echo "build-site: $(find "$out" -type f | wc -l) files, $(du -sh "$out" | cut -f1) in _site/"
