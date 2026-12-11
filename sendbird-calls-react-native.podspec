require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))

# folly_version = '2021.06.28.00-v2'
# folly_compiler_flags = '-DFOLLY_NO_CONFIG -DFOLLY_MOBILE=1 -DFOLLY_USE_LIBCPP=1 -Wno-comma -Wno-shorten-64-to-32'

Pod::Spec.new do |s|
  s.name         = "sendbird-calls-react-native"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.homepage     = package["homepage"]
  s.license      = package["license"]
  s.authors      = package["author"]

  s.platforms    = { :ios => "12.0" }
  s.source       = { :git => "https://github.com/sendbird/sendbird-calls-react-native.git", :tag => "#{s.version}" }

  s.cocoapods_version = ">= 1.11.3"
  s.default_subspecs = 'Core'

  s.subspec 'Core' do |core|
    core.source_files = "ios/**/*.{h,m,mm,swift}"
    core.exclude_files = "ios/ScreenShare/Broadcast/RNSBScreenShareBroadcastHandler.swift"
    core.dependency "React-Core"
    core.ios.deployment_target = "14.0"
    core.vendored_frameworks = "Vendor/SendBirdCalls.xcframework", "Vendor/WebRTC.xcframework"
    framework_dir = '${PODS_XCFRAMEWORKS_BUILD_DIR}/sendbird-calls-react-native/Core'
    # A CocoaPods recopy removes these stamps. The embed phase excludes Headers from the app.
    stamps = %w[SendBirdCalls WebRTC].map { |name| "#{framework_dir}/#{name}.framework/Headers/.sendbird-embed-ready" }
    core.script_phase = {
      :name => 'Prepare Calls frameworks for embedding',
      :execution_position => :after_compile,
      :output_files => stamps,
      :script => <<~'SH'
        set -eu
        for stamp in "$SCRIPT_OUTPUT_FILE_0" "$SCRIPT_OUTPUT_FILE_1"; do
          headers=$(dirname "$stamp")
          framework=$(dirname "$headers")
          binary="$framework/$(basename "$framework" .framework)"
          if [ -d "$headers" ] && [ -f "$binary" ]; then
            for path in "$framework" "$binary" "$headers"; do
              if [ ! -w "$path" ]; then
                chmod u+w "$path"
              fi
            done
            touch "$stamp"
          fi
        done
      SH
    }
    # SendBirdCalls.xcframework has no x86_64 simulator slice. Release and generic simulator builds
    # request arm64 and x86_64 even on Apple Silicon, so exclude x86_64 from this pod and the app.
    sim_arm64_only = { "EXCLUDED_ARCHS[sdk=iphonesimulator*]" => "$(inherited) x86_64" }
    core.pod_target_xcconfig = sim_arm64_only
    core.user_target_xcconfig = sim_arm64_only
  end

  s.subspec 'Broadcast' do |broadcast|
    broadcast.source_files = "ios/ScreenShare/Broadcast/RNSBScreenShareBroadcastHandler.swift",
                             "ios/ScreenShare/Broadcast/SocketConnection.swift"
    broadcast.frameworks = "ReplayKit"
  end

#   if ENV['RCT_NEW_ARCH_ENABLED'] == '1' then
#       s.compiler_flags = folly_compiler_flags + " -DRCT_NEW_ARCH_ENABLED=1"
#       s.pod_target_xcconfig    = {
#           "HEADER_SEARCH_PATHS" => "\"$(PODS_ROOT)/boost\"",
#           "CLANG_CXX_LANGUAGE_STANDARD" => "c++17"
#       }
#       s.dependency "React-Codegen"
#       s.dependency "RCT-Folly", folly_version
#       s.dependency "RCTRequired"
#       s.dependency "RCTTypeSafety"
#       s.dependency "ReactCommon/turbomodule/core"
#   end
end
