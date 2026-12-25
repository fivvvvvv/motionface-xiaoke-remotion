// Procedurally generates public/bgm.wav (30s): a cheerful pluck loop plus
// cartoon SFX synced to the animation beats. No audio assets are committed;
// `npm run render` / `npm run studio` run this first.
import {mkdirSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const SR = 44100;
const DUR = 30;
const buf = new Float32Array(SR * DUR);

const add = (t0, dur, fn) => {
  const start = Math.floor(t0 * SR);
  const n = Math.floor(dur * SR);
  for (let i = 0; i < n && start + i < buf.length; i++) {
    buf[start + i] += fn(i / SR, i / n);
  }
};
const tone = (freq, t, decay = 6) => Math.sin(2 * Math.PI * freq * t) * Math.exp(-decay * t);
const pluck = (t0, freq, vol = 0.16) =>
  add(t0, 0.55, (t) => vol * (tone(freq, t, 7) + 0.45 * tone(freq * 2, t, 11) + 0.18 * tone(freq * 3, t, 16)));
const bass = (t0, freq) => add(t0, 0.5, (t) => 0.17 * tone(freq, t, 5));
const hat = (t0, vol = 0.05) =>
  add(t0, 0.05, (t, p) => vol * (Math.random() * 2 - 1) * (1 - p) * (t > 0.004 ? 1 : t / 0.004));
const pop = (t0, f0 = 520, vol = 0.22) =>
  add(t0, 0.16, (t) => vol * Math.sin(2 * Math.PI * (f0 + 900 * t) * t) * Math.exp(-22 * t));
const whoosh = (t0, dur = 0.45, vol = 0.1) => {
  let last = 0;
  add(t0, dur, (t, p) => {
    const white = Math.random() * 2 - 1;
    last = last * (0.92 - p * 0.5) + white * (0.08 + p * 0.5);
    return vol * last * Math.sin(Math.PI * p);
  });
};
const clang = (t0) => {
  [1244, 1866, 2489, 3318].forEach((fr, i) =>
    add(t0, 0.7, (t) => (0.14 / (i + 1)) * Math.sin(2 * Math.PI * fr * t) * Math.exp(-9 * t)));
  add(t0, 0.12, (t, p) => 0.16 * (Math.random() * 2 - 1) * (1 - p));
};
const ding = (t0) => add(t0, 1.1, (t) => 0.2 * (tone(1568, t, 3.2) + 0.5 * tone(2093, t, 4.5)));
const bonk = (t0) => add(t0, 0.32, (t) => 0.3 * Math.sin(2 * Math.PI * (190 - 320 * t) * t) * Math.exp(-11 * t));
const thunk = (t0) => add(t0, 0.2, (t) => 0.26 * Math.sin(2 * Math.PI * 120 * t) * Math.exp(-18 * t));
const zip = (t0, dur = 0.7) =>
  add(t0, dur, (t, p) => 0.07 * Math.sin(2 * Math.PI * (300 + 2400 * p) * t) * Math.sin(Math.PI * p));

/* ---- BGM: C – Am – F – G pluck loop at 120bpm, from 1.2s to 26s ---- */
const chords = [
  {root: 130.81, notes: [523.25, 659.25, 783.99, 659.25]},
  {root: 110.0, notes: [440.0, 523.25, 659.25, 523.25]},
  {root: 87.31, notes: [349.23, 440.0, 523.25, 440.0]},
  {root: 98.0, notes: [392.0, 493.88, 587.33, 493.88]},
];
for (let bar = 0; bar < 13; bar++) {
  const tBar = 1.2 + bar * 2;
  if (tBar > 25.4) break;
  const chord = chords[bar % 4];
  const fade = bar > 11 ? 0.55 : 1;
  for (let eighth = 0; eighth < 8; eighth++) {
    const t = tBar + eighth * 0.25;
    if (t > 26) break;
    pluck(t, chord.notes[eighth % 4] * (eighth === 6 ? 2 : 1), 0.13 * fade);
    if (eighth % 2 === 1) hat(t, 0.035 * fade);
    if (eighth % 4 === 0) bass(t, chord.root);
    if (eighth === 4) bass(t, chord.root * 1.5);
  }
}

/* ---- SFX synced to the picture (frame / 30) ---- */
[8, 14, 20, 26].forEach((fr) => hat(fr / 30, 0.09)); // typing ticks
pop(58 / 30, 380, 0.26); // Xiaoke lands
pop(66 / 30, 660); // 开工!
[70, 92, 114, 134].forEach((fr, i) => { whoosh((fr - 16) / 30, 0.5, 0.07); pop(fr / 30, 440 + i * 90); });
pop(184 / 30, 300, 0.14); // 这段在发呆
whoosh(218 / 30, 0.6, 0.09);
clang(238 / 30); // 哐当!
pop(294 / 30, 720, 0.24); // 空心入网!
whoosh(318 / 30, 0.7, 0.1); // flip transition
pop(348 / 30, 580); // caption lands
thunk(430 / 30); // Ctrl+Z press
pop(446 / 30, 880, 0.18); // 已修正 stamp
zip(462 / 30, 1.0); // flash slider
zip(500 / 30, 0.85); // saturation slider
pop(514 / 30, 980, 0.2); // 饱和度拉满!
zip(566 / 30, 1.1); // zoom slider
[620, 648, 676, 704].forEach((fr) => { thunk(fr / 30); pop(fr / 30, 700, 0.16); }); // 卡点
whoosh(712 / 30, 0.9, 0.08); // arm to export
ding(774 / 30); // 叮! export done
bonk(782 / 30); // BONK!
[824, 854].forEach((fr) => pop(fr / 30, 620, 0.15)); // finale montage cuts
[523.25, 659.25, 783.99, 1046.5].forEach((fr, i) => pluck(28.4 + i * 0.13, fr, 0.17)); // final arpeggio
add(28.4, 1.6, (t) => 0.1 * (tone(261.63, t, 2.2) + tone(392, t, 2.2)));

/* ---- soft-limit + write 16-bit mono WAV ---- */
const out = Buffer.alloc(44 + buf.length * 2);
out.write('RIFF', 0); out.writeUInt32LE(36 + buf.length * 2, 4); out.write('WAVE', 8);
out.write('fmt ', 12); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(1, 22);
out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 2, 28); out.writeUInt16LE(2, 32); out.writeUInt16LE(16, 34);
out.write('data', 36); out.writeUInt32LE(buf.length * 2, 40);
for (let i = 0; i < buf.length; i++) {
  const v = Math.tanh(buf[i] * 1.15);
  out.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(v * 32767))), 44 + i * 2);
}
const publicDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
mkdirSync(publicDir, {recursive: true});
writeFileSync(join(publicDir, 'bgm.wav'), out);
console.log('wrote public/bgm.wav');
