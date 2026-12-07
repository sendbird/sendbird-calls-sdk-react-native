# Verify the Calls iOS binaries in React Native 0.73.4

The probe builds a local npm tarball from the checked-out commit. Its podspec stages the SendBirdCalls 1.12.3 and WebRTC 1.10.0 XCFrameworks on demand and declares them as vendored frameworks. Both device binaries declare iOS 14.0 as their minimum. The tarball contains a Ruby downloader and no XCFramework binaries.

## Observed results

Xcode 26.1.1, CocoaPods 1.15.2, Debug, arm64 iOS Simulator.

| Starting iOS target | Environment for pod install | Install | App build |
| --- | --- | --- | --- |
| 13.4 (stock template) | Default | Failed, Core requires iOS 14.0 | Blocked by install |
| 14.0 | Default | Passed | Failed in Flipper 0.201.0 (`FlipperTransportTypes.h`, missing `std::function`) |
| 14.0 | `NO_FLIPPER=1` | Passed | Passed |
| 14.0 | `NO_FLIPPER=1 USE_FRAMEWORKS=static` | Passed | Passed |

The consumer Podfile SHA-256 matched before SDK integration and after the test in each case. In both successful builds, the app's Frameworks directory contained SendBirdCalls and WebRTC, and `otool -L` on `HelloWorld.debug.dylib` showed references to both. This verifies native packaging and linking with the specified published binaries. A new Calls binary requires a separate run.

## Reproduce

From the SDK repository, create the probe and extract the consumer template shipped in the official React Native package.

```sh
work=$(mktemp -d)
scripts/verify-rn0734/pack-probe.sh "$work"
cd "$work"
npm pack react-native@0.73.4 --silent
tar -xzf react-native-0.73.4.tgz package/template
cp -R package/template app
cd app
```

The template starts at iOS 13.4. To simulate a consumer **already targeting iOS 14**, use a separate copy and set both the Podfile platform and the Xcode project's deployment target to 14.0 before the commands below. Preserve the starting Podfile for each case.

```sh
shasum -a 256 ios/Podfile > ../podfile-before.sha
npm install "$work/sendbird-calls-react-native-1.2.0.tgz" --legacy-peer-deps
cd ios
NO_FLIPPER=1 pod install
xcodebuild -workspace HelloWorld.xcworkspace -scheme HelloWorld \
  -configuration Debug -destination 'generic/platform=iOS Simulator' \
  -derivedDataPath "$work/derived" ARCHS=arm64 ONLY_ACTIVE_ARCH=YES \
  CODE_SIGNING_ALLOWED=NO build
cd ..
shasum -a 256 -c ../podfile-before.sha
```

Repeat in fresh copies with the pod install environment from each row. For the default case, leave both `NO_FLIPPER` and `USE_FRAMEWORKS` unset.
