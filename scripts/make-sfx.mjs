// Synthesises every sound effect + ambience as 16-bit WAV. No downloads, fully deterministic.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/sfx');
fs.mkdirSync(OUT, {recursive: true});
const SR = 44100;
let seed = 12345;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const buf = (s) => new Float32Array(Math.floor(s * SR));
const lp = (x, k) => { let y = 0; for (let i = 0; i < x.length; i++) { y += (x[i] - y) * k; x[i] = y; } return x; };
const hp = (x, k) => { const l = Float32Array.from(x); lp(l, k); for (let i = 0; i < x.length; i++) x[i] -= l[i]; return x; };
const norm = (x, p = 0.8) => { let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); if (m > 0) for (let i = 0; i < x.length; i++) x[i] = (x[i] / m) * p; return x; };
const loopFix = (x, fade = 0.4) => { const f = Math.floor(fade * SR); for (let i = 0; i < f; i++) { const k = i / f; x[i] = x[i] * k + x[x.length - f + i] * (1 - k); } return x.slice(0, x.length - f); };
const write = (name, x) => {
  const d = Buffer.alloc(44 + x.length * 2);
  d.write('RIFF', 0); d.writeUInt32LE(36 + x.length * 2, 4); d.write('WAVEfmt ', 8); d.writeUInt32LE(16, 16); d.writeUInt16LE(1, 20); d.writeUInt16LE(1, 22);
  d.writeUInt32LE(SR, 24); d.writeUInt32LE(SR * 2, 28); d.writeUInt16LE(2, 32); d.writeUInt16LE(16, 34); d.write('data', 36); d.writeUInt32LE(x.length * 2, 40);
  for (let i = 0; i < x.length; i++) d.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(x[i] * 32767))), 44 + i * 2);
  fs.writeFileSync(path.join(OUT, name + '.wav'), d);
};
const tone = (x, f0, f1, amp, from = 0, dur = x.length / SR, decay = 4) => {
  let ph = 0; const n = Math.floor(dur * SR);
  for (let i = 0; i < n && from * SR + i < x.length; i++) { const k = i / n; const f = f0 + (f1 - f0) * k; ph += (2 * Math.PI * f) / SR; x[Math.floor(from * SR) + i] += Math.sin(ph) * amp * Math.exp(-decay * k) * Math.min(1, i / 200); }
};

// one-shots
{ const x = buf(0.7); for (let i = 0; i < x.length; i++) x[i] = rnd(); lp(x, 0.08); const y = buf(0.7); for (let i = 0; i < y.length; i++) { const k = i / y.length; y[i] = x[i] * Math.sin(Math.PI * k) ** 2 * (1 + 3 * k); } write('whoosh', norm(hp(lp(y, 0.2), 0.02), 0.7)); }
{ const x = buf(0.18); tone(x, 900, 250, 1, 0, 0.18, 7); write('pop', norm(x)); }
{ const x = buf(0.35); tone(x, 120, 45, 1, 0, 0.35, 6); for (let i = 0; i < 2000; i++) x[i] += rnd() * 0.3 * (1 - i / 2000); write('thud', norm(x)); }
{ const x = buf(0.6); let ph = 0; for (let i = 0; i < x.length; i++) { const k = i / x.length; const f = 280 + Math.sin(k * 30) * 140 * (1 - k) - k * 60; ph += (2 * Math.PI * f) / SR; x[i] = Math.sin(ph) * Math.exp(-3 * k); } write('boing', norm(x)); }
{ const x = buf(1.2); tone(x, 1320, 1320, 1, 0, 1.2, 4); tone(x, 1980, 1980, 0.4, 0, 1.2, 5); write('ding', norm(x, 0.6)); }
{ const x = buf(1.6); for (let h = 1; h <= 5; h++) tone(x, 880 * h * 1.0, 880 * h, 1 / h ** 1.3, 0, 1.6, 3 + h); write('bell', norm(x, 0.6)); }
{ const x = buf(0.5); for (let i = 0; i < x.length; i++) { const k = i / x.length; x[i] = (Math.sign(Math.sin(i * 0.08 * (1 + k * 3))) * 0.4 + rnd() * 0.6) * Math.exp(-5 * k); } write('zap', norm(x)); }
{ const x = buf(1.6); tone(x, 90, 30, 1, 0, 1.6, 3); const n = buf(1.6); for (let i = 0; i < n.length; i++) n[i] = rnd() * Math.exp(-4 * i / n.length); lp(n, 0.1); for (let i = 0; i < x.length; i++) x[i] += n[i] * 1.2; write('boom', norm(x)); }
{ const x = buf(0.35); for (let i = 0; i < x.length; i++) x[i] = rnd() * Math.sin(Math.PI * i / x.length); write('page', norm(hp(x, 0.05), 0.5)); }
{ const x = buf(0.5); for (let k = 0; k < 4; k++) { const s = Math.floor(k * 0.07 * SR); for (let i = 0; i < 1800; i++) x[s + i] += rnd() * Math.exp(-i / 300); } write('cash', norm(hp(x, 0.2), 0.6)); }
{ const x = buf(0.9); for (let b = 0; b < 2; b++) { const o = b * 0.42; let ph = 0; for (let i = 0; i < 0.3 * SR; i++) { const k = i / (0.3 * SR); ph += (2 * Math.PI * (500 - 220 * k + Math.sin(i * 0.01) * 20)) / SR; x[Math.floor(o * SR) + i] += (Math.sign(Math.sin(ph)) * 0.35 + Math.sin(ph) * 0.4) * Math.exp(-3 * k); } } write('bark', norm(lp(x, 0.3))); }
{ const x = buf(0.2); for (let i = 0; i < x.length; i++) x[i] = rnd() * Math.exp(-30 * i / x.length); write('click', norm(hp(x, 0.3), 0.6)); }
{ const x = buf(1.4); [523, 659, 784, 1046].forEach((f, i) => tone(x, f, f, 0.6, i * 0.08, 1.2, 3.5)); write('tada', norm(x, 0.6)); }
{ const x = buf(1.2); tone(x, 150, 60, 1, 0, 1.2, 3); tone(x, 155, 62, 0.8, 0, 1.2, 3); write('sting', norm(x, 0.7)); }
{ const x = buf(0.6); for (let r = 0; r < 2; r++) tone(x, 2400, 2400, 0.6, r * 0.2, 0.18, 6); write('bicycle', norm(x, 0.5)); }
{ const x = buf(0.1); tone(x, 1800, 1800, 1, 0, 0.1, 12); write('tick', norm(x, 0.5)); }

// loops
const loop = (name, secs, fn, g = 0.7) => { const x = buf(secs); fn(x); write(name, norm(loopFix(x), g)); };
loop('amb_rain', 8, (x) => { for (let i = 0; i < x.length; i++) x[i] = rnd(); hp(x, 0.05); lp(x, 0.6); });
loop('amb_wind', 8, (x) => { for (let i = 0; i < x.length; i++) x[i] = rnd() * (0.6 + 0.4 * Math.sin(i / SR * 0.8)); lp(x, 0.03); });
loop('amb_crickets', 8, (x) => { for (let i = 0; i < x.length; i++) { const t = i / SR; const pulse = (Math.sin(t * 2 * Math.PI * 6) > 0.3 ? 1 : 0) * (Math.sin(t * 2 * Math.PI * 0.5) > -0.2 ? 1 : 0.2); x[i] = Math.sin(t * 2 * Math.PI * 4300) * pulse * 0.4 + Math.sin(t * 2 * Math.PI * 3900) * pulse * 0.2 + rnd() * 0.02; } });
loop('amb_village', 8, (x) => { for (let i = 0; i < x.length; i++) x[i] = rnd(); lp(x, 0.02); for (let k = 0; k < 6; k++) { const s = Math.floor(rnd() * 0.5 * x.length + x.length * 0.25); tone(x, 2200 + rnd() * 600, 3000 + rnd() * 500, 0.25, s / SR, 0.25, 5); } }, 0.6);
loop('amb_birds', 8, (x) => { for (let i = 0; i < x.length; i++) x[i] = rnd() * 0.05; for (let k = 0; k < 14; k++) { const s = Math.abs(rnd()) * 7; const f = 2400 + Math.abs(rnd()) * 1800; tone(x, f, f + 900, 0.5, s, 0.12, 4); tone(x, f + 600, f - 300, 0.4, s + 0.14, 0.1, 4); } }, 0.5);
loop('amb_airport', 8, (x) => { for (let i = 0; i < x.length; i++) x[i] = rnd(); lp(x, 0.04); for (let i = 0; i < x.length; i++) x[i] += Math.sin(i / SR * 2 * Math.PI * 110) * 0.15; }, 0.5);
loop('amb_hum', 8, (x) => { for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] = Math.sin(t * 2 * Math.PI * 100) * 0.5 + Math.sin(t * 2 * Math.PI * 200) * 0.25 + rnd() * 0.06; } }, 0.5);
loop('amb_crowd', 8, (x) => { for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] = rnd() * (0.5 + 0.5 * Math.abs(Math.sin(t * 9) * Math.sin(t * 3.1))); } lp(x, 0.07); hp(x, 0.01); }, 0.6);
loop('amb_street', 8, (x) => { for (let i = 0; i < x.length; i++) x[i] = rnd(); lp(x, 0.015); for (let k = 0; k < 3; k++) tone(x, 400, 360, 0.2, 1 + k * 2.2, 0.35, 3); }, 0.5);
loop('steps', 4, (x) => { for (let s = 0; s < 8; s++) { const o = Math.floor((s * 0.5 + 0.1) * SR); for (let i = 0; i < 2400; i++) x[o + i] += (rnd() * 0.5 + Math.sin(i * 0.02) * 0.5) * Math.exp(-i / 500); } lp(x, 0.2); }, 0.6);
console.log('✔ sfx written to', OUT, fs.readdirSync(OUT).length, 'files');