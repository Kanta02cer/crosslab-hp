# cross lab - ウェブサイト

株式会社CROSS LABが運営する24時間利用可能なシェアオフィス「cross lab」のウェブサイトです。

## 📁 プロジェクト構造

```
crosslab-hp/
├── index.html          # メインランディングページ（Reactアプリエントリーポイント）
├── access.html         # アクセス情報ページ（Reactアプリエントリーポイント）
├── company.html        # 会社情報ページ（Reactアプリエントリーポイント）
├── floor-map.html      # フロアマップページ（Reactアプリエントリーポイント）
├── assets/
│   ├── build/          # ビルドされたReactアプリのアセット（CSS、JS）
│   ├── css/            # 既存のCSSファイル（legacy）
│   ├── js/             # 既存のJavaScriptファイル（legacy）
│   └── images/         # 画像ファイル用フォルダ
├── project-5408430/    # Reactアプリのソースコード
│   ├── src/            # ソースコード
│   ├── out/            # ビルド出力（開発用）
│   └── package.json    # 依存関係
└── README.md           # このファイル
```

## 🚀 使い方

### 本番環境（静的ファイルとして）

1. `index.html`をブラウザで開いて表示を確認
2. 各HTMLファイル（`access.html`、`company.html`、`floor-map.html`）は、同じReactアプリをロードします
3. React Routerがクライアントサイドでルーティングを処理します

### 開発環境（Reactアプリとして）

1. `project-5408430`ディレクトリに移動
2. 依存関係をインストール（初回のみ）
   ```bash
   cd project-5408430
   npm install
   ```
3. 開発サーバーを起動
   ```bash
   npm run dev
   ```
4. ブラウザで `http://localhost:3000` にアクセス

### ビルド（本番用）

1. `project-5408430`ディレクトリでビルド実行
   ```bash
   cd project-5408430
   npm run build
   ```
2. ビルドされたファイルをルートディレクトリにコピー
   ```bash
   cp -r project-5408430/out/assets/* ../assets/build/
   ```

## 🎨 デザイン特徴

- モダンで洗練されたデザイン（Tailwind CSS使用）
- レスポンシブ対応（スマートフォン、タブレット、PC）
- アニメーション効果
- React + TypeScript + Viteを使用したモダンな開発環境

## 📝 ページ構成

### index.html（トップページ）
- ヒーローセクション
- 特徴セクション（cross hub / cross one）
- 施設紹介
- コミュニティセクション
- 会社概要セクション
- お問い合わせフォーム
- フッター

### access.html（アクセスページ）
- 所在地情報
- 交通アクセス（電車、車、バス）
- 地図エリア
- 営業時間・お問い合わせ

### company.html（会社情報ページ）
- ミッション
- 会社概要
- 沿革
- 学生ラウンジ「cross one」について
- お問い合わせ

### floor-map.html（フロアマップページ）
- 各フロアの詳細情報（7F、6F、5F、3F）
- インタラクティブなフロアマップ
- モーダル表示による詳細情報

## 🛠️ 技術スタック

### フロントエンド
- **React 19.1.0** - UIライブラリ
- **TypeScript** - 型安全な開発
- **Vite** - 高速ビルドツール
- **React Router** - クライアントサイドルーティング
- **Tailwind CSS** - ユーティリティファーストCSS
- **Remix Icon** - アイコンライブラリ

### フォント
- **Noto Sans JP** - 日本語フォント

## 📱 ブラウザ対応

- Chrome（最新版）
- Firefox（最新版）
- Safari（最新版）
- Edge（最新版）

## 📄 ライセンス

© 2024 株式会社CROSS LAB. All rights reserved.

## 🔄 更新履歴

- 2025-01-10: Reactアプリベースのサイトにリニューアル
  - 既存の静的HTMLサイトをReactアプリに統合
  - Tailwind CSSを使用したモダンなデザインに更新
  - レスポンシブ対応を強化
  - お問い合わせフォーム機能を追加
