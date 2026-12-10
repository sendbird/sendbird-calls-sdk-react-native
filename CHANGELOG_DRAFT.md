## Unreleased

### iOS audio recovery (requires Calls iOS SDK 1.13.0)

* Added `ios_setAudioAutoRecovery` and `ios_recoverAudio`, and the `onAudioStartFailed` and `onAudioStallDetected` callbacks.
* SDK initialization enables WebRTC’s iOS holding option so a running audio device can restart after an interruption. Automatic recovery remains opt-in.
* The RN SDK downloads the pinned iOS frameworks during `pod install`. The Core subspec requires iOS 14.0.
* Dropped support for `x86_64` iOS Simulator builds. Build for `arm64` when running simulator tests locally or in CI.

## v1.2.0

### Features
* added screen share support for DirectCall on iOS and Android
* added iOS Broadcast Upload Extension support for background screen sharing
* supported React Native 0.82.1
