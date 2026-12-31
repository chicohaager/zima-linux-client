#!/usr/bin/env bash
# Rebuilds bin/zerotier/{x64,arm64}/zerotier-one from the pinned upstream tag plus our patch.
#
# Why our own build: CVE-2026-155976 (out-of-bounds write in the member daemon) is unfixed in
# every upstream release up to 1.16.2. Drop the patch once a release contains the checks.
#
# Usage: scripts/zerotier/build.sh [x64] [arm64]      (default: both; arm64 runs under QEMU)
set -euo pipefail
ZT_TAG=1.16.2
ZT_COMMIT=fe29cd88886e4f58547ba7f740b2d73eb49ab222
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BIN="${ZT_OUT:-${HERE}/../../bin/zerotier}"
[ $# -gt 0 ] || set -- x64 arm64
for arch in "$@"; do
  case "$arch" in x64) platform=linux/amd64 ;; arm64) platform=linux/arm64 ;; *) echo "unknown arch: $arch" >&2; exit 2 ;; esac
  out="$(mktemp -d)"
  docker buildx build --progress=plain --platform "$platform" --build-arg "ZT_TAG=$ZT_TAG" \
    --build-arg "ZT_COMMIT=$ZT_COMMIT" --build-arg "JOBS=${JOBS:-8}" --output "type=local,dest=$out" "$HERE"
  mkdir -p "$BIN/$arch"
  install -m 755 "$out/zerotier-one" "$BIN/$arch/zerotier-one"
  # Per architecture, because electron-builder ships only bin/zerotier/<arch>. MPL-2.0 section 3.2
  # requires telling recipients of the executable where the source and our change are.
  {
    printf 'zerotier-one %s, built from https://github.com/zerotier/ZeroTierOne commit %s\n' "$ZT_TAG" "$ZT_COMMIT"
    printf 'with the changes in scripts/zerotier/ (CVE-2026-155976.patch, Dockerfile) of https://github.com/chicohaager/zima-linux-client\n'
    printf 'Built without the source under nonfree/. Licensed under the Mozilla Public License 2.0:\n'
    printf 'https://mozilla.org/MPL/2.0/\n'
  } > "$BIN/$arch/LICENSE-ZeroTier.txt"
  rm -rf "${out:?}"
done
(cd "$BIN" && sha256sum ./*/zerotier-one | sed "s| \./| |" > SHA256SUMS)
