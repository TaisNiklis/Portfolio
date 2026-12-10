// Intrinsic size of a PNG, JPEG, WebP or SVG file, read at build time. Returns null when unknown.
import { readFileSync } from 'node:fs';

export function imageSize(path: string): { width: number; height: number } | null {
  let b: Buffer;
  try {
    b = readFileSync(path);
  } catch {
    return null;
  }
  // PNG: IHDR right after the signature.
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  // JPEG: walk the segments to the first SOF marker.
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      const len = b.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
        return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
      }
      i += 2 + len;
    }
    return null;
  }
  // WebP (VP8X extended format only; other variants fall through).
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP' && b.toString('ascii', 12, 16) === 'VP8X') {
    return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
  }
  // SVG: width/height on the root element, or the viewBox.
  const head = b.toString('utf8', 0, Math.min(b.length, 4096));
  const tag = head.match(/<svg\b[^>]*>/i)?.[0];
  if (tag) {
    const w = tag.match(/\bwidth="([\d.]+)(px)?"/)?.[1];
    const h = tag.match(/\bheight="([\d.]+)(px)?"/)?.[1];
    if (w && h) return { width: Math.round(+w), height: Math.round(+h) };
    const vb = tag.match(/viewBox="[\d.\-]+[ ,]+[\d.\-]+[ ,]+([\d.]+)[ ,]+([\d.]+)"/);
    if (vb) return { width: Math.round(+vb[1]), height: Math.round(+vb[2]) };
  }
  return null;
}
