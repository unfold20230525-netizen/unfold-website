# 合同会社UNFOLD 公式サイト

静的サイト（HTML / CSS / JavaScript、フレームワークなし）。GitHub Pages で公開しています。

## ファイル構成
```
index.html
css/style.css   … 色・フォントは :root のCSS変数で管理
js/main.js      … メニュー、フェードイン、YouTube埋め込みなど
images/         … logo.png / ceo.jpg / ogp.png / icons/*.svg
```

## 差し替えが必要な箇所
`index.html` 内に `【差し替え】` のコメントがあります。

```sh
grep -n "差し替え" index.html
```

- （設定済み）LINE友達追加URL：`https://line.me/R/ti/p/@484dcbvp`（全6か所）
- 動画URL（`data-video-url` に YouTube のURLを入れると自動で埋め込み）
- キャッチコピー・サブコピー・事業説明文・代表者名・ロゴ画像
