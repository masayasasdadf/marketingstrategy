# Akatsuki AIマーケティング部

複数のAI専門家が反論・再反論を重ね、最終決議を出すマーケティング会議室です。

## アプリ概要

ユーザーが入力した事業アイデア・広告施策・SEO施策・SaaS案などに対して、4名のAI人格が会議を行います。

**会議参加者：**
- ⚔️ **戦略家A** — 勝ち筋発見・消費者インサイト・WHO/WHAT/HOW
- 📊 **理論家B** — STP・3C・4P・市場分析・ポジショニング
- 🏨 **ブランド経営者C** — 顧客体験・ブランド設計・現場実装
- 🎯 **議長** — 論点整理・中間整理・最終決議

**会議フロー（全18発言）：**
Round 0（議長論点設定）→ Round 1（初期見解×3）→ Round 2-1（初回反論×3）→ Round 2-2（再反論×3）→ Round 2.5（議長中間整理）→ Round 2-3（最終反論×3）→ Round 3（最終提案×3）→ Round 4（最終決議）

## セットアップ方法

### 1. .env.local の作成

```bash
cp .env.local.example .env.local
```

`.env.local` を開き、DeepSeek APIキーを設定してください：

```
DEEPSEEK_API_KEY=あなたのDeepSeek APIキー
DEEPSEEK_MODEL=deepseek-chat
```

### 2. DeepSeek APIキーの取得

DeepSeek の公式サイト（platform.deepseek.com）でアカウントを作成し、APIキーを発行してください。

### 3. パッケージのインストール

```bash
npm install
```

### 4. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで http://localhost:3000 を開いてください。

## Vercelへのデプロイ

1. GitHubにプッシュする
2. Vercel（vercel.com）でリポジトリをインポートする
3. Vercelの環境変数設定で以下を追加する：
   - `DEEPSEEK_API_KEY` = あなたのDeepSeek APIキー
   - `DEEPSEEK_MODEL` = `deepseek-chat`
4. デプロイを実行する

## ディレクトリ構成

```
app/
  page.tsx              # メインページ
  api/meeting/route.ts  # APIルート（DeepSeek呼び出し）
  globals.css

components/
  IdeaForm.tsx          # 入力フォーム
  MeetingTimeline.tsx   # 会議タイムライン
  PersonaMessageCard.tsx # 各発言カード
  FinalDecision.tsx     # 最終決議表示
  LoadingMeeting.tsx    # ローディング表示

lib/
  ai/deepseek.ts        # DeepSeek API呼び出し
  meeting/
    agents.ts           # エージェント定義
    orchestrator.ts     # 会議進行ロジック
    prompts.ts          # プロンプト読み込み
    types.ts            # 型定義

prompts/
  personas/             # 各AI人格のMarkdown
  rounds/               # 各ラウンド指示のMarkdown
```

## 注意事項

- 個人情報、顧客名、契約情報、未公開の機密情報は入力しないでください
- `.env.local` は絶対にGitにコミットしないでください（`.gitignore`に含まれています）
- APIキーはサーバーサイド（Next.js API Route）のみで使用されます
- 会議完了まで数分かかる場合があります（18回のAPI呼び出し）
- DeepSeek APIの利用料金が発生します
