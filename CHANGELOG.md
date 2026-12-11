# Changelog

# [1.3.0](https://github.com/sendbird/sendbird-calls-sdk-react-native/compare/v1.2.0...v1.3.0) (2026-12-11)


### Bug Fixes

* **ci:** add missing write permissions for publish workflow ([58ca5f5](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/58ca5f56e3aba25e82eeb26d9347bafb0d5eef04))
* remove unused Ruby bundle for SECURE-6250 and SECURE-6297 ([0e59bd7](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/0e59bd7dca8a93986dc11e542b8bdb08b78b0393))
* **security:** patch markdown-it and CI Node CA trust ([b50f6fd](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/b50f6fd8c2d54e021a3ee8b19569fbc52024e139))
* upgrade @babel/plugin-transform-modules-systemjs to ^7.29.4 (GHSA-fv7c-fp4j-7gwp) ([268c81a](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/268c81a24aacde56dd8f20ba050ba61542f2de99))
* upgrade @react-native-community/cli to 20.1.3 to fix fast-xml-parser CVEs ([5440127](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/5440127d0f431efe5fa8c82e8a6a57e726c3fce7))
* upgrade fast-xml-parser to 4.5.4 for XML Entity Expansion vulnerability ([3775e86](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/3775e86451a3bbe25a4a6b2e088898be74ad5219))
* upgrade handlebars to 4.7.9 to address CVE-2026-33941 ([035cac2](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/035cac289a1d9e05f551e45ee46609a967be6529))
* upgrade js-yaml for SECURE-4451 and SECURE-4494 ([13885cd](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/13885cd1fe1cac13ed26ae20a5bca7c127547dc9))
* upgrade js-yaml to 3.15.0 / 4.3.0 (CVE-2026-59869) ([f4bf758](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/f4bf75813be6b11569558a7bd001f2de76bcdc7e))
* upgrade js-yaml to 3.15.2 / 4.3.2 (CVE-2026-84375) ([9236804](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/92368048b99fdf3ddcc19b4411d51dad4e0b966a))


### Features

* **ios:** add audio recovery and bundle Calls frameworks ([#84](https://github.com/sendbird/sendbird-calls-sdk-react-native/issues/84)) ([3562afb](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/3562afb68263086d23688208f001bbb18308103d))


### BREAKING CHANGES

* **ios:** Apps using Calls must set their minimum iOS deployment target to 14.0 (previously 12.0).
* **ios:** iOS Simulator builds require `arm64`. Intel Mac (`x86_64`) simulators are no longer supported.
* **ios:** If your Podfile explicitly declares `SendBirdCalls` or `SendBirdWebRTC`, remove those declarations from the app and its embedded extension targets, then run `pod install`.

# [1.2.0](https://github.com/sendbird/sendbird-calls-sdk-react-native/compare/v1.1.11...v1.2.0) (2026-02-19)


### Bug Fixes

* add screen share resource cleanup on invalidate and duplicate call guard ([ecc3aff](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/ecc3aff723da633653cffb7be8cd9dcd3ea99c00))
* improve screen share reliability and error handling ([a10d39f](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/a10d39f942a2ff984d739cbb57730a0269d0cca1))
* **ios:** add screen share delegation to CallsModule protocol conformance ([29b0e5d](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/29b0e5dbc54b3bed7062affcf39b53f099873ba7))
* **sample:** avoid camera capturer race condition on call accept ([70c4ee7](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/70c4ee7f492c7eb4041cabc529d1b48d8b662310))
* **sample:** set microphone foreground service type to prevent ANR on long calls ([b709503](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/b70950395be6c27b80742c31ed322156c168e6e4))


### Features

* add screen share TypeScript interface for DirectCall ([f87e1d1](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/f87e1d13f66e941af75b47f969a753eb7b9421e1))
* **android:** implement screen share with MediaProjection and ForegroundService ([2ea681f](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/2ea681f6860a29321cb4349c454b2498975bbccc))
* **ios:** add Broadcast Upload Extension support for background screen sharing ([0120657](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/01206575b8635d6eb1e6cd50b1f0edbc81981cab))
* **ios:** implement screen share with RPScreenRecorder ([494a890](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/494a8902fbe97ae204022364ba1f807474047845))

## [1.1.11](https://github.com/sendbird/sendbird-calls-sdk-react-native/compare/v1.1.10...v1.1.11) (2025-10-23)


### Bug Fixes

* key values were not properly included in custom items event payload on iOS ([7a63538](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/7a63538a64c219df4bf3ee606612e5064b488515))

## [1.1.10](https://github.com/sendbird/sendbird-calls-sdk-react-native/compare/v1.1.9...v1.1.10) (2025-10-17)


### Bug Fixes

* handle null values when converting arrays to set and list ([8d790aa](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/8d790aa5703b6b11d3a7be4d911da2ddde651769))


### Features

* add new HTML documentation files and hierarchy/navigation data ([e411228](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/e411228c682adeef4eda3ab0dfb643108bdd1a13))

## [1.1.9](https://github.com/sendbird/sendbird-calls-sdk-react-native/compare/v1.1.8...v1.1.9) (2025-10-01)


### Features

* add methods to update, delete, and manage custom items in calls ([8615d30](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/8615d306a09d6597909266e3b5cb6cd854e59ec7))
* updated WebRTC version to M134 to support Android 16 KB page sizes ([7a1eaa5](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/7a1eaa5953598c209c854aa4c75f67e5dac93984))

## [1.1.8](https://github.com/sendbird/sendbird-calls-sdk-react-native/compare/v1.1.7...v1.1.8) (2025-04-29)


### Bug Fixes

* update android_handleFirebaseMessageData type to { [key: string]: string | object } ([ee02a46](https://github.com/sendbird/sendbird-calls-sdk-react-native/pull/54/commits/79a507b22e7bfe8f0f309e6f5991ce00f92468dd))

## [1.1.7](https://github.com/sendbird/sendbird-calls-sdk-react-native/compare/v1.1.6...v1.1.7) (2025-04-21)


### Bug Fixes

* improve stability of local video view on android ([430c71d](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/430c71d5e6dd2593ecc0aa60b303b30647474f6d))

## [1.1.6](https://github.com/sendbird/sendbird-calls-sdk-react-native/compare/v1.1.5...v1.1.6) (2025-04-02)


### Bug Fixes

* crash on iOS when using New Architecture ([3f7c3e8](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/3f7c3e81af4fa23128acf46be46685357c15717d))
* fixed a typo in the updateRemoteVideoView function on ios ([a31411e](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/a31411e574aeff4512e495a425272a525c79883a))

## [1.1.5](https://github.com/sendbird/sendbird-calls-sdk-react-native/compare/v1.1.4...v1.1.5) (2024-12-12)


### Features

* add resumeAudioTrack method to android native ([17b854e](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/17b854e2e298db3690df39d5eed82610e9954565))
* add resumeAudioTrack method to javascript ([b000f2e](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/b000f2e312aafbdc391dcd3d3af0ca6ea386f7bc))

## [1.1.4](https://github.com/sendbird/sendbird-calls-sdk-react-native/compare/v1.1.3...v1.1.4) (2024-11-07)

## [1.1.3](https://github.com/sendbird/sendbird-calls-sdk-react-native/compare/v1.1.1...v1.1.3) (2024-10-25)


### Features

* add resumeVideoCapturer method to android native ([a216526](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/a2165267ba05f7d999e43fcca9e1db7c29a55e36))
* add resumeVideoCapturer method to javascript ([2c55167](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/2c55167ab8d2ca1a809bcbd5b959d7f33abf237e))

## [1.1.2](https://github.com/sendbird/sendbird-calls-sdk-react-native/compare/v1.1.1...v1.1.2) (2024-04-17)

## [1.1.1](https://github.com/sendbird/sendbird-calls-sdk-react-native/compare/v1.0.3...v1.1.1) (2024-01-29)


### Bug Fixes

* remove ghost package.json from build binary to avoid missing type declaration ([a33ef06](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/a33ef06552532c66a1098229ba200eba07bf3f87))


### Features

* **CLNP-1920:** sdk update, integrate logger ([#38](https://github.com/sendbird/sendbird-calls-sdk-react-native/issues/38)) ([4ce705a](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/4ce705ad5630d22ffba54dbc0281e28eaa141212))

# [1.1.0](https://github.com/sendbird/sendbird-calls-sdk-react-native/compare/v1.0.3...v1.1.0) (2024-01-12)


### Features

* **CLNP-1920:** sdk update, integrate logger ([#38](https://github.com/sendbird/sendbird-calls-sdk-react-native/issues/38)) ([4ce705a](https://github.com/sendbird/sendbird-calls-sdk-react-native/commit/4ce705ad5630d22ffba54dbc0281e28eaa141212))

## [1.0.3](https://github.com/sendbird/sendbird-calls-sdk-react-native/compare/v1.0.2...v1.0.3) (2023-10-10)

## [1.0.2](https://github.com/sendbird/sendbird-calls-react-native/compare/v1.0.1...v1.0.2) (2023-01-05)

## [1.0.1](https://github.com/sendbird/sendbird-calls-react-native/compare/v1.0.0...v1.0.1) (2023-01-05)

# [1.0.0](https://github.com/sendbird/sendbird-calls-react-native/compare/v1.0.0-rc.3...v1.0.0) (2022-09-08)

# [1.0.0-rc.3](https://github.com/sendbird/sendbird-calls-react-native/compare/v1.0.0-rc.2...v1.0.0-rc.3) (2022-09-05)


### Features

* test commit ([0fda3ea](https://github.com/sendbird/sendbird-calls-react-native/commit/0fda3ea3c40d021ffb76f0cfba7be9ba8f739cc7))

# [1.0.0-rc.2](https://github.com/sendbird/sendbird-calls-react-native/compare/v1.0.0-rc.1...v1.0.0-rc.2) (2022-09-05)

# [1.0.0-rc.1](https://github.com/sendbird/sendbird-calls-react-native/compare/v1.0.0-rc.0...v1.0.0-rc.1) (2022-09-05)



# [1.0.0-rc.0](https://github.com/sendbird/sendbird-calls-react-native/compare/v1.0.0-rc.0...v1.0.0-rc.1) (2022-09-05)


### Bug Fixes

* add null check in convert func for localParticipants ([a595034](https://github.com/sendbird/sendbird-calls-react-native/commit/a5950344d0cb24e6884afd318169e477e444f852))
* add prefix on filename ([f4c2339](https://github.com/sendbird/sendbird-calls-react-native/commit/f4c233945e8f8a7b80ff0cf8429fc4fef96d5017))
* added ios group call event for build ([618bd70](https://github.com/sendbird/sendbird-calls-react-native/commit/618bd70b60f47e2ca0acbcb914f184193c110f8b))
* added ipad icons ([9a6e2d3](https://github.com/sendbird/sendbird-calls-react-native/commit/9a6e2d3717a9773a1857e340cb918fe084dcc05f))
* android long convert to double ([4ee5e43](https://github.com/sendbird/sendbird-calls-react-native/commit/4ee5e43c3b0169603770f7e60908ce69ef8d9795))
* **android:** added missing directCallListener on dial ([63e6e09](https://github.com/sendbird/sendbird-calls-react-native/commit/63e6e099938605b4442d843a17d25593f5bf08ae))
* **android:** enhance groovy script ([53ec597](https://github.com/sendbird/sendbird-calls-react-native/commit/53ec5978b7b76a3fd017ca705e78206b736ecd44))
* **android:** implement media control ([5f07f01](https://github.com/sendbird/sendbird-calls-react-native/commit/5f07f0100e91ab57272502e9b3c63fe0539aab9c))
* **android:** remove internal property ([c9d6945](https://github.com/sendbird/sendbird-calls-react-native/commit/c9d6945a28cad8f9a951adacd1f0fb5951a28ad9))
* callkit listener is not working after refresh app ([3d40aed](https://github.com/sendbird/sendbird-calls-react-native/commit/3d40aedc099926a98c6ffe96e76351ecbedfc065))
* ci ([aaca4e0](https://github.com/sendbird/sendbird-calls-react-native/commit/aaca4e0fac7bf9cc6bd4e99c6bf607a133d587ac))
* ci ([d32e019](https://github.com/sendbird/sendbird-calls-react-native/commit/d32e019915a524c9900e70c76ab340c3e85bea5d))
* ci convention ([255f805](https://github.com/sendbird/sendbird-calls-react-native/commit/255f805c27c687db610a74b4a448361830292429))
* dependency and imports ([4fd5d02](https://github.com/sendbird/sendbird-calls-react-native/commit/4fd5d02e674f3f5ea9d1df290f239767f0b73fba))
* detach newarch flags ([9f7ccda](https://github.com/sendbird/sendbird-calls-react-native/commit/9f7ccdaf9819866565f752df8f10fb5bde222853))
* dial parameters ([33c9c73](https://github.com/sendbird/sendbird-calls-react-native/commit/33c9c732b39bc35c36f5e08db553110cd5a21ff9))
* endAllCalls ([1f9d9fc](https://github.com/sendbird/sendbird-calls-react-native/commit/1f9d9fc2027314d15090106a786a580c4531d302))
* extract base video view ([a2e3361](https://github.com/sendbird/sendbird-calls-react-native/commit/a2e33617895d1d1885dd75bc8161868500da127e))
* extract media control ([2a40381](https://github.com/sendbird/sendbird-calls-react-native/commit/2a40381eade685118bf7e19a3c1229897a4cfb33))
* file name and throw ([bb6e074](https://github.com/sendbird/sendbird-calls-react-native/commit/bb6e07438a802ffc3e6d31015c7eb05596311bc3))
* ios build ([ebaddfa](https://github.com/sendbird/sendbird-calls-react-native/commit/ebaddfa37969c786fde910bebb8b948696b65ad6))
* ios signing ([65ee8db](https://github.com/sendbird/sendbird-calls-react-native/commit/65ee8db5e5d907cbabebf8fa80c1484a56ca0e09))
* **ios:** events ([b0b2799](https://github.com/sendbird/sendbird-calls-react-native/commit/b0b27999d4aeb5e787dc7e0293e8cf3cb81ba86a))
* **ios:** ringing on main thread ([81e90f9](https://github.com/sendbird/sendbird-calls-react-native/commit/81e90f9405631168b1574364039fd92c3dc318c2))
* mark platform-specific interface ([e22f1d0](https://github.com/sendbird/sendbird-calls-react-native/commit/e22f1d0c1a4c32aae95a0e21d78c96ff469b4a39))
* multiple answerCall ([196fda8](https://github.com/sendbird/sendbird-calls-react-native/commit/196fda8debf024c25f94e5fd1a194b53ea1400e4))
* query typescript fixes ([9bc3a62](https://github.com/sendbird/sendbird-calls-react-native/commit/9bc3a6248b4539c78bad01db2f016c1b7882014e))
* re-naming ModuleType more clearly. ([03f7002](https://github.com/sendbird/sendbird-calls-react-native/commit/03f70029d661f79f75ff96f484ac627ccd22897e))
* remove deprecated voip registration func ([bfdfe18](https://github.com/sendbird/sendbird-calls-react-native/commit/bfdfe18df0154798dd8e8aa3e08d549a24243b38))
* remove ipad from deployment target ([95102e5](https://github.com/sendbird/sendbird-calls-react-native/commit/95102e539201ddf2c4198c9d715579dd73e0fad0))
* remove unused gradle dependencies ([873ad97](https://github.com/sendbird/sendbird-calls-react-native/commit/873ad979118276d13c4df2dba5dffc9abc5bab95))
* renaming projects ([a0a7dfe](https://github.com/sendbird/sendbird-calls-react-native/commit/a0a7dfeff731b84a3895d270ea8039b215316052))
* **sample:** update ios to receive an incoming call in background ([88ac929](https://github.com/sendbird/sendbird-calls-react-native/commit/88ac929b8d4c8a846b6e3c08d396727f7a5954b0))
* type import error and typescript errors ([4220c7c](https://github.com/sendbird/sendbird-calls-react-native/commit/4220c7c5aaad0eb8ff0f8df4068d720533602eb4))
* update ios sdk for bugfix ([3c95cab](https://github.com/sendbird/sendbird-calls-react-native/commit/3c95cab12138c3bc21942525c735c90146ef01cb))


### Features

* added call history ([18fe6d2](https://github.com/sendbird/sendbird-calls-react-native/commit/18fe6d2edf5d3ff49daaab6591d734a70b19475b))
* **android:** added dial method ([32cd794](https://github.com/sendbird/sendbird-calls-react-native/commit/32cd794aba76d19c460acfae8ffced889c102b31))
* **android:** implement native query ([be85535](https://github.com/sendbird/sendbird-calls-react-native/commit/be8553528fd5c84d66a3ecd21735aa3b948cfd73))
* call sound ([0da3266](https://github.com/sendbird/sendbird-calls-react-native/commit/0da32660e26ff1d2886bcf9958d5648336b856ca))
* expose direct call methods to javascript ([48436cf](https://github.com/sendbird/sendbird-calls-react-native/commit/48436cf9b8c77ce5c38f9c6d6e121d402f3e2c98))
* icons ([5340fe5](https://github.com/sendbird/sendbird-calls-react-native/commit/5340fe5287fb76fbe5740a44e156081a3aa3c707))
* implement android common module ([12d85ed](https://github.com/sendbird/sendbird-calls-react-native/commit/12d85ed99cc06e037b069527641b12ba45b60490))
* implement android notification foreground-service ([e7dc2f2](https://github.com/sendbird/sendbird-calls-react-native/commit/e7dc2f2bf36aac2b8fd1c195ea8326303b3ce6d5))
* implement audio device select use case ([80a94ab](https://github.com/sendbird/sendbird-calls-react-native/commit/80a94abb36d9f7584b8aafd4b96e67ec3719ce8d))
* implement converter ([81aa66b](https://github.com/sendbird/sendbird-calls-react-native/commit/81aa66ba4496e62fcfeb059ec5fc2c397b2e3165))
* implement direct call and view ([176b456](https://github.com/sendbird/sendbird-calls-react-native/commit/176b4568785f3e5cbe75102a9bc3dd6f23c55036))
* implement direct call method, delegate ([b99eeac](https://github.com/sendbird/sendbird-calls-react-native/commit/b99eeace25befaad6f8aa1ac8c90add7d930b9a1))
* implement direct navigation ([bc675f8](https://github.com/sendbird/sendbird-calls-react-native/commit/bc675f8edad904c8505725ff0bf1829087365f97))
* implement error code ([98ab16a](https://github.com/sendbird/sendbird-calls-react-native/commit/98ab16a9d1cea3780b6543b9072a6b7b45084ca1))
* implement event flow ([cae0750](https://github.com/sendbird/sendbird-calls-react-native/commit/cae075060f84444760dcc6ae2c9ea084e74842d4))
* implement events ([addbdb3](https://github.com/sendbird/sendbird-calls-react-native/commit/addbdb366c05fa3a286735e4bd47bbe021ce2e14))
* implement foreground call flow ([f3d666c](https://github.com/sendbird/sendbird-calls-react-native/commit/f3d666c2559b83e40755b7cb759d0e9b5ce8b149))
* implement handleRemoteNotificationData method ([f28a8f1](https://github.com/sendbird/sendbird-calls-react-native/commit/f28a8f1adde49b6edcd5f888cb473f9ffdfbfb06))
* implement ios call handler (foreground only) ([3531b10](https://github.com/sendbird/sendbird-calls-react-native/commit/3531b1008a3388d19b30f535905842632989ad74))
* implement ios comon methods ([be0d51f](https://github.com/sendbird/sendbird-calls-react-native/commit/be0d51f3cfe0d35967654029be0e07581698804f))
* implement live duration with startedAt ([03458db](https://github.com/sendbird/sendbird-calls-react-native/commit/03458db9fbe3c3e56a2304801ba9eacb51dac453))
* implement mirror and resize mode to VideoView ([6b2256c](https://github.com/sendbird/sendbird-calls-react-native/commit/6b2256cb43ee7fbd6e9c43fb627c6bf7acc4d4d4))
* implement native event ([1b29484](https://github.com/sendbird/sendbird-calls-react-native/commit/1b2948471832b8263d8189c2cd5691fea10151a8))
* implement query range ([54e65f1](https://github.com/sendbird/sendbird-calls-react-native/commit/54e65f1e96973d2b7c623eb760ae4b5e54c95bf9))
* implement screens ([66ddde5](https://github.com/sendbird/sendbird-calls-react-native/commit/66ddde50c43b2dc416c6030342a9e6153c042edc))
* implement video call screen ([9a0bfb9](https://github.com/sendbird/sendbird-calls-react-native/commit/9a0bfb93cd899f8d6363cfa23f3d8283c6f5d8dd))
* implement voice view ([9f11b7d](https://github.com/sendbird/sendbird-calls-react-native/commit/9f11b7dd4702a29b7d49fa53ab8e0293837a29b9))
* implement voip registration ([d0c518c](https://github.com/sendbird/sendbird-calls-react-native/commit/d0c518c23cf07abba5b92602d4d253f0287f6489))
* ios video view, fix android video view ([ee9f509](https://github.com/sendbird/sendbird-calls-react-native/commit/ee9f509dc1a07fc2f12e056b2593a6bb487d4640))
* **ios:** implement media control ([21473cd](https://github.com/sendbird/sendbird-calls-react-native/commit/21473cd8fc7aa35c832a8d76be47e363e2535a42))
* **ios:** implement queries ([ce3a082](https://github.com/sendbird/sendbird-calls-react-native/commit/ce3a0820f77fe5f0ac4990a5517e694ccedca3ce))


### Reverts

* Revert "change setting" ([209396c](https://github.com/sendbird/sendbird-calls-react-native/commit/209396c70402995cf012ec3d422ae2200d507b1b))
