// アイコンとロゴを、原本の SVG（tools/assets）から書き出す：node tools/make-icons.mjs
// 絵は Windows に入っている Microsoft Edge で描く（画面は出さない。ネットワークには出ない）。縮小済みの画像は使い回さない
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const assets = path.join(root, 'tools/assets');
const svg = (name) => `data:image/svg+xml;base64,${fs.readFileSync(path.join(assets, `${name}.svg`)).toString('base64')}`;
const src = { icon: svg('himekagi-icon'), small: svg('himekagi-icon-small'), mark: svg('himekagi-icon-mark'), mono: svg('himekagi-icon-mono'), logo: svg('himekagi-logo') };

// 1件ずつ：out=書き出し先、w・h=大きさ、img=元の絵、scale=絵の倍率（中央）、mask=角を丸める（rounded）
const jobs = [];
const add = (out, size, img, o = {}) => jobs.push({ out, w: size, h: size, img, scale: 1, ...o });
const forSize = (n) => (n <= 32 ? 'small' : 'icon'); // 小さいと絵がつぶれるので、鍵2本だけの簡単な形にする

for (const n of [32, 180, 192, 512]) add(`app/icons/icon-${n}.png`, n, forSize(n));
add('app/icons/icon-maskable-512.png', 512, 'icon', { scale: 0.88, bg: true }); // 直径80%の円に収める
jobs.push({ out: 'app/icons/logo.webp', w: 960, h: 245, img: 'logo', scale: 1, type: 'image/webp', quality: 0.92 });
const ICO = [16, 24, 32, 48, 64, 128, 256];
for (const n of ICO) add(`ico:${n}`, n, forSize(n), { mask: 'rounded' });

// Android版（別のリポジトリ）が同じフォルダにあるときだけ、そのアイコンも作る
const res = 'android/app/src/main/res';
if (fs.existsSync(path.join(root, res))) {
  // Android 8 以降だけなので、重ね合わせのアイコン（mipmap-anydpi-v26）の前景と単色だけを作る
  for (const [d, fg] of [['mdpi', 108], ['hdpi', 162], ['xhdpi', 216], ['xxhdpi', 324], ['xxxhdpi', 432]]) {
    // 108dp の中の、半径33dp の円に収める（絵は中心から最大 456/1024。33 / (456/1024) / 108 = 0.686）
    add(`${res}/mipmap-${d}/ic_launcher_foreground.png`, fg, 'mark', { scale: 0.68 });
    add(`${res}/mipmap-${d}/ic_launcher_monochrome.png`, fg, 'mono', { scale: 0.68 });
  }
  add('android/store/icon-512.png', 512, 'icon');
}

const page = `<!doctype html><meta charset="utf-8"><body><script type="module">
const src = ${JSON.stringify(src)}, jobs = ${JSON.stringify(jobs)};
const load = (u) => new Promise((ok, ng) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ng(new Error('load')); i.src = u; });
const out = [];
try {
  for (const j of jobs) {
    const img = await load(src[j.img]);
    const c = document.createElement('canvas'); c.width = j.w; c.height = j.h;
    const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
    if (j.mask) { g.beginPath(); g.roundRect(0, 0, j.w, j.h, j.w * 0.22); g.clip(); }
    if (j.bg) { const l = g.createLinearGradient(0, 0, j.w, j.h); l.addColorStop(0, '#4a3799'); l.addColorStop(.5, '#1d4ed8'); l.addColorStop(1, '#0f9488'); g.fillStyle = l; g.fillRect(0, 0, j.w, j.h); }
    const i = j.bg ? await load(src.mark) : img;
    const w = j.w * j.scale, h = j.h * j.scale;
    g.drawImage(i, (j.w - w) / 2, (j.h - h) / 2, w, h);
    out.push(c.toDataURL(j.type || 'image/png', j.quality).split(',')[1]);
  }
  document.body.textContent = 'OK|' + out.join('|') + '|END';
} catch (e) { document.body.textContent = 'NG|' + e.message + '|END'; }
</script>`;

const edge = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
if (!edge) throw new Error('Microsoft Edge が見つかりません');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'himekagi-icons-'));
try {
  const html = path.join(tmp, 'icons.html');
  fs.writeFileSync(html, page);
  const r = spawnSync(edge, ['--headless', '--disable-gpu', `--user-data-dir=${path.join(tmp, 'profile')}`, '--virtual-time-budget=20000', '--dump-dom', `file:///${html.replace(/\\/g, '/')}`], { encoding: 'utf8', maxBuffer: 1 << 28, windowsHide: true, timeout: 90000 });
  const m = /OK\|([\s\S]*?)\|END/.exec(r.stdout || '');
  if (!m) throw new Error(`書き出せませんでした: ${(/NG\|(.*?)\|END/.exec(r.stdout || '') || [])[1] || r.error || (r.stderr || '').slice(0, 300)}`);
  const data = m[1].split('|').map((b) => Buffer.from(b, 'base64'));
  if (data.length !== jobs.length) throw new Error('枚数が合いません');
  const ico = [];
  jobs.forEach((j, k) => {
    if (j.out.startsWith('ico:')) { ico.push([j.w, data[k]]); return; }
    fs.writeFileSync(path.join(root, j.out), data[k]);
  });
  // ICO：PNG をそのまま入れる
  const head = Buffer.alloc(6 + 16 * ico.length);
  head.writeUInt16LE(1, 2); head.writeUInt16LE(ico.length, 4);
  let offset = head.length;
  ico.forEach(([n, png], k) => {
    const o = 6 + 16 * k;
    head[o] = n === 256 ? 0 : n; head[o + 1] = n === 256 ? 0 : n;
    head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(png.length, o + 8); head.writeUInt32LE(offset, o + 12);
    offset += png.length;
  });
  fs.writeFileSync(path.join(root, 'desktop/app.ico'), Buffer.concat([head, ...ico.map(([, p]) => p)]));
  console.log(`${jobs.length} 枚を書き出しました（ICO を含む）`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
