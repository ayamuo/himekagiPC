# アイコンとロゴの原本

- `himekagi-icon.svg`：通常のアイコン。盾の「禾」と、交差した2本の鍵と錠前（「必」の形）で「秘」
- `himekagi-icon-small.svg`：32px 以下用。小さいと絵がつぶれるので、鍵2本だけ
- `himekagi-icon-mark.svg`：背景なし（Android の前景・maskable 用）
- `himekagi-icon-mono.svg`：単色（Android のテーマアイコン用）
- `himekagi-logo.svg`：ロゴ。書体は使わず線で描いている。最後の i は鍵の形

Windows で `node tools/make-icons.mjs` を実行すると、Microsoft Edge で各サイズを描いて書き出します。

- PC用ICO：16 / 24 / 32（鍵2本）、48 / 64 / 128 / 256px（通常）。角を丸めます。
- 画面用（app/icons）：32 / 180 / 192 / 512px、maskable（直径80%の円に収まる大きさ）、logo.webp
- Android版が android フォルダにあれば、そのアイコンも作ります（絵は半径33dpの円に収まる大きさ）。

各出力は必ず原本の SVG から直接描き、縮小済みファイルの再拡大を避けています。

ビルド：`tools/build-desktop.cmd`。
