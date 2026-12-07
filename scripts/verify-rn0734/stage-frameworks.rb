require 'digest'
require 'fileutils'
require 'tmpdir'

module CallsFrameworkProbe
  RELEASES = {
    'SendBirdCalls' => ['sendbird-calls-ios', '1.12.3', '7db20ef0185f4e0982f9b1fc6b9dd52452e48e0d66d5385915a8116c1476ced8'],
    'WebRTC' => ['sendbird-webrtc-ios', '1.10.0', '7b686e5905ce03fbd8c31c2ffe20a1195074be42a12ae0cd8f922f585d3b5d23']
  }.freeze

  def self.stage(root)
    vendor = File.join(root, 'Vendor')
    FileUtils.mkdir_p(vendor)
    File.open(File.join(vendor, '.lock'), 'w') do |lock|
      lock.flock(File::LOCK_EX)
      RELEASES.each do |name, (repo, version, sha)|
        base = File.join(vendor, sha)
        next if File.file?(File.join(base, "#{name}.xcframework", 'Info.plist'))

        Dir.mktmpdir('staging-', vendor) do |tmp|
          zip = File.join(tmp, 'release.zip')
          url = "https://github.com/sendbird/#{repo}/releases/download/#{version}/#{name}.xcframework.zip"
          raise "Download failed for #{name}" unless system('curl', '--fail', '--silent', '--show-error', '--location', '--retry', '2', '--output', zip, url)
          raise "Checksum mismatch for #{name}" unless Digest::SHA256.file(zip).hexdigest == sha

          extracted = File.join(tmp, 'extracted')
          raise "Extraction failed for #{name}" unless system('ditto', '-x', '-k', zip, extracted)
          raise "Missing #{name} framework" unless File.file?(File.join(extracted, "#{name}.xcframework", 'Info.plist'))

          File.rename(extracted, base)
        end
      end
    end
    RELEASES.map { |name, release| "Vendor/#{release.last}/#{name}.xcframework" }
  end
end
