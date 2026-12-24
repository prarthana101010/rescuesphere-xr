// Zero-dependency RescueSphere XR PNG Icon Generator (Node built-in zlib + fs only)
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  crcTable[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const t = Buffer.from(type, 'ascii');
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

function mix(a, b, t) {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}
function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function renderIcon(size) {
  const raw = Buffer.alloc(size * (1 + size * 3));
  const cosA = Math.cos((24 * Math.PI) / 180);
  const sinA = Math.sin((24 * Math.PI) / 180);

  for (let y = 0; y < size; y++) {
    const rowStart = y * (1 + size * 3);
    raw[rowStart] = 0; // filter: None
    const ny = (y + 0.5) / size;

    for (let x = 0; x < size; x++) {
      const nx = (x + 0.5) / size;
      // Diagonal gradient: #071a42 -> #1d4ed8 -> #06b6d4
      const t = clamp01(0.55 * nx + 0.45 * ny);
      let r, g, b;
      if (t < 0.52) {
        const u = t / 0.52;
        r = mix(7, 29, u);
        g = mix(26, 78, u);
        b = mix(66, 216, u);
      } else {
        const u = (t - 0.52) / 0.48;
        r = mix(29, 6, u);
        g = mix(78, 182, u);
        b = mix(216, 212, u);
      }

      const dx = nx - 0.5;
      const dy = ny - 0.5;
      const dist = Math.hypot(dx, dy);

      // Soft radial glow behind emblem
      const glow = Math.exp(-dist * dist * 16) * 0.22;
      r = mix(r, 125, glow);
      g = mix(g, 211, glow);
      b = mix(b, 252, glow);

      const blend = (cr, cg, cb, alpha) => {
        const a = clamp01(alpha);
        r = mix(r, cr, a);
        g = mix(g, cg, a);
        b = mix(b, cb, a);
      };

      // Tilted cyan orbital ellipse ring (#a5f3fc)
      const ex = dx * cosA - dy * sinA;
      const ey = dx * sinA + dy * cosA;
      const ed = Math.hypot(ex / 0.37, ey / 0.145);
      const orbitDist = Math.abs(ed - 1.0) * 0.145;
      const orbitAlpha = 1 - clamp01((orbitDist - 0.011) / 0.008);
      if (orbitAlpha > 0) blend(165, 243, 252, orbitAlpha * 0.92);

      // Outer white circle ring
      const ringDist = Math.abs(dist - 0.295);
      const ringAlpha = 1 - clamp01((ringDist - 0.016) / 0.007);
      if (ringAlpha > 0) blend(255, 255, 255, ringAlpha * 0.96);

      // Bold centered white medical cross (+)
      const inVert = Math.abs(dx) < 0.056 && Math.abs(dy) < 0.165;
      const inHorz = Math.abs(dy) < 0.056 && Math.abs(dx) < 0.165;
      if (inVert || inHorz) {
        blend(255, 255, 255, 1);
      }

      // Top-right cyan notification dot with dark navy border
      const nd = Math.hypot(nx - 0.715, ny - 0.285);
      if (nd < 0.072) blend(7, 18, 41, 1 - clamp01((nd - 0.065) / 0.007));
      if (nd < 0.048) blend(34, 211, 238, 1 - clamp01((nd - 0.042) / 0.006));

      const idx = rowStart + 1 + x * 3;
      raw[idx] = Math.round(clamp01(r / 255) * 255);
      raw[idx + 1] = Math.round(clamp01(g / 255) * 255);
      raw[idx + 2] = Math.round(clamp01(b / 255) * 255);
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]);
}

const outDir = path.join(process.cwd(), 'public');
fs.mkdirSync(outDir, { recursive: true });
for (const sz of [192, 512]) {
  const target = path.join(outDir, `icon-${sz}.png`);
  fs.writeFileSync(target, renderIcon(sz));
  console.log(`Created ${target}`);
}
