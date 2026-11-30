import Foundation
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers
// usage: compose-bottles out.(png|jpg) W H bg(hex|none) cutout.png:cx:cy:height [more ...]
// Puts trimmed bottle cutouts (transparent PNGs, see trim-bottle.swift) on a flat color (or transparent) canvas. cx, cy = center of the bottle, height = its visible height, all in px, y from the top.
// compile: swiftc -O tools/compose-bottles.swift -o /tmp/compose
let a = CommandLine.arguments
let W = Int(a[2])!, H = Int(a[3])!
let cs = CGColorSpaceCreateDeviceRGB()
let ctx = CGContext(data: nil, width: W, height: H, bitsPerComponent: 8, bytesPerRow: 0, space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
ctx.interpolationQuality = .high
if a[4] != "none" {
  let hex = a[4].replacingOccurrences(of: "#", with: "")
  let c = stride(from: 0, to: 6, by: 2).map { Double(Int(hex.dropFirst($0).prefix(2), radix: 16)!) / 255 }
  ctx.setFillColor(CGColor(red: c[0], green: c[1], blue: c[2], alpha: 1)); ctx.fill(CGRect(x: 0, y: 0, width: W, height: H))
}
for spec in a[5...] {
  let p = spec.split(separator: ":").map(String.init)
  let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: p[0]) as CFURL, nil)!
  let img = CGImageSourceCreateImageAtIndex(src, 0, nil)!
  let cx = Double(p[1])!, cy = Double(p[2])!, h = Double(p[3])!
  let s = h / Double(img.height), w = Double(img.width) * s
  ctx.draw(img, in: CGRect(x: cx - w / 2, y: Double(H) - cy - h / 2, width: w, height: h))
}
let out = ctx.makeImage()!
let isPng = a[1].lowercased().hasSuffix(".png")
let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: a[1]) as CFURL, (isPng ? UTType.png : UTType.jpeg).identifier as CFString, 1, nil)!
CGImageDestinationAddImage(dest, out, [kCGImageDestinationLossyCompressionQuality: 0.92] as CFDictionary)
CGImageDestinationFinalize(dest)
print("wrote \(a[1]) \(W)x\(H)")
