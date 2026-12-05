import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });

// Minimal CRC32 implementation for valid PNG chunks
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raw[y * stride] = 0; // filter none
    rgba.copy(raw, y * stride + 1, y * width * 4, (y + 1) * width * 4);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function sdRoundedRect(px, py, cx, cy, hw, hh, r) {
  const dx = Math.abs(px - cx) - hw + r;
  const dy = Math.abs(py - cy) - hh + r;
  const qx = Math.max(dx, 0);
  const qy = Math.max(dy, 0);
  return Math.hypot(qx, qy) + Math.min(Math.max(dx, dy), 0) - r;
}

function pointInTriangle(px, py, ax, ay, bx, by, cx, cy) {
  const v0x = cx - ax;
  const v0y = cy - ay;
  const v1x = bx - ax;
  const v1y = by - ay;
  const v2x = px - ax;
  const v2y = py - ay;
  const dot00 = v0x * v0x + v0y * v0y;
  const dot01 = v0x * v1x + v0y * v1y;
  const dot02 = v0x * v2x + v0y * v2y;
  const dot11 = v1x * v1x + v1y * v1y;
  const dot12 = v1x * v2x + v1y * v2y;
  const invDenom = 1 / (dot00 * dot11 - dot01 * dot01);
  const u = (dot11 * dot02 - dot01 * dot12) * invDenom;
  const v = (dot00 * dot12 - dot01 * dot02) * invDenom;
  return u >= 0 && v >= 0 && u + v <= 1;
}

function renderIcon(size, maskable = false) {
  const rgba = Buffer.alloc(size * size * 4);
  const cx = size / 2;
  const cy = size / 2;
  const badgeScale = maskable ? 0.62 : 0.78;
  const badgeHw = (size * badgeScale) / 2;
  const badgeHh = (size * badgeScale * 0.72) / 2;
  const badgeRadius = size * badgeScale * 0.22;

  // Play triangle inside badge
  const triScale = size * badgeScale;
  const ax = cx - triScale * 0.13;
  const ay = cy - triScale * 0.17;
  const bx = cx - triScale * 0.13;
  const by = cy + triScale * 0.17;
  const tx = cx + triScale * 0.19;
  const ty = cy;

  // Subtle top workbench accent bar
  const cardHw = size * (maskable ? 0.5 : 0.46);
  const cardRadius = size * 0.22;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      let r = 248;
      let g = 249;
      let b = 250;
      let a = 255;

      if (!maskable) {
        const dCard = sdRoundedRect(x + 0.5, y + 0.5, cx, cy, cardHw, cardHw, cardRadius);
        if (dCard > 1) {
          r = 255;
          g = 255;
          b = 255;
          a = 0;
        } else {
          r = 255;
          g = 255;
          b = 255;
          a = 255;
        }
      } else {
        r = 255;
        g = 255;
        b = 255;
        a = 255;
      }

      // Subtle light border on non-maskable icon
      if (!maskable) {
        const dCard = sdRoundedRect(x + 0.5, y + 0.5, cx, cy, cardHw, cardHw, cardRadius);
        if (dCard <= 0 && dCard > -size * 0.025) {
          r = 229;
          g = 231;
          b = 235;
        }
      }

      // YouTube red rounded rectangle
      const dBadge = sdRoundedRect(x + 0.5, y + 0.5, cx, cy, badgeHw, badgeHh, badgeRadius);
      if (dBadge <= 0) {
        r = 255;
        g = 0;
        b = 0;
        a = 255;

        // White play triangle
        if (pointInTriangle(x + 0.5, y + 0.5, ax, ay, bx, by, tx, ty)) {
          r = 255;
          g = 255;
          b = 255;
        }
      }

      // Subtle dark B2B workbench bar underneath badge
      const barY = cy + badgeHh + size * 0.075;
      const dBar = sdRoundedRect(
        x + 0.5,
        y + 0.5,
        cx,
        barY,
        badgeHw * 0.55,
        size * 0.02,
        size * 0.01
      );
      if (dBar <= 0) {
        r = 15;
        g = 15;
        b = 15;
        a = 255;
      }

      rgba[idx] = r;
      rgba[idx + 1] = g;
      rgba[idx + 2] = b;
      rgba[idx + 3] = a;
    }
  }
  return encodePng(size, size, rgba);
}

const targets = [
  { file: 'pwa-192x192.png', size: 192, maskable: false },
  { file: 'pwa-512x512.png', size: 512, maskable: false },
  { file: 'pwa-maskable-512x512.png', size: 512, maskable: true },
  { file: 'apple-touch-icon.png', size: 180, maskable: true },
];

for (const t of targets) {
  const png = renderIcon(t.size, t.maskable);
  fs.writeFileSync(path.join(publicDir, t.file), png);
  console.log(`Generated ${t.file} (${png.length} bytes)`);
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none">
  <rect width="128" height="128" rx="28" fill="#FFFFFF"/>
  <rect x="2" y="2" width="124" height="124" rx="26" stroke="#E5E7EB" stroke-width="3"/>
  <rect x="20" y="34" width="88" height="60" rx="18" fill="#FF0000"/>
  <path d="M56 50L80 64L56 78V50Z" fill="#FFFFFF"/>
  <rect x="40" y="103" width="48" height="5" rx="2.5" fill="#0F0F0F"/>
</svg>
`;
fs.writeFileSync(path.join(publicDir, 'favicon.svg'), svg, 'utf8');
console.log('Generated favicon.svg');
