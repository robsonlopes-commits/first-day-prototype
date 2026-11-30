import Foundation
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers

// Trim a transparent PNG to the bounding box of its visible pixels (alpha > 10), scale it so the TRIMMED height is exactly <height> px, and add <pad> px of transparent margin on every side.
// Two bottles trimmed with the same <height> have the same size in every application (the real bottles are the same size: 4.72 x 2.95 in).
// usage: trim-bottle in.png out.png <height> [pad]    (compile: swiftc -O tools/trim-bottle.swift -o /tmp/trim)
let a = CommandLine.arguments
guard a.count >= 4, let H = Int(a[3]) else { print("usage: trim in.png out.png height [pad]"); exit(1) }
let pad = a.count > 4 ? Int(a[4]) ?? 0 : 0
guard let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: a[1]) as CFURL, nil), let img = CGImageSourceCreateImageAtIndex(src, 0, nil) else { print("cannot read"); exit(1) }
let w = img.width, h = img.height
let cs = CGColorSpaceCreateDeviceRGB()
var px = [UInt8](repeating: 0, count: w * h * 4)
let ctx = CGContext(data: &px, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4, space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
ctx.draw(img, in: CGRect(x: 0, y: 0, width: w, height: h))
var x0 = w, y0 = h, x1 = -1, y1 = -1
for y in 0..<h { for x in 0..<w where px[(y * w + x) * 4 + 3] > 10 { if x < x0 { x0 = x }; if x > x1 { x1 = x }; if y < y0 { y0 = y }; if y > y1 { y1 = y } } }
let bw = x1 - x0 + 1, bh = y1 - y0 + 1
print("visible box \(bw) x \(bh) at (\(x0),\(y0)), ratio h/w \(String(format: "%.3f", Double(bh) / Double(bw)))")
let s = Double(H) / Double(bh)
let ow = Int((Double(bw) * s).rounded()), oh = H
let crop = img.cropping(to: CGRect(x: x0, y: y0, width: bw, height: bh))!
let W2 = ow + 2 * pad, H2 = oh + 2 * pad
let ctx2 = CGContext(data: nil, width: W2, height: H2, bitsPerComponent: 8, bytesPerRow: 0, space: cs, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
ctx2.interpolationQuality = .high
ctx2.draw(crop, in: CGRect(x: pad, y: pad, width: ow, height: oh))
let out = ctx2.makeImage()!
let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: a[2]) as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(dest, out, nil)
CGImageDestinationFinalize(dest)
print("wrote \(a[2]) \(W2) x \(H2) (bottle \(ow) x \(oh))")
