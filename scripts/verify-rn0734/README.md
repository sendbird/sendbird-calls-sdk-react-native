# Verify the Calls iOS binaries in React Native 0.73.4

The SDK podspec stages the SendBirdCalls 1.13.0 and WebRTC 1.12.0 XCFrameworks on demand and declares them as vendored frameworks. Both device binaries declare iOS 14.0 as their minimum. The npm tarball contains a Ruby downloader and no XCFramework binaries.

## Observed results

Xcode 26.1.1, CocoaPods 1.15.2, Debug, arm64 iOS Simulator.

| Starting iOS target | Environment for pod install | Install | App build |
| --- | --- | --- | --- |
| 13.4 (stock template) | Default | Failed, Core requires iOS 14.0 | Blocked by install |
| 14.0 | Default | Passed | Failed in Flipper 0.201.0 (`FlipperTransportTypes.h`, missing `std::function`) |
| 14.0 | `NO_FLIPPER=1` | Passed | Passed |
| 14.0 | `NO_FLIPPER=1 USE_FRAMEWORKS=static` | Passed | Passed |

The consumer Podfile SHA-256 matched before SDK integration and after the test in each case. In both successful builds, the app's Frameworks directory contained SendBirdCalls and WebRTC, and `otool -L` on `HelloWorld.debug.dylib` showed references to both. For each framework, compare the embedded arm64 Mach-O UUID with the matching slice from the release archive using `dwarfdump --uuid`.

## Upgrade from the published SDK

On the iOS 14.0 template, install the published `@sendbird/calls-react-native@1.2.0` and run `pod install` to create a lockfile with SendBirdCalls 1.10.18 and SendBirdWebRTC 1.8.1. Then install the local SDK tarball over that version and run `pod install` again with the same Podfile and lockfile in place.

In the RN 0.73.4 test, CocoaPods removed the old pods and the SDK downloaded the two pinned XCFrameworks. Both the arm64 simulator Debug build and the unsigned device Release build embedded and linked both frameworks. The Podfile checksum stayed the same. Audio recovery during a call requires a separate test on a physical iPhone.

## Reproduce

From the SDK repository, build and pack the SDK, then extract the consumer template shipped in the official React Native package.

```sh
work=$(mktemp -d)
yarn build
sdk_tarball=$(npm pack --pack-destination "$work" --silent | tail -1)
cd "$work"
npm pack react-native@0.73.4 --silent
tar -xzf react-native-0.73.4.tgz package/template
cp -R package/template app
cd app
```

The template starts at iOS 13.4. To simulate a consumer **already targeting iOS 14**, use a separate copy and set both the Podfile platform and the Xcode project's deployment target to 14.0 before the commands below. Preserve the starting Podfile for each case.

```sh
shasum -a 256 ios/Podfile > ../podfile-before.sha
npm install "$work/$sdk_tarball" --legacy-peer-deps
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
