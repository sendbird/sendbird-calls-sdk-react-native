#!/bin/bash
# Build an unpublished SDK tarball for a local RN 0.73.4 consumer app.
set -euo pipefail
out=$(cd "${1:?pass an existing output directory}" && pwd)
repo=$(git rev-parse --show-toplevel)
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
git -C "$repo" archive HEAD | tar -xf - -C "$stage"
cp "$repo/scripts/verify-rn0734/stage-frameworks.rb" "$stage/ios/"
cd "$stage"
ruby - sendbird-calls-react-native.podspec <<'RUBY'
path = ARGV.fetch(0)
source = File.read(path)
original = '    core.dependency "SendBirdCalls", "1.10.18"'
abort 'Unexpected Core dependency' unless source.include?(original)
replacement = [
  "    core.ios.deployment_target = '14.0'",
  '    core.vendored_frameworks = CallsFrameworkProbe.stage(__dir__)'
].join("\n")
source = source.sub(original, replacement)
File.write(path, "require_relative 'ios/stage-frameworks'\n" + source)
RUBY
npm pack --ignore-scripts --pack-destination "$out" --silent
