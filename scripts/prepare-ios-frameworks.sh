#!/bin/sh
set -eu

root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
# The source sample passes a cache directory. npm prepack uses a fresh staging area.
work_dir=${1:-${TMPDIR:-/tmp}}
mkdir -p "$work_dir"
stage=$(mktemp -d "$work_dir/prepare-ios.XXXXXX")
archive_dir=${1:-"$stage"}
trap 'rm -rf "$stage"' EXIT

verify_archive() {
  printf '%s  %s\n' "$1" "$2" | shasum -a 256 --check --status
}

fetch_framework() {
  name=$1
  repo=$2
  version=$3
  checksum=$4
  framework="$name.xcframework"
  url="https://github.com/sendbird/$repo/releases/download/$version/$framework.zip"

  archive="$archive_dir/$checksum.zip"

  if [ ! -f "$archive" ] || ! verify_archive "$checksum" "$archive"; then
    echo "Downloading $framework $version" >&2
    curl --fail --silent --show-error --location --proto '=https' --proto-redir '=https' \
      --retry 2 --retry-max-time 900 --connect-timeout 60 --max-time 900 \
      --output "$stage/$name.zip" "$url"
    if ! verify_archive "$checksum" "$stage/$name.zip"; then
      echo "SHA-256 mismatch for $url" >&2
      exit 1
    fi
    mv "$stage/$name.zip" "$archive"
  fi
  unzip -q "$archive" "$framework/*" -d "$stage"
  test -f "$stage/$framework/Info.plist"
}

# SHA-256 values from the tagged Calls and WebRTC Package.swift manifests.
fetch_framework SendBirdCalls sendbird-calls-ios 1.13.0 bf24d092b15870b5a2127257cd0852c2b13d995144bceadcc2627e885adaddd5
fetch_framework WebRTC sendbird-webrtc-ios 1.12.0 8388b7ab582ceb4c39a8434b566385d97d06306ae25966a1fa446c3d15e203ce

# Stage both verified releases before updating the directories included by npm.
mkdir -p "$root/Vendor"
for framework in SendBirdCalls.xcframework WebRTC.xcframework; do
  rsync -a --checksum --delete "$stage/$framework/" "$root/Vendor/$framework/"
done
