require 'digest'
require 'fileutils'
require 'tmpdir'

module SendbirdCallsFrameworks
  # Pin matching release assets from the iOS SDK's Package.swift and its WebRTC dependency.
  RELEASES = {
    'SendBirdCalls' => ['sendbird-calls-ios', '1.12.3', '7db20ef0185f4e0982f9b1fc6b9dd52452e48e0d66d5385915a8116c1476ced8'],
    'WebRTC' => ['sendbird-webrtc-ios', '1.10.0', '7b686e5905ce03fbd8c31c2ffe20a1195074be42a12ae0cd8f922f585d3b5d23']
  }.freeze

  def self.install(root)
    vendor = File.join(root, 'Vendor')
    FileUtils.mkdir_p(vendor)
    File.open(File.join(vendor, '.lock'), 'a') do |lock|
      lock.flock(File::LOCK_EX)
      RELEASES.map do |name, (repo, version, sha)|
        framework = "#{name}.xcframework"
        destination = File.join(vendor, sha)
        unless File.file?(File.join(destination, framework, 'Info.plist'))
          url = "https://github.com/sendbird/#{repo}/releases/download/#{version}/#{framework}.zip"
          download(vendor, destination, framework, url, sha)
        end
        File.join('Vendor', sha, framework)
      end
    end
  end

  def self.download(vendor, destination, framework, url, sha)
    Dir.mktmpdir('download-', vendor) do |tmp|
      zip = File.join(tmp, 'release.zip')
      warn "Downloading #{framework} from #{url}"
      unless system('curl', '--fail', '--silent', '--show-error', '--location', '--proto', '=https',
                    '--proto-redir', '=https', '--retry', '2', '--output', zip, url)
        raise "Failed to download #{url}"
      end
      raise "SHA-256 mismatch for #{url}" unless Digest::SHA256.file(zip).hexdigest == sha

      extracted = File.join(tmp, 'extracted')
      unless system('ditto', '-x', '-k', zip, extracted) && File.file?(File.join(extracted, framework, 'Info.plist'))
        raise "Failed to extract #{framework} from #{url}"
      end

      # Replace an incomplete cache entry only after the new archive is ready.
      FileUtils.rm_rf(destination) if File.exist?(destination)
      File.rename(extracted, destination)
    end
  end
end
