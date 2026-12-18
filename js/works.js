// =============================================================
// 作品データ
// 作品を追加するときは、このファイルに項目を1つ足すだけでOKです。
//
//   title       : 作品名
//   description : 短い説明
//   url         : 作品のURL（ゲームを games/ フォルダに置いた場合は "games/フォルダ名/"）
//   image       : サムネイル画像のパス（例 "images/works/myapp.png"）。省略すると自動で色付きの仮画像
//   tags        : 使った技術など
//   repo        : ソースコードのURL（省略可）
// =============================================================

const SERVICES = [
  {
    title: "サンプルWebサービス A",
    description: "どんな課題を解決するサービスか、1〜2行で説明します。",
    url: "https://example.com",
    image: "",
    tags: ["React", "Firebase"],
    repo: "https://github.com/sakuei-ga",
  },
  {
    title: "サンプルWebサービス B",
    description: "ここに説明文。何ができるのか、誰向けなのかを書くと伝わりやすいです。",
    url: "https://example.com",
    image: "",
    tags: ["Next.js", "Vercel"],
  },
];

const GAMES = [
  {
    title: "サンプルゲーム",
    description: "games/sample/ に置いてあるサンプルです。クリックで遊べます。",
    url: "games/sample/",
    image: "",
    tags: ["HTML5 Canvas", "JavaScript"],
  },
  {
    title: "ゲームタイトル 2",
    description: "ゲームの遊び方やジャンルを一言で。",
    url: "#",
    image: "",
    tags: ["JavaScript"],
  },
];
