# Browserless Cron Worker

TypeScript + Bun + Browserless + Cloudflare Workers
によるcronベースのWebスクレイピングワーカーです。

## 🏗️ プロジェクト構成

```
browserless-sample/
├── .cursor/                         # Cursorエディタ設定
│   └── rules/                       # プロジェクトルール
├── .vscode/                         # VSCode設定
│   ├── extensions.json              # 推奨拡張機能
│   ├── launch.json                  # デバッグ設定
│   └── settings.json                # エディタ設定
├── package.json                     # Bun 依存関係管理
├── biome.json                       # Biome設定（フォーマット・リンター）
├── wrangler.jsonc                   # Cloudflare Workers設定  
├── .env.example                     # 環境変数テンプレート
└── src/
    ├── lib/
    │   ├── queries/                 # GraphQLクエリ群
    │   │   ├── index.ts             # クエリre-export
    │   │   ├── get-title.ts         # ページタイトル取得
    │   │   ├── get-text.ts          # テキスト抽出
    │   │   └── get-screenshot.ts    # スクリーンショット
    │   └── simple-browserql.ts      # Browserlessクライアント
    ├── utils/
    │   ├── constants.ts             # 定数管理
    │   └── logger.ts                # ログユーティリティ
    ├── cron.ts                      # Cronタスク実装
    └── worker.ts                    # Cloudflare Worker (Cron実行)
```

## 🚀 セットアップ

### 1. 依存関係のインストール

```bash
# Bunを使用して依存関係をインストール
bun install
```

### 2. 環境変数設定

```bash
# BrowserlessのAPIキーをWranglerのシークレットとして設定
wrangler secret put BROWSERLESS_API_KEY

# または開発環境では.dev.varsファイルを作成
echo "BROWSERLESS_API_KEY=your_api_key_here" > .dev.vars
```

### 3. 開発・デプロイ

```bash
# ローカル開発サーバー起動
bun run dev

# Cloudflare Workersにデプロイ
bun run deploy
```

## 🚀 機能

### Cronスケジューリング

- **10分間隔** (`*/10 * * * *`) - ウェブサイト監視・ヘルスチェック・データ抽出

### スクレイピング機能

- **ページタイトル取得** - 指定URLのタイトルを取得
- **要素テキスト抽出** - CSSセレクタでテキストを抽出
- **スクリーンショット** - ページのスクリーンショット生成

### GraphQLクエリ管理

- **TypeScript定数** でクエリを管理
- **型安全なクエリアクセス** - コンパイル時の型チェック
- **クエリキャッシュ** - パフォーマンス向上

### ログ・監視

- **構造化ログ** - JSON形式でログ出力
- **レベル別ログ** - debug/info/warn/error
- **コンテキスト情報** - 実行状況を詳細に記録

## 📝 Cronタスクの動作

cronスケジュールは`wrangler.jsonc`で設定され、以下のように動作します：

```typescript
// src/cron.ts - メインタスク関数
export async function runCronTasks(): Promise<void> {
  // ヘルスチェック
  const isHealthy = await client.healthCheck();

  // 監視サイトの確認
  for (const url of monitoringUrls) {
    const title = await client.getPageTitle(url);
    logger.info("[cron] Page checked", { url, title });
  }

  // スクリーンショット取得
  const screenshot = await client.getScreenshot(url);
}
```

## 🛠️ 開発

### GraphQLクエリ管理

Browserlessのクエリは個別ファイルで管理され、TypeScript定数としてexportされます：

```
src/lib/queries/
├── index.ts           # 全クエリのre-export
├── get-title.ts       # ページタイトル取得クエリ
├── get-text.ts        # 要素テキスト取得クエリ
└── get-screenshot.ts  # スクリーンショット取得クエリ
```

新しいクエリを追加する場合は、`src/lib/queries/`に新しいファイルを作成し、`index.ts`でexportしてください。

### コマンド

```bash
# フォーマット
bun run format

# リント
bun run lint

# 型チェック・リント
bun run check

# ローカル開発
bun run dev

# デプロイ
bun run deploy
```

## 🌐 デプロイ

1. Cloudflare Workers アカウントを作成
2. Wranglerでログイン: `wrangler login`
3. 環境変数 `BROWSERLESS_API_KEY` を設定:
   `wrangler secret put BROWSERLESS_API_KEY`
4. デプロイ実行: `bun run deploy`

### 環境固有の設定

```bash
# 開発環境にデプロイ
wrangler deploy --env development

# 本番環境にデプロイ
wrangler deploy --env production
```

## 📚 技術スタック

- **Package Manager**: Bun
- **Language**: TypeScript
- **Linter/Formatter**: Biome
- **Browser Automation**: Browserless.io GraphQL API
- **Deployment**: Cloudflare Workers (Wrangler)

## 🔑 必要なAPI Key

- **Browserless.io**: [https://browserless.io](https://browserless.io)
  でアカウント作成

## 📖 Browserless API 参考

- [Browserless Documentation](https://docs.browserless.io/)
- [GraphQL API Reference](https://docs.browserless.io/docs/graphql)
- [BrowserQL Documentation](https://docs.browserless.io/docs/browserql)
- [Query Examples](https://docs.browserless.io/docs/browserql-examples)

## 🔧 トラブルシューティング

### よくある問題

1. **型エラー**: `bun run check`でTypeScriptの型チェックを実行
2. **フォーマットエラー**: `bun run format`で自動修正
3. **環境変数が見つからない**:
   `wrangler secret list`で設定済みシークレットを確認
4. **デプロイエラー**: `wrangler tail`でリアルタイムログを確認
