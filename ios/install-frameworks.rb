require 'digest'
require 'fileutils'
require 'tmpdir'

module SendbirdCallsFrameworks
  # Pin matching release assets from the iOS SDK's Package.swift and its WebRTC dependency.
  RELEASES = {
    'SendBirdCalls' => ['sendbird-calls-ios', '1.13.0', 'bf24d092b15870b5a2127257cd0852c2b13d995144bceadcc2627e885adaddd5'],
    'WebRTC' => ['sendbird-webrtc-ios', '1.12.0', '8388b7ab582ceb4c39a8434b566385d97d06306ae25966a1fa446c3d15e203ce']
  }.freeze

  def self.install(root)
    paths = RELEASES.map { |name, (_repo, _version, sha)| File.join('Vendor', sha, "#{name}.xcframework") }
    return paths if paths.all? { |path| File.file?(File.join(root, path, 'Info.plist')) }

    vendor = File.join(root, 'Vendor')
    FileUtils.mkdir_p(vendor)
    File.open(File.join(vendor, '.lock'), 'a') do |lock|
      lock.flock(File::LOCK_EX)
      RELEASES.each do |name, (repo, version, sha)|
        framework = "#{name}.xcframework"
        destination = File.join(vendor, sha)
        unless File.file?(File.join(destination, framework, 'Info.plist'))
          url = "https://github.com/sendbird/#{repo}/releases/download/#{version}/#{framework}.zip"
          download(vendor, destination, framework, url, sha)
        end
      end
    end
    paths
  end

  def self.download(vendor, destination, framework, url, sha)
    Dir.mktmpdir('download-', vendor) do |tmp|
      zip = File.join(tmp, 'release.zip')
      warn "Downloading #{framework} from #{url}"
      # The archives are under 20 MB each. Allow 15 minutes per archive, retries included,
      # so a stalled transfer cannot hold the lock forever.
      unless system('curl', '--fail', '--silent', '--show-error', '--location', '--proto', '=https',
                    '--proto-redir', '=https', '--retry', '2', '--retry-max-time', '900',
                    '--connect-timeout', '60', '--max-time', '900', '--output', zip, url)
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
