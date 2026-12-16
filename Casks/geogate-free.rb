cask "geogate-free" do
  version "0.1.0-beta.1"
  sha256 "c3c6180c9b53b3c31deef954f7d8e25daa3e0b59c243a3584834d65d227171c8"

  url "https://github.com/ExCoder/GeoGate/releases/download/v0.1.0-beta.1/GeoGate-Free-macOS-arm64.zip"
  name "GeoGate Free"
  desc "Route one running application through your own proxy"
  homepage "https://excoder.github.io/GeoGate/"

  depends_on arch: :arm64

  app "GeoGate Free.app"

  caveats <<~EOS
    Russian interface. This beta is ad-hoc signed and has not been notarized.
    If macOS blocks launch, keep Gatekeeper enabled.
  EOS
end
