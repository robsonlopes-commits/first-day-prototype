// Usage: node tools/generate-video.mjs --prompt "..." --out /path/clip.mp4 [--image first-frame.jpg] [--seconds 3..15] [--aspect 16:9|9:16] [--dry-run]
// 2026-11-25: Veo 3.1 Lite was RETIRED from the Gemini API (the model is "not found"), so videos now use Gemini Omni 1.2 Flash through the Interactions API
// (POST /v1beta/interactions, response_format video), at the LOWEST resolution (360p, about $0.023 per second of output; 720p is about $0.07). The owner approved "whatever is needed" for the
// two Sesame landing videos. Owner rule kept: cheapest setting and NO audio: Omni always renders an audio track and there is no switch, so it is dropped when the clips are assembled
// (tools/stitch-video.swift only copies the video track). The key comes from GEMINI_API_KEY (environment or .env.local) and is never printed.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const MODEL = 'gemini-omni-1.2-flash';
const RES = '360p';
const USD_PER_SECOND = 0.023;
const args = process.argv.slice(2);
const get = (k) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : undefined; };
const prompt = get('prompt'), out = get('out'), image = get('image');
const seconds = Number(get('seconds') || 4), aspect = get('aspect') || '16:9', dry = args.includes('--dry-run');
if (!prompt || !out) { console.error('Need --prompt and --out'); process.exit(1); }
if (!(seconds >= 3 && seconds <= 15)) { console.error('--seconds must be 3 to 15'); process.exit(1); }
console.log(`model=${MODEL} ${RES} ${aspect} ${seconds}s image=${image ? path.basename(image) : 'none'} -> ${out}`);
console.log(`estimated cost: about $${(seconds * USD_PER_SECOND).toFixed(2)} (plus a little for the input image)`);
if (dry) { console.log('dry run: nothing sent'); process.exit(0); }

function loadKey() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  const f = path.join(ROOT, '.env.local');
  if (fs.existsSync(f)) { const m = fs.readFileSync(f, 'utf8').match(/^GEMINI_API_KEY\s*=\s*(.+)$/m); if (m) return m[1].trim().replace(/^["']|["']$/g, ''); }
  return '';
}
const key = loadKey();
if (!key) { console.error('No GEMINI_API_KEY found (see .env.example).'); process.exit(1); }
const input = [];
if (image) input.push({ type: 'image', data: fs.readFileSync(image).toString('base64'), mime_type: /png$/i.test(image) ? 'image/png' : 'image/jpeg' });
input.push({ type: 'text', text: prompt });
const body = { model: MODEL, input, response_format: { type: 'video', duration: `${seconds}s`, resolution: RES, aspect_ratio: aspect } };
const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', { method: 'POST', headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
const t = await res.text();
if (!res.ok) { console.error(`API error ${res.status}: ${t.slice(0, 600)}`); process.exit(1); }
const j = JSON.parse(t);
const find = (o) => { if (!o || typeof o !== 'object') return null; if (o.type === 'video' && (o.data || o.uri)) return o; for (const v of Object.values(o)) { const r = find(v); if (r) return r; } return null; };
const v = find(j.steps || j);
if (!v) { console.error('no video in the response:', t.slice(0, 600)); process.exit(1); }
fs.mkdirSync(path.dirname(out), { recursive: true });
if (v.data) fs.writeFileSync(out, Buffer.from(v.data, 'base64'));
else {
  const r = await fetch(v.uri, { headers: { 'x-goog-api-key': key }, redirect: 'follow' });
  if (!r.ok) { console.error('download failed', r.status); process.exit(1); }
  fs.writeFileSync(out, Buffer.from(await r.arrayBuffer()));
}
console.log(`saved ${out}`);
