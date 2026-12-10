#!/bin/sh
set -eu

root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT

fetch_framework() {
  name=$1
  repo=$2
  version=$3
  checksum=$4
  framework="$name.xcframework"
  url="https://github.com/sendbird/$repo/releases/download/$version/$framework.zip"

  echo "Preparing $framework $version" >&2
  curl --fail --silent --show-error --location --proto '=https' --proto-redir '=https' \
    --retry 2 --retry-max-time 900 --connect-timeout 60 --max-time 900 \
    --output "$stage/$name.zip" "$url"
  (cd "$stage" && printf '%s  %s.zip\n' "$checksum" "$name" | shasum -a 256 --check >&2)
  unzip -q "$stage/$name.zip" "$framework/*" -d "$stage"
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
