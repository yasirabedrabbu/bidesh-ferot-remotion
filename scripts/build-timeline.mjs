// Builds src/generated/<id>.json (lines, speakers, cues, durations) from
// script/*.md + public/srt/*.srt + public/audio/*.wav.
// Run: node scripts/build-timeline.mjs   (also runs inside the GitHub workflow)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "src/generated");
fs.mkdirSync(OUT, { recursive: true });

const scriptFile = fs.readdirSync(path.join(ROOT, "script")).find((f) => f.endsWith(".md"));
const md = fs.readFileSync(path.join(ROOT, "script", scriptFile), "utf8").replace(/\r/g, "");

const norm = (s) =>
  s.normalize("NFC").replace(/[\s\u200b-\u200f\u2060\ufeff]/g, "").replace(/[।,.!?…\-–—:;"'“”‘’()]/g, "");

// ---------- SRT ----------
const ts = (s) => {
  const m = s.trim().match(/(\d+):(\d+):(\d+)[,.](\d+)/);
  return +m[1] * 3600 + +m[2] * 60 + +m[3] + +m[4] / 1000;
};
function parseSrt(file) {
  const raw = fs.readFileSync(file, "utf8").replace(/\r/g, "").replace(/^\ufeff/, "").trim();
  return raw.split(/\n\s*\n/).map((b) => {
    const l = b.split("\n");
    const ti = l.findIndex((x) => x.includes("-->"));
    const [a, c] = l[ti].split("-->");
    return { start: ts(a), end: ts(c), text: l.slice(ti + 1).join(" ").trim() };
  });
}

// ---------- WAV duration ----------
function wavDuration(file) {
  if (!fs.existsSync(file)) return null;
  const fd = fs.openSync(file, "r");
  const head = Buffer.alloc(4096);
  fs.readSync(fd, head, 0, 4096, 0);
  fs.closeSync(fd);
  let p = 12, sr = 44100, ch = 1, bits = 16, data = null;
  while (p + 8 < head.length) {
    const id = head.toString("ascii", p, p + 4);
    const size = head.readUInt32LE(p + 4);
    if (id === "fmt ") { ch = head.readUInt16LE(p + 10); sr = head.readUInt32LE(p + 12); bits = head.readUInt16LE(p + 22); }
    if (id === "data") { data = size; break; }
    p += 8 + size + (size % 2);
  }
  if (data == null || data === 0xffffffff) data = fs.statSync(file).size - 44;
  return data / (sr * ch * (bits / 8));
}

// ---------- Script parsing ----------
const KNOWN = ["rafiq", "chacha", "shiuli", "ma", "sumon", "member", "karim", "extra"];
function parseLine(raw) {
  let t = raw.trim();
  let speaker = null;
  const m = t.match(/^@(\w+)\s*/);
  if (m) { speaker = m[1].toLowerCase(); t = t.slice(m[0].length); }
  const tags = [...t.matchAll(/\[([^\]]+)\]/g)].map((x) => x[1].toLowerCase());
  t = t.replace(/\[[^\]]*\]/g, "").trim();
  if (speaker && !KNOWN.includes(speaker)) console.warn("unknown speaker", speaker);
  return { speaker, tag: tags[0] ?? null, tags, text: t };
}

const lines = md.split("\n");
const blocks = []; // {kind:'long'|'reel', n, title, platform, lines:[]}
let cur = null, mode = null;
for (const ln of lines) {
  if (/^##\s+LONG VIDEO/i.test(ln)) { mode = "long"; cur = null; continue; }
  const rm = ln.match(/^##\s+REEL\s+(\d+)\s*:\s*(.*)$/i);
  if (rm) { mode = "reel"; cur = { kind: "reel", n: +rm[1], title: rm[2].trim(), lines: [] }; blocks.push(cur); continue; }
  const sm = ln.match(/^###\s+(\d+)\.\s*(.*)$/);
  if (sm && mode === "long") {
    const title = sm[2].trim();
    const plat = /\(facebook\)/i.test(title) ? "facebook" : /\(youtube\)/i.test(title) ? "youtube" : "all";
    cur = { kind: "long", n: +sm[1], title, platform: plat, lines: [] };
    blocks.push(cur); continue;
  }
  if (/^---/.test(ln)) continue;
  if (!cur || !ln.trim() || ln.startsWith("#")) continue;
  const p = parseLine(ln);
  if (p.text === "") { if (p.tag === "pause") cur.lines.push({ pause: true }); continue; }
  cur.lines.push(p);
}

// ---------- Align one composition ----------
function align(id, scriptLines, cues) {
  const stream = scriptLines.map((l) => norm(l.text));
  const offs = []; let o = 0;
  for (const s of stream) { offs.push(o); o += s.length; }
  const full = stream.join("");
  let ptr = 0;
  const outCues = [];
  const lineTimes = scriptLines.map(() => ({ start: Infinity, end: -Infinity }));
  const lineOf = (pos) => { let i = 0; while (i + 1 < offs.length && offs[i + 1] <= pos) i++; return i; };
  for (const c of cues) {
    const n = norm(c.text);
    let at = full.startsWith(n, ptr) ? ptr : full.indexOf(n, ptr);
    if (at < 0 || at - ptr > 40) {
      console.warn(`[${id}] cue not found exactly: "${c.text}"`);
      at = ptr;
    }
    const li = lineOf(at);
    ptr = at + n.length;
    lineTimes[li].start = Math.min(lineTimes[li].start, c.start);
    lineTimes[li].end = Math.max(lineTimes[li].end, c.end);
    outCues.push({ start: c.start, end: c.end, text: c.text, line: li });
  }
  if (ptr < full.length - 3) console.warn(`[${id}] ${full.length - ptr} script chars left unmatched`);
  return { lineTimes, outCues };
}

function write(id, data) {
  fs.writeFileSync(path.join(OUT, `${id}.json`), JSON.stringify(data, null, 1));
  const lp = path.join(OUT, `${id}.lipsync.json`);
  if (!fs.existsSync(lp)) fs.writeFileSync(lp, JSON.stringify({ metadata: { placeholder: true }, mouthCues: [] }));
  console.log(`✔ ${id}: ${data.lines.length} lines, ${data.cues.length} cues, ${data.durationSec.toFixed(3)}s`);
}

// ---------- LONG ----------
{
  const srt = parseSrt(path.join(ROOT, "public/srt/long.srt"));
  const isYT = srt.some((c) => /subscribe/i.test(c.text));
  const platform = process.env.PLATFORM || (isYT ? "youtube" : "facebook");
  const secs = blocks.filter((b) => b.kind === "long" && (b.platform === "all" || b.platform === platform));
  const flat = [];
  for (const s of secs) {
    let idx = 0;
    for (const l of s.lines) { if (l.pause) continue; flat.push({ ...l, sec: s.n, idx: idx++ }); }
  }
  const { lineTimes, outCues } = align("long", flat, srt);
  const wd = wavDuration(path.join(ROOT, "public/audio/long.wav"));
  const durationSec = wd ?? srt[srt.length - 1].end + 0.4; // real audio length
  const outLines = flat.map((l, i) => ({
    id: i, sec: l.sec, idx: l.idx, speaker: l.speaker, tag: l.tag, text: l.text,
    start: lineTimes[i].start, end: lineTimes[i].end,
  }));
  const sections = secs.map((s) => {
    const ls = outLines.filter((l) => l.sec === s.n);
    return { n: s.n, title: s.title, start: ls[0].start, end: ls[ls.length - 1].end };
  });
  write("long", { id: "long", platform, durationSec, audioSec: wd, sections, lines: outLines, cues: outCues });
}

// ---------- REELS ----------
for (const b of blocks.filter((x) => x.kind === "reel")) {
  const id = `reel${b.n}`;
  const srt = parseSrt(path.join(ROOT, `public/srt/${id}.srt`));
  const flat = b.lines.filter((l) => !l.pause).map((l, i) => ({ ...l, sec: 0, idx: i }));
  const { lineTimes, outCues } = align(id, flat, srt);
  const wd = wavDuration(path.join(ROOT, `public/audio/${id}.wav`));
  const durationSec = wd ?? srt[srt.length - 1].end + 0.4; // real audio length
  const outLines = flat.map((l, i) => ({
    id: i, sec: 0, idx: i, speaker: l.speaker, tag: l.tag, text: l.text,
    start: lineTimes[i].start, end: lineTimes[i].end,
  }));
  write(id, { id, title: b.title, durationSec, audioSec: wd, sections: [], lines: outLines, cues: outCues });
}