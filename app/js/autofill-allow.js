// Android 版：自動入力で、この端末に覚えた許可（設定画面で一覧にして取り消すため）
// - autofillDomains  { アイテムID: [許可したドメイン] }   … 「このドメインも正しいので許可する」で足したもの
// - autofillAppLinks { "パッケージ名#署名": [アイテムID] } … アプリで選んだアイテムを覚えたもの
// 書き込むのは自動入力の画面（android/app/src/main/assets/js/autofill-page.js）

const listOf = (v) => (Array.isArray(v) ? v : []);

/** 一覧の行：{ kind: 'domain', itemId, domain } / { kind: 'app', key, pkg, itemId } */
export function allowanceRows(domains, appLinks) {
  const rows = [];
  for (const [itemId, list] of Object.entries(domains || {})) {
    for (const domain of listOf(list)) rows.push({ kind: 'domain', itemId, domain });
  }
  for (const [key, ids] of Object.entries(appLinks || {})) {
    for (const itemId of listOf(ids)) rows.push({ kind: 'app', key, pkg: key.split('#')[0], itemId });
  }
  return rows;
}

/** 許可したドメインを1件取り消す。元の設定は変えずに、新しい設定を返す（空になったアイテムの欄は消す） */
export function revokeDomain(domains, itemId, domain) {
  const out = { ...(domains || {}) };
  const rest = listOf(out[itemId]).filter((d) => d !== domain);
  if (rest.length) out[itemId] = rest; else delete out[itemId];
  return out;
}

/** アプリに覚えたアイテムを1件取り消す。元の設定は変えずに、新しい設定を返す（空になったアプリの欄は消す） */
export function revokeApp(appLinks, key, itemId) {
  const out = { ...(appLinks || {}) };
  const rest = listOf(out[key]).filter((id) => id !== itemId);
  if (rest.length) out[key] = rest; else delete out[key];
  return out;
}
