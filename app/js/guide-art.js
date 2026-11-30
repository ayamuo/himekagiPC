// 安全ガイドの絵（画像ファイルは使わず、線の絵で描く。1枚 数KB）
// 色はボタンの絵と同じ --ic-*（app.css）を使い、明るい表示・暗い表示に合わせて変わる。文字は currentColor
// 文字の幅は textLength で決めて、端末のフォントが違っても色の帯とずれないようにする

// 薄い色で塗った形の中の文字は、明るい表示・暗い表示のどちらでも濃い色にする（塗りの色は暗い表示でも明るいまま）
const INK = '#1a2433';
const G = 'fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';

export const GUIDE_ART = {
  // 基本の習慣：届いたリンクからではなく、登録した公式サイトから開く
  habits: `<svg class="guide-art" role="img" aria-label="メールのリンクからは開かず、Himekagi に登録した公式サイトから開く" viewBox="0 0 320 120">
<g ${G}>
<rect x="18" y="20" width="88" height="62" rx="6" fill="var(--ic-blue-soft)" stroke="var(--ic-blue)"/><path d="m22 25 40 30 40-30" stroke="var(--ic-blue)"/>
<circle cx="102" cy="80" r="15" fill="var(--ic-red-soft)" stroke="var(--ic-red)"/><path d="m95 73 14 14m0-14-14 14" stroke="var(--ic-red)"/>
<path d="M132 52h48m-10-10 10 10-10 10" stroke="var(--ic-slate)"/>
<rect x="194" y="32" width="112" height="40" rx="20" fill="var(--ic-teal-soft)" stroke="var(--ic-teal)"/>
<g stroke="var(--ic-teal)" stroke-width="2"><circle cx="216" cy="52" r="9"/><ellipse cx="216" cy="52" rx="4" ry="9"/><path d="M207 52h18"/></g>
<circle cx="302" cy="76" r="13" fill="var(--ic-teal)" stroke="none"/><path d="m295 76 5 5 9-9" stroke="#fff"/>
</g>
<g fill="currentColor" font-size="12" text-anchor="middle"><text x="232" y="57" fill="${INK}" font-weight="700" text-anchor="start">公式サイト</text>
<text x="62" y="112">届いたリンク</text><text x="250" y="112">登録した公式サイト</text></g>
</svg>`,

  // よくある手口：本物そっくりのメール・SMS で、パスワードを釣り上げる
  tricks: `<svg class="guide-art" role="img" aria-label="本物そっくりのメールや SMS で、パスワードをだまし取る" viewBox="0 0 320 120">
<g ${G}>
<rect x="22" y="38" width="80" height="54" rx="6" fill="var(--ic-blue-soft)" stroke="var(--ic-blue)"/><path d="m26 43 36 26 36-26" stroke="var(--ic-blue)"/>
<rect x="232" y="18" width="52" height="80" rx="8" fill="var(--ic-slate-soft)" stroke="var(--ic-slate)"/><path d="M242 34h32a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-22l-8 6v-6h-2a4 4 0 0 1-4-4V38a4 4 0 0 1 4-4Z" fill="var(--ic-blue-soft)" stroke="var(--ic-blue)" stroke-width="2"/>
<g transform="rotate(-8 160 66)"><rect x="124" y="52" width="72" height="30" rx="6" fill="var(--ic-amber-soft)" stroke="var(--ic-amber)"/>
<text x="160" y="72" fill="var(--ic-amber-deep)" font-size="14" letter-spacing="2" text-anchor="middle" stroke="none">●●●●</text></g>
<path d="M160 0v40" stroke="var(--ic-slate)" stroke-width="1.5"/><path d="M160 40v16a7 7 0 0 1-14 0v-3" stroke="var(--ic-slate)"/>
</g>
<rect x="64" y="26" width="40" height="18" rx="9" fill="var(--ic-red)"/>
<g fill="currentColor" font-size="12" text-anchor="middle"><text x="84" y="39" fill="#fff" font-size="11">至急</text>
<text x="62" y="112">偽のメール</text><text x="160" y="112">パスワード</text><text x="258" y="112">偽の SMS</text></g>
</svg>`,

  // 偽サイトの見分け方：アドレスは右端から読む。右端が会社のドメインなら本物
  domain: `<svg class="guide-art guide-art-wide" role="img" aria-label="アドレスは右端から読む。login.yahoo.co.jp は本物、yahoo.co.jp.secure-login.com は偽物" viewBox="0 0 364 124">
<g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<rect x="8" y="10" width="298" height="36" rx="18" fill="var(--ic-paper)" stroke="var(--ic-slate)"/><rect x="8" y="58" width="298" height="36" rx="18" fill="var(--ic-paper)" stroke="var(--ic-slate)"/>
<rect x="136" y="16" width="81" height="24" rx="4" fill="var(--ic-teal-soft)" stroke="var(--ic-teal)"/><rect x="178" y="64" width="116" height="24" rx="4" fill="var(--ic-red-soft)" stroke="var(--ic-red)"/>
<g stroke="#5b6b80" stroke-width="1.6"><rect x="19" y="27" width="11" height="8" rx="2"/><path d="M21.5 27v-3a3 3 0 0 1 6 0v3"/><rect x="19" y="75" width="11" height="8" rx="2"/><path d="M21.5 75v-3a3 3 0 0 1 6 0v3"/></g>
<path d="M292 108H190m8-6-8 6 8 6" stroke="var(--ic-slate)"/>
</g>
<rect x="314" y="13" width="44" height="30" rx="15" fill="var(--ic-teal)"/><rect x="314" y="61" width="44" height="30" rx="15" fill="var(--ic-red)"/>
<g font-family="var(--mono, monospace)" font-size="12">
<text x="40" y="32" textLength="98" fill="#5b6b80" lengthAdjust="spacingAndGlyphs">https://login.</text><text x="138" y="32" textLength="77" fill="${INK}" font-weight="700" lengthAdjust="spacingAndGlyphs">yahoo.co.jp</text><text x="216" y="32" textLength="7" fill="#5b6b80" lengthAdjust="spacingAndGlyphs">/</text>
<text x="40" y="80" textLength="140" fill="#5b6b80" lengthAdjust="spacingAndGlyphs">https://yahoo.co.jp.</text><text x="180" y="80" textLength="112" fill="${INK}" font-weight="700" lengthAdjust="spacingAndGlyphs">secure-login.com</text><text x="294" y="80" textLength="7" fill="#5b6b80" lengthAdjust="spacingAndGlyphs">/</text>
</g>
<g font-size="12" text-anchor="middle"><text x="336" y="32" fill="#fff" font-weight="700">本物</text><text x="336" y="80" fill="#fff" font-weight="700">偽物</text>
<text x="140" y="112" fill="currentColor">右端から読む</text></g>
</svg>`,

  // もし入力してしまったら：変える → 連絡する → 相談する
  oops: `<svg class="guide-art" role="img" aria-label="1 パスワードを変える、2 カード会社・銀行へ連絡、3 #9110・188 に相談" viewBox="0 0 330 112">
<g ${G}>
<path d="M88 40h24m-6-6 6 6-6 6M193 40h24m-6-6 6 6-6 6" stroke="var(--ic-slate)"/>
<circle cx="55" cy="40" r="27" fill="var(--ic-amber-soft)" stroke="var(--ic-amber)"/><circle cx="47" cy="40" r="8" stroke="var(--ic-amber)"/><path d="M55 40h16m-5 0v6m-5-6v4" stroke="var(--ic-amber)"/>
<circle cx="160" cy="40" r="27" fill="var(--ic-blue-soft)" stroke="var(--ic-blue)"/><rect x="146" y="30" width="28" height="20" rx="3" stroke="var(--ic-blue)"/><path d="M146 36h28m-22 8h6" stroke="var(--ic-blue)"/>
<circle cx="265" cy="40" r="27" fill="var(--ic-violet-soft)" stroke="var(--ic-violet)"/><path d="M252 30h26a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-16l-7 6v-6h-3a3 3 0 0 1-3-3V33a3 3 0 0 1 3-3Z" stroke="var(--ic-violet)"/>
</g>
<g fill="var(--ic-slate)"><circle cx="34" cy="18" r="9"/><circle cx="139" cy="18" r="9"/><circle cx="244" cy="18" r="9"/></g>
<g font-size="11" text-anchor="middle"><g fill="#fff" font-weight="700"><text x="34" y="22">1</text><text x="139" y="22">2</text><text x="244" y="22">3</text></g>
<g fill="currentColor"><text x="55" y="88">パスワードを</text><text x="55" y="103">変える</text><text x="160" y="88">カード会社・</text><text x="160" y="103">銀行へ連絡</text><text x="265" y="88">#9110・188</text><text x="265" y="103">に相談</text></g></g>
</svg>`,

  // Himekagi の機能で守る：公式サイトを開く・ドメインを照合・強いパスワード
  features: `<svg class="guide-art" role="img" aria-label="Himekagi は、公式サイトを開く・ドメインを照合する・強いパスワードを作る、で守る" viewBox="0 0 320 120">
<g ${G}>
<path d="M88 50h22m110 0h22" stroke="var(--ic-slate)" stroke-dasharray="2 6"/>
<circle cx="58" cy="50" r="26" fill="var(--ic-blue-soft)" stroke="var(--ic-blue)"/><g stroke="var(--ic-blue)" stroke-width="2"><circle cx="58" cy="50" r="13"/><ellipse cx="58" cy="50" rx="6" ry="13"/><path d="M45 50h26"/></g>
<path d="M160 12 126 26v22c0 17 17 30 34 38 17-8 34-21 34-38V26Z" fill="var(--ic-teal-soft)" stroke="var(--ic-teal)"/><path d="m146 50 10 10 19-19" stroke="var(--ic-teal)" stroke-width="3.5"/>
<rect x="236" y="34" width="56" height="32" rx="6" fill="var(--ic-amber-soft)" stroke="var(--ic-amber)"/>
</g>
<g font-size="12" text-anchor="middle"><text x="264" y="55" fill="var(--ic-amber-deep)" font-size="11" letter-spacing="1">●●●●</text>
<g fill="currentColor"><text x="58" y="104">公式サイトを開く</text><text x="160" y="110">ドメインを照合</text><text x="264" y="104">強いパスワード</text></g></g>
</svg>`,
};

/** 安全ガイドの絵を返す（中身はこのファイルの決まった文字だけで、利用者のデータは入らない） */
export function guideArt(name) {
  const svg = GUIDE_ART[name];
  if (!svg) throw new Error(`安全ガイドの絵がありません: ${name}`);
  const t = document.createElement('template');
  t.innerHTML = svg;
  return t.content.firstChild;
}

// ---- 項目ごとの小さな絵（32×32）。描く部分だけを持ち、外側の <svg> は guidePic で付ける（軽くするため） ----
// 線の色 c(名前)・薄い塗り s(名前) は、ボタンの絵と同じ --ic-*
const c = (n) => `stroke="var(--ic-${n})"`;
const s = (n) => `fill="var(--ic-${n}-soft)"`;
const q = (x, y, col) => `<path d="M${x} ${y}a2.5 2.5 0 1 1 3.5 2.3c-.9.4-1.5 1-1.5 2M${x + 2} ${y + 8}h.01" ${c(col)} stroke-width="2.4"/>`; // ？の形

export const GUIDE_PICS = {
  // 基本の習慣
  'link-x': `<rect x="3" y="7" width="22" height="16" rx="2" ${s('blue')} ${c('blue')}/><path d="m4 9 10 7 10-7" ${c('blue')}/><circle cx="24" cy="23" r="6" ${s('red')} ${c('red')}/><path d="m21.5 20.5 5 5m0-5-5 5" ${c('red')}/>`,
  stop: `<path d="M11 3h10l8 8v10l-8 8H11l-8-8V11Z" ${s('red')} ${c('red')}/><path d="M16 9v9m0 5h.01" ${c('red')} stroke-width="3"/>`,
  keys: `<circle cx="8" cy="7" r="3.5" ${c('blue')}/><path d="M11.5 7H27m-4 0v3" ${c('blue')}/><circle cx="8" cy="16" r="3.5" ${c('teal')}/><path d="M11.5 16H27m-4 0v3" ${c('teal')}/><circle cx="8" cy="25" r="3.5" ${c('amber')}/><path d="M11.5 25H27m-4 0v3" ${c('amber')}/>`,
  change: `<path d="M26 13A10.5 10.5 0 0 0 7 9M7 3v6h6M6 19a10.5 10.5 0 0 0 19 4m0 6v-6h-6" ${c('teal')}/><circle cx="14" cy="16" r="2.5" ${c('amber')}/><path d="M16.5 16H21" ${c('amber')}/>`,
  '2fa': `<rect x="9" y="3" width="14" height="26" rx="3" ${s('slate')} ${c('slate')}/><rect x="11.5" y="9" width="9" height="7" rx="1.5" ${s('teal')} ${c('teal')} stroke-width="1.6"/><path d="M14 12.5h.01M16 12.5h.01M18 12.5h.01" ${c('teal')} stroke-width="2.4"/><path d="m13 22 2 2 4-4" ${c('teal')}/>`,
  hurry: `<circle cx="15" cy="18" r="11" ${s('amber')} ${c('amber')}/><path d="M15 12v6l4 2" ${c('amber')}/><circle cx="25" cy="7" r="5.5" fill="var(--ic-red)"/><path d="M25 4.5v3m0 2.5h.01" stroke="#fff"/>`,
  'wifi-x': `<path d="M3 12a18 18 0 0 1 26 0M8 17.5a11 11 0 0 1 14 -1.5M12.5 22.5a5 5 0 0 1 4-1.5M13 27h.01" ${c('blue')} stroke-width="2.4"/><circle cx="24" cy="23" r="6" ${s('red')} ${c('red')}/><path d="m21.5 20.5 5 5m0-5-5 5" ${c('red')}/>`,
  'plus-call': `<path d="M8 6h4l2 6-3 2a14 14 0 0 0 7 7l2-3 6 2v4a3 3 0 0 1-3 3A20 20 0 0 1 5 9a3 3 0 0 1 3-3Z" ${s('violet')} ${c('violet')}/><path d="M24 2.5v10m-5-5h10" ${c('red')} stroke-width="2.8"/>`,
  // よくある手口
  phish: `<path d="M12 2v13a5 5 0 0 1-10 0v-2" ${c('slate')}/><rect x="12" y="17" width="17" height="12" rx="2" ${s('blue')} ${c('blue')}/><path d="m13 18.5 7.5 5.5 7.5-5.5" ${c('blue')}/>`,
  lookalike: `<rect x="2" y="6" width="13" height="19" rx="2" ${s('teal')} ${c('teal')}/><path d="M2 10.5h13" ${c('teal')}/><rect x="17" y="6" width="13" height="19" rx="2" ${s('red')} ${c('red')}/><path d="M17 10.5h13" ${c('red')}/>${q(21.5, 13, 'red')}`,
  'otp-steal': `<rect x="2" y="9" width="18" height="13" rx="2" ${s('amber')} ${c('amber')}/><path d="M7 15.5h.01M11 15.5h.01M15 15.5h.01" stroke="var(--ic-amber-deep)" stroke-width="3"/><path d="M22 15.5h7m-3-3.5 3 3.5-3 3.5" ${c('red')}/>`,
  bitb: `<rect x="2" y="4" width="28" height="24" rx="2" ${s('slate')} ${c('slate')}/><path d="M2 9h28" ${c('slate')}/><rect x="9" y="12" width="15" height="12" rx="1.5" ${s('red')} ${c('red')}/><path d="M9 15.5h15" ${c('red')}/>`,
  'app-q': `<rect x="9" y="3" width="14" height="26" rx="3" ${s('slate')} ${c('slate')}/>${q(13.5, 10, 'red')}`,
  ad: `<path d="M19 3h9v9l-7 7-9-9Z" ${s('amber')} ${c('amber')}/><circle cx="24" cy="7" r="1.3" ${c('amber')}/><circle cx="10" cy="20" r="6" ${s('blue')} ${c('blue')}/><path d="m14.5 24.5 5 5" ${c('blue')}/>`,
  'fake-alert': `<rect x="2" y="4" width="28" height="19" rx="2" ${s('slate')} ${c('slate')}/><path d="M12 28h8m-4-5v5" ${c('slate')}/><path d="m16 7.5 6 11H10Z" ${s('red')} ${c('red')} stroke-width="1.8"/><path d="M16 11.5v3" ${c('red')} stroke-width="1.8"/>`,
  qr: `<rect x="4" y="4" width="9" height="9" rx="1" ${s('slate')} ${c('slate')}/><rect x="19" y="4" width="9" height="9" rx="1" ${s('slate')} ${c('slate')}/><rect x="4" y="19" width="9" height="9" rx="1" ${s('slate')} ${c('slate')}/><path d="M19 19h3v3h-3Zm6 6h3v3h-3Zm-6 3h.01M28 19h.01" ${c('slate')}/>`,
  reuse: `<circle cx="7" cy="16" r="4" ${s('amber')} ${c('amber')}/><path d="M11 16h5" ${c('amber')}/><path d="m16 16 4-9m-4 9h4m-4 0 4 9" ${c('slate')} stroke-width="1.5"/><g ${s('red')} ${c('red')} stroke-width="1.6"><rect x="21" y="4" width="8" height="6" rx="1"/><rect x="21" y="13" width="8" height="6" rx="1"/><rect x="21" y="22" width="8" height="6" rx="1"/></g>`,
  ask: `<path d="M8 4h4l2 6-3 2a14 14 0 0 0 7 7l2-3 6 2v4a3 3 0 0 1-3 3A20 20 0 0 1 5 7a3 3 0 0 1 3-3Z" ${s('violet')} ${c('violet')}/>${q(20.5, 2, 'red')}`,
  // 偽サイトの見分け方
  url: `<rect x="2" y="10" width="28" height="12" rx="6" ${s('slate')} ${c('slate')}/><rect x="13" y="13" width="12" height="6" rx="1.5" ${s('teal')} ${c('teal')} stroke-width="1.6"/>`,
  ng: `<circle cx="16" cy="16" r="12" ${s('red')} ${c('red')}/><path d="m11 11 10 10m0-10-10 10" ${c('red')} stroke-width="2.5"/>`,
  'lock-q': `<rect x="4" y="14" width="16" height="13" rx="2" ${s('amber')} ${c('amber')}/><path d="M8 14v-4a4 4 0 0 1 8 0v4" ${c('amber')}/>${q(22.5, 7, 'red')}`,
  bold: `<rect x="2" y="10" width="28" height="12" rx="6" ${s('slate')} ${c('slate')}/><path d="M7 16h3" ${c('slate')}/><path d="M14 16h11" ${c('teal')} stroke-width="4.5"/>`,
  // もし入力してしまったら
  card: `<rect x="2" y="6" width="20" height="14" rx="2" ${s('blue')} ${c('blue')}/><path d="M2 10.5h20" ${c('blue')}/><path d="M20.5 18.5h2l1 3-1.5 1a7 7 0 0 0 3.5 3.5l1-1.5 3 1v2a1.5 1.5 0 0 1-1.5 1.5A10 10 0 0 1 19 20a1.5 1.5 0 0 1 1.5-1.5Z" ${s('violet')} ${c('violet')} stroke-width="1.6"/>`,
  bank: `<path d="M3 12 16 4l13 8Z" ${s('blue')} ${c('blue')}/><path d="M7 15v8m6-8v8m6-8v8m6-8v8M3 27h26" ${c('blue')}/>`,
  statement: `<rect x="4" y="3" width="17" height="24" rx="2" ${s('slate')} ${c('slate')}/><path d="M8 9h9m-9 5h9m-9 5h5" ${c('slate')}/><circle cx="22" cy="21" r="5" ${s('blue')} ${c('blue')}/><path d="m25.5 24.5 4 4" ${c('blue')}/>`,
  police: `<path d="M16 3 5 7v8c0 6 5 11 11 14 6-3 11-8 11-14V7Z" ${s('blue')} ${c('blue')}/><path d="m16 10 1.8 3.7 4 .5-3 2.8.8 4-3.6-2-3.6 2 .8-4-3-2.8 4-.5Z" fill="var(--ic-blue)"/>`,
  consult: `<path d="M4 5h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" ${s('violet')} ${c('violet')}/><path d="M24 11h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-1v4l-4-4h-6a2 2 0 0 1-2-2v-1" ${c('violet')}/>`,
  report: `<path d="M7 29V4" ${c('slate')}/><path d="M7 5h17l-3.5 5 3.5 5H7" ${s('red')} ${c('red')}/>`,
};

/** 項目の小さな絵。'ic:名前' は、画面のボタンの絵（icons.js の icon）をそのまま使う */
export function guidePic(name, iconFn) {
  let el;
  if (name.startsWith('ic:')) el = iconFn(name.slice(3));
  else {
    const inner = GUIDE_PICS[name];
    if (inner === undefined) throw new Error(`安全ガイドの小さな絵がありません: ${name}`);
    const t = document.createElement('template');
    t.innerHTML = `<svg aria-hidden="true" focusable="false" viewBox="0 0 32 32" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
    el = t.content.firstChild;
  }
  el.classList.add('guide-pic');
  return el;
}
