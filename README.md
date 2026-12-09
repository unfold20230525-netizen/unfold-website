# 合同会社UNFOLD 公式サイト

静的サイト（HTML / CSS / JavaScript、フレームワークなし）。GitHub Pages で公開しています。

## ファイル構成
```
index.html      … トップページ
ai-school.html  … AIスクールの詳細ページ
app.html        … アプリ開発の詳細ページ
system.html     … システム開発の詳細ページ
minalog.html    … 勤怠管理システム「みなログ」の詳細ページ
sitemap.html    … CONTENTS（サイト目次）ページ
css/style.css   … 色・フォントは :root のCSS変数で管理
js/main.js      … メニュー、フェードイン、YouTube埋め込みなど
images/         … ceo.jpg / ogp.png / icons/*.svg
```

## 差し替えが必要な箇所
`index.html` 内に `【差し替え】` のコメントがあります。

```sh
grep -n "差し替え" *.html
```

- （設定済み）LINE友達追加URL：`https://line.me/R/ti/p/@484dcbvp`（全6か所）
- （設定済み）事業内容「詳しく」のリンク先：AIスクール→ai-school.html／アプリ開発→app.html／システム開発→system.html／みなログ→minalog.html／HP・LP制作・動画制作→ポートフォリオサイト
- 詳細ページ（ai-school.html / app.html / system.html）の文章：お悩み・内容・特長・流れ・よくある質問。直す場合は各ファイルの `【差し替え】` コメント付近を編集
- 導入実績・お客様の声（`#works` の仮カード）※後日差し替え予定
- （設定済み）動画URL：AIスクール→`https://youtube.com/shorts/sz2CHQkMHRo`／みなログ→`https://youtube.com/shorts/EWJtoFNgAb4`（変更する場合は `data-video-url` を書き換え）
- キャッチコピー・サブコピー・事業説明文・代表者名・ロゴ画像
