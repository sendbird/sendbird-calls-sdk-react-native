## v1.3.0

### Breaking changes (iOS)

* The minimum iOS deployment target for apps using Calls is now 14.0 (previously 12.0). Set the Podfile platform and the Xcode project's deployment target to 14.0 or later.
* Dropped support for `x86_64` iOS Simulator builds, including those on Intel Macs. The podspec excludes `x86_64` from simulator builds of the app target. If another pod overrides that setting, pass `ARCHS=arm64` to `xcodebuild`.
* The RN SDK no longer depends on the `SendBirdCalls` pod. The npm package includes the pinned Calls iOS 1.13.0 and WebRTC 1.12.0 XCFrameworks. CocoaPods links these local files during iOS integration.
  * If your Podfile explicitly declares `pod 'SendBirdCalls'` or `pod 'SendBirdWebRTC'`, remove those declarations from the app and its embedded extension targets, then run `pod install`. You can keep `Podfile.lock`. If either pod remains in the app target, `pod install` fails with `frameworks with conflicting names: sendbirdcalls.xcframework and webrtc.xcframework`, or with `webrtc.xcframework` alone when only `SendBirdWebRTC` is involved. The RN SDK cannot be installed in the same target as another pod that depends on either of these pods, such as `SendbirdLiveSDK`, which depends on `SendBirdWebRTC`.

### iOS audio recovery (requires Calls iOS SDK 1.13.0)

* Added `ios_setAudioAutoRecovery` and `ios_recoverAudio`, and the `onAudioStartFailed` and `onAudioStallDetected` callbacks.
* SDK initialization enables WebRTC’s iOS holding option so a running audio device can restart after an interruption. Automatic recovery remains opt-in.

## v1.2.0

### Features
* added screen share support for DirectCall on iOS and Android
* added iOS Broadcast Upload Extension support for background screen sharing
* supported React Native 0.82.1
