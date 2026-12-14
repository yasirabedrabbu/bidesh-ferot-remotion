// Prints the GitHub Actions matrix for the long video: frame ranges of CHUNK frames each.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tl = JSON.parse(fs.readFileSync(path.join(root, 'src/generated/long.json'), 'utf8'));
const FPS = 60;
const total = Math.ceil(tl.durationSec * FPS);
const chunk = Number(process.env.CHUNK_FRAMES || 1500);
const include = [];
for (let s = 0, i = 0; s < total; s += chunk, i++) {
  include.push({idx: String(i).padStart(3, '0'), start: s, end: Math.min(total - 1, s + chunk - 1)});
}
const out = JSON.stringify({include});
console.error(`long video: ${total} frames → ${include.length} chunks`);
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `matrix=${out}\nframes=${total}\n`);
else console.log(out);