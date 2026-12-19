# Chemist mini-game hub

## ファイル
- `index.html`：Chemistのホーム画面
- `style.css`：レイアウト・デザイン
- `shared-progress.js`：全ゲーム共通のランク・XP管理
- `home.js`：ホーム画面への表示

## ゲームの配置
このフォルダをGitHub Pagesの公開ルートに置き、次の構成にしてください。

```text
(公開ルート)/
├── index.html                 # このChemistホーム
├── style.css
├── shared-progress.js
├── home.js
├── formula-game/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── その他の既存ファイル
└── ionization-approximation/
    └── index.html             # これから作成するゲーム
```

式量計算カードは `./formula-game/index.html` にリンクしています。添付された式量計算の `index.html` は、ゲーム本体のCSS・JavaScriptも必要とするため、このZIPには単独で動くゲームとして同梱していません。既存ゲーム一式を `formula-game` フォルダに配置してください。

## 共通ランク・XPの接続
全ゲームで同じ `shared-progress.js` を読み込んでください。ゲーム側で獲得XPを確定した箇所から、次を呼び出します。

```js
// 例：今回のゲームで120 XPを獲得した場合
ChemistProgress.addXp(120);
```

現在のランク・ランク内XP・累計XPは `ChemistProgress.get()` で取得できます。ランクアップ時の繰り越しも共通処理で行います。

保存キーは `chemist_shared_player_v1` です。既存の式量計算ゲームは独自の保存処理を使っている可能性があるため、添付された `index.html` だけでは既存XPの保存キーや加算箇所を特定できません。現時点では、既存ゲームのXPを自動移行・共通化した状態ではありません。`script.js` と `home-progress.js` も必要です。

## ミッション達成度
現在は未実装のため `-- / --` と表示します。各ゲームのミッション数が決まった後、`home.js` の `renderMissions()` に達成状況の読み込み処理を追加してください。

## 注意
ブラウザのlocalStorageは同じオリジン内で共有されます。GitHub Pagesで複数リポジトリに分ける場合も、同じ `https://ユーザー名.github.io` のオリジン配下なら共有できます。別ドメインの場合は共有されません。


## 今回の式量計算との連携
`formula-game/` には、添付された `index.html`・`script.js`・`home-progress.js` と共通XPスクリプトを配置しています。元のゲーム本体の `style.css`、`effects.css`、`sound-settings.css`、`particles.js`、`sound-effects.js`、`decimal-key.js` などは未提供のため同梱していません。既存の式量計算フォルダからこれらを同じ `formula-game/` にコピーしてください。

初回起動時、旧キー `formula-player-rank` / `formula-player-xp` の値を共通キー `chemist_shared_player_v1` に一度だけ移行します。以後の式量計算の獲得XPは共通データに加算され、Chemistホームと共有されます。複数ゲームを同じサイトの同じオリジン配下に置いてください。
