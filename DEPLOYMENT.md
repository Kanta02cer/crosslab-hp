# GitHub Pages デプロイメントガイド

## 📋 デプロイメント方法

このサイトは、GitHub Actionsを使用して自動的にGitHub Pagesにデプロイされます。

### 自動デプロイメント

1. **mainブランチへのプッシュ**
   - `main`ブランチにプッシュすると、自動的にGitHub Actionsが実行されます
   - ビルドとデプロイが自動的に完了します

2. **手動デプロイメント**
   - GitHubのActionsタブから、`Deploy to GitHub Pages`ワークフローを手動で実行できます

### 初回セットアップ

1. **GitHubリポジトリの設定**
   - リポジトリのSettings → Pagesに移動
   - Source: `GitHub Actions`を選択

2. **ブランチ保護**
   - Settings → Branchesで、`main`ブランチを保護設定することを推奨

### デプロイメントの確認

- デプロイメント後、`https://[ユーザー名].github.io/crosslab-hp/`でアクセス可能
- または、カスタムドメインを設定している場合は、そのドメインでアクセス可能

### トラブルシューティング

#### 404エラーが発生する場合

React RouterのBrowserRouterを使用しているため、GitHub Pagesで直接ルート（`/access`、`/company`など）にアクセスすると404エラーになる可能性があります。

解決策:
1. `404.html`ファイルが存在することを確認
2. すべてのHTMLファイル（`index.html`、`access.html`、`company.html`、`floor-map.html`）が同じReactアプリをロードしていることを確認

#### アセットが読み込まれない場合

- `assets/build/`ディレクトリにビルドされたファイルが存在することを確認
- GitHub Actionsのログを確認して、ビルドが正常に完了しているか確認

### ローカルでの確認

デプロイメント前にローカルで確認する場合:

```bash
# 開発サーバーで確認
cd project-5408430
npm install
npm run dev

# ビルド結果を確認
npm run build
npm run preview
```

