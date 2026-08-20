# BCT Tool Replica

Theory & Technique Tool の参照ページを、ローカルデータだけで動作する React + TypeScript アプリとして再現したものです。BCT（Behaviour Change Technique）と MoA（Mechanism of Action）の関係を、74×26 のインタラクティブなヒートマップで確認できます。

## 実装内容

- 参照データを `src/data.json` に固定スナップショットとして同梱（MoA 26件、BCT 74件、セル1,924件）
- ヒートマップのステータス表示（Present / Partially present / Absent / No data）
- BCT行・MoA列の選択とアクティブ表示
- 行フィルターと列フィルターを独立して適用
- BCT名の検索
- `Hide unselected` / `Show all` による未選択セルの表示切り替え
- `Clear selection` による選択状態の初期化
- セルのホバー・フォーカス時ツールチップ
- セル詳細モーダルと Previous / Next ナビゲーション
- 375px程度のモバイル幅でも、ページ全体ではなくマトリクス領域だけを横スクロール
- キーボードフォーカス用の可視アウトライン

このレプリカは認証、バックエンド保存、CMS、分析、リモートAPI呼び出しを実装していません。データは決定的なローカルスナップショットとして扱います。

## 必要環境

- Node.js 18以上
- npm

## セットアップ

```bash
npm install
```

Playwright のブラウザを未導入の場合は、初回だけ以下を実行します。

```bash
npx playwright install chromium
```

## 起動方法

開発サーバーを起動します。

```bash
npm run dev
```

表示されたURL（通常は `http://localhost:5173`）をブラウザで開きます。

本番ビルドを確認する場合は、次のコマンドを使います。

```bash
npm run build
npm run preview
```

## 操作方法

1. `Search techniques` に入力すると、BCT行を名前で絞り込めます。
2. 行見出し左側の `+` を押すと、そのBCT行だけが表示されます。ページの再読み込みは発生せず、同じボタンをもう一度押すと行フィルターが解除されます。
3. MoA列の見出しにある `+` を押すと、そのMoA列だけが表示されます。BCTの全74行は維持され、他の行が消えることはありません。同じ列をもう一度押すと列フィルターが解除されます。
4. 行と列を両方選択した場合は、選択した行と列の交差部分だけが表示されます。
5. 列を選択しても、列幅は固定100pxのまま変わりません。また、選択した列は元の横位置に留まり、左端へ移動しません。
6. `Hide unselected` を押すと、選択されていないデータセルを薄く隠せます。
7. `Clear selection` を押すと、行・列の選択と非表示状態がすべてリセットされます。
8. 色付きセルを押すと、セル詳細モーダルが開きます。モーダル内の Previous / Next で隣接データを確認できます。
9. MoA見出しにマウスを合わせると、利用可能な説明がブラウザ標準ツールチップで表示されます。
10. マトリクスは画面幅が狭い場合、マトリクス領域内だけを横方向にスクロールできます。

## テスト

### 型チェック・lint・ユニットテスト・ビルド

```bash
npx tsc --noEmit
npm run lint
npm test -- --run
npm run build
```

`src/data.test.ts` では、ローカルデータの件数とセルIDの存在を検証します。

### ブラウザE2Eテスト

Playwright は本番ビルドを `vite preview` で起動し、ChromiumデスクトップとiPhone相当のモバイル幅で実行します。

```bash
npx playwright install chromium   # 初回のみ
npm run test:e2e
```

対象シナリオは、初期表示、1,924セルの描画、行選択、未選択セル表示切り替え、全解除、セル詳細モーダル、モバイル時のページ横溢れ防止です。失敗時のスクリーンショットとtraceは `test-results/`、HTMLレポートは `playwright-report/` に生成されます。

## プロジェクト構成

```text
src/main.tsx             # アプリ本体、状態管理、ヒートマップ描画
src/styles.css           # デザインとレスポンシブレイアウト
src/data.json            # ローカル参照データ
src/data.test.ts         # Vitestデータ検証
tests/e2e/tool.spec.ts   # Playwrightブラウザテスト
playwright.config.ts     # Playwright設定
DESIGN.md                # UIトークンと設計方針
```

## 既知のスコープ

- 詳細URLルーティングはまだ追加しておらず、セル詳細はモーダルで表示します。
- MoA詳細モーダルのデータ表示用状態は用意していますが、現在の画面上ではMoA列選択を主操作として扱います。
- Playwrightテストはローカルの決定的データに依存し、外部ネットワークには接続しません。
