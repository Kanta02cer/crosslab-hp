# GitHub Pages セットアップガイド

## 📋 初回セットアップ手順

### 1. GitHubリポジトリの設定

1. GitHubリポジトリ（`Kanta02cer/crosslab-hp`）にアクセス
2. **Settings** → **Pages** に移動
3. **Source** で **GitHub Actions** を選択
4. 設定を保存

### 2. デプロイメントの確認

- 初回プッシュ後、GitHub Actionsが自動的に実行されます
- **Actions** タブでデプロイメントの進行状況を確認できます
- デプロイメントが完了すると、以下のURLでアクセス可能になります：
  - `https://Kanta02cer.github.io/crosslab-hp/`

### 3. カスタムドメインを使用する場合

カスタムドメイン（例：`crosslab.jp`）を使用する場合は：

1. **Settings** → **Pages** → **Custom domain** にカスタムドメインを設定
2. `.github/workflows/deploy.yml` の `BASE_PATH` を `"/"` のままにする
3. DNS設定でカスタムドメインをGitHub Pagesに設定

### 4. リポジトリ名を含むパスを使用する場合

GitHub PagesのデフォルトURL（`https://[ユーザー名].github.io/[リポジトリ名]/`）を使用する場合：

1. `.github/workflows/deploy.yml` の `BASE_PATH` を `/crosslab-hp/` に変更
2. 変更をコミット・プッシュ

```yaml
# .github/workflows/deploy.yml の "Set base path" ステップで
BASE_PATH="/crosslab-hp/"  # コメントアウトを解除
```

## 🔄 デプロイメントの流れ

1. **コードのプッシュ**
   - `main`ブランチにプッシュすると自動的にデプロイメントが開始

2. **ビルドプロセス**
   - Node.js環境をセットアップ
   - 依存関係をインストール（`npm ci`）
   - Reactアプリをビルド
   - ビルドされたアセットを`assets/build/`にコピー

3. **デプロイメント**
   - GitHub Pagesにアップロード
   - デプロイメントが完了すると、サイトが公開されます

## ⚙️ 設定のカスタマイズ

### BASE_PATHの変更

リポジトリ名を含むパスを使用する場合：

```yaml
# .github/workflows/deploy.yml
BASE_PATH="/crosslab-hp/"  # リポジトリ名を含む
```

カスタムドメインを使用する場合：

```yaml
# .github/workflows/deploy.yml
BASE_PATH="/"  # ルートパス
```

### デプロイメントブランチの変更

デフォルトでは`main`ブランチにプッシュするとデプロイされます。変更する場合：

```yaml
# .github/workflows/deploy.yml
on:
  push:
    branches:
      - main  # 変更したいブランチ名
```

## 📊 デプロイメント状態の確認

- **Actionsタブ**: デプロイメントの進行状況を確認
- **Pagesタブ**: デプロイメントの履歴とURLを確認
- **Settings → Pages**: デプロイメントの設定を確認

## 🔍 トラブルシューティング

### デプロイメントが失敗する場合

1. **GitHub Actionsのログを確認**
   - Actionsタブから最新のワークフロー実行を確認
   - エラーメッセージを確認

2. **権限の確認**
   - Settings → Actions → General で、ワークフローの権限を確認
   - "Read and write permissions" が有効になっているか確認

3. **Node.jsのバージョン**
   - ワークフローで指定しているNode.jsバージョン（20）が正しいか確認

### サイトが表示されない場合

1. **BASE_PATHの確認**
   - リポジトリ名を含むパスを使用している場合、BASE_PATHが正しく設定されているか確認

2. **404エラーの対処**
   - `404.html`ファイルが存在するか確認
   - React Routerの設定を確認

3. **アセットの読み込みエラー**
   - `assets/build/`ディレクトリにビルドされたファイルが存在するか確認
   - ブラウザのコンソールでエラーメッセージを確認

## 📝 注意事項

- 初回デプロイメントには数分かかる場合があります
- デプロイメント中は、サイトにアクセスできない場合があります
- カスタムドメインを使用する場合、DNS設定が反映されるまで最大48時間かかる場合があります

