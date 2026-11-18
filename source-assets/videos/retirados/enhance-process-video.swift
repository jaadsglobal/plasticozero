// Local macOS utility. Retains the supplied video; creates a sharpened 1080p derivative.
// Upscaling improves presentation, but does not recover detail absent in the source.
import Foundation
import AVFoundation
import CoreImage
import CoreVideo

let input = URL(fileURLWithPath: CommandLine.arguments[1])
let output = URL(fileURLWithPath: CommandLine.arguments[2])
let temporary = URL(fileURLWithPath: NSTemporaryDirectory()).appendingPathComponent("nuria-process-\(UUID().uuidString).mp4")
let asset = AVURLAsset(url: input)
let source = try await asset.loadTracks(withMediaType: .video)[0]
let size = try await source.load(.naturalSize)
let reader = try AVAssetReader(asset: asset)
let trackOutput = AVAssetReaderTrackOutput(track: source, outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA])
trackOutput.alwaysCopiesSampleData = false
reader.add(trackOutput)
let writer = try AVAssetWriter(outputURL: temporary, fileType: .mp4)
let width = 1920, height = 1080
let videoInput = AVAssetWriterInput(mediaType: .video, outputSettings: [AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: width, AVVideoHeightKey: height, AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: 3_600_000, AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel, AVVideoMaxKeyFrameIntervalKey: 50]])
let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: videoInput, sourcePixelBufferAttributes: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA, kCVPixelBufferWidthKey as String: width, kCVPixelBufferHeightKey as String: height, kCVPixelBufferIOSurfacePropertiesKey as String: [:]])
writer.add(videoInput)
writer.startWriting(); writer.startSession(atSourceTime: .zero); reader.startReading()
let context = CIContext(options: [.cacheIntermediates: false])
let bounds = CGRect(x: 0, y: 0, width: width, height: height)
let scale = min(Double(width)/size.width, Double(height)/size.height)
var frames = 0
while let sample = trackOutput.copyNextSampleBuffer() {
    while !videoInput.isReadyForMoreMediaData { try await Task.sleep(nanoseconds: 2_000_000) }
    guard let sourceBuffer = CMSampleBufferGetImageBuffer(sample), let pool = adaptor.pixelBufferPool else { fatalError("Missing image buffer") }
    var result: CVPixelBuffer?
    guard CVPixelBufferPoolCreatePixelBuffer(nil, pool, &result) == kCVReturnSuccess, let buffer = result else { fatalError("Cannot allocate frame") }
    let image = CIImage(cvPixelBuffer: sourceBuffer)
        .applyingFilter("CILanczosScaleTransform", parameters: [kCIInputScaleKey: scale, kCIInputAspectRatioKey: 1.0])
        .applyingFilter("CIUnsharpMask", parameters: [kCIInputRadiusKey: 1.1, kCIInputIntensityKey: 0.32])
    let centered = image.transformed(by: CGAffineTransform(translationX: (Double(width)-image.extent.width)/2-image.extent.minX, y: (Double(height)-image.extent.height)/2-image.extent.minY))
    let filled = centered.composited(over: CIImage(color: CIColor(red: 7/255.0, green: 29/255.0, blue: 54/255.0)).cropped(to: bounds))
    context.render(filled, to: buffer, bounds: bounds, colorSpace: CGColorSpaceCreateDeviceRGB())
    guard adaptor.append(buffer, withPresentationTime: CMSampleBufferGetPresentationTimeStamp(sample)) else { throw writer.error ?? NSError(domain: "Video", code: 1) }
    frames += 1
}
guard reader.status == .completed else { throw reader.error ?? NSError(domain: "Video", code: 2) }
videoInput.markAsFinished()
await writer.finishWriting()
guard writer.status == .completed else { throw writer.error ?? NSError(domain: "Video", code: 3) }
let enhanced = AVURLAsset(url: temporary)
let composition = AVMutableComposition()
let duration = try await asset.load(.duration)
let range = CMTimeRange(start: .zero, duration: duration)
let enhancedTrack = try await enhanced.loadTracks(withMediaType: .video)[0]
try composition.addMutableTrack(withMediaType: .video, preferredTrackID: kCMPersistentTrackID_Invalid)!.insertTimeRange(range, of: enhancedTrack, at: .zero)
for track in try await asset.loadTracks(withMediaType: .audio) {
    try composition.addMutableTrack(withMediaType: .audio, preferredTrackID: kCMPersistentTrackID_Invalid)!.insertTimeRange(range, of: track, at: .zero)
}
guard let exporter = AVAssetExportSession(asset: composition, presetName: AVAssetExportPresetPassthrough) else { fatalError("Cannot create export") }
exporter.shouldOptimizeForNetworkUse = true
try await exporter.export(to: output, as: .mp4)
try FileManager.default.removeItem(at: temporary)
print("Exported \(frames) frames: \(width)×\(height); original audio retained; \(output.path)")
