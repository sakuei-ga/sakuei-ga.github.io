# sakuei.github.io

ポートフォリオサイト。GitHub Pages で `https://sakuei.github.io/` として公開されます（ビルド不要の静的サイト）。

## 構成

```
index.html          ページ本体（自己紹介はここを直接編集）
css/style.css       デザイン（色は先頭の :root で変更）
js/works.js         作品データ ← Webサービス・ゲームの追加はここ
js/main.js          作品カードの描画処理（通常は編集不要）
images/             アイコンやサムネイル画像
games/<名前>/       HTMLゲームの置き場所（games/sample が例）
```

## よくある編集

- **自己紹介を書く**: `index.html` の `#about` セクション
- **作品を追加**: `js/works.js` の `SERVICES` / `GAMES` に項目を追加
- **サムネイル**: `images/works/` に画像（16:9 推奨）を置き、`image` にパスを書く。省略すると色付きの仮画像
- **ゲームを公開**: `games/mygame/index.html` に置き、`url: "games/mygame/"` と書く

## ローカルで確認

`index.html` をブラウザで直接開くだけで確認できます。
