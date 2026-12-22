#!/usr/bin/env bash
# Download the official PdfCraft web build, check its SHA-256, unpack it into ./site
# Usage: ./fetch-site.sh 0.23.2
set -euo pipefail
V="$1"
[[ "$V" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "bad version: $V" >&2; exit 1; }
BASE="${BASE:-https://github.com/storytold/pdfcraft/releases/download/v$V}"
ZIP="pdfcraft-web-$V.zip"
T="$(mktemp -d)"
curl -fsSL --retry 3 -o "$T/$ZIP" "$BASE/$ZIP"
curl -fsSL --retry 3 -o "$T/SUMS" "$BASE/SHA256SUMS.txt"
WANT="$(awk -v f="$ZIP" '{n=$2; sub(/^[*]/,"",n); sub(/^.*\//,"",n)} n==f {print $1; exit}' "$T/SUMS")"
[[ -n "$WANT" ]] || { echo "no checksum listed for $ZIP" >&2; exit 1; }
echo "$WANT  $T/$ZIP" | sha256sum -c -
unzip -q "$T/$ZIP" -d "$T/x"
rm -rf site; mv "$T/x/pdfcraft-web-$V" site
[[ -f site/index.html ]] || { echo "index.html missing" >&2; exit 1; }
