# Farst 公式サイト

断食タイマーアプリ「Farst」のサポートサイトです。Vite + React の静的サイトで、GitHub Pages にデプロイされます。

## ページ

- `/` ホーム
- `/support` サポート（お問い合わせ・よくある質問）
- `/privacy` プライバシーポリシー
- `/terms` 利用規約

## ローカルで確認する

```bash
bun install
bun run dev      # http://localhost:8080
bun run build    # dist/ に静的ファイルを出力
```

## GitHub Pages へのデプロイ

1. このフォルダの中身を GitHub のリポジトリにpushする（ブランチは `main`）。
2. リポジトリの Settings → Pages → Source を **GitHub Actions** にする。
3. push のたびに `.github/workflows/deploy.yml` がビルドして公開する。

プロジェクトのリポジトリ（`<name>.github.io` ではない）の場合、サイトは
`https://<ユーザー名>.github.io/<リポジトリ名>/` で配信されます。ベースパスは
ワークフローがリポジトリ名から自動で設定します。
