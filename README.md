# Bon Voyage Project — イスタンブール渡航 LP

このリポジトリは、[Bon Voyage Project](https://bonvoyage-project.com/) で Captain 候補生として立候補するにあたって、旅行計画のランディングページ（LP）を設計・開発するためのものです。

---

## Bon Voyage Project とは

Bon Voyage Project とは、旅行計画の人気投票、または抽選で海外旅行に行けるプログラムです。
パスポート取得・航空券・宿泊・海外旅行保険などの旅行資金を全額支援してもらいながら海外へ行くことができます。
詳しくは [公式サイト](https://bonvoyage-project.com/) をご覧ください！

### 招待コード

私の招待コードはこちら: `BV-075043`
お互い1枚ずつ抽選券が増えます！ぜひお使いください〜

---

## 私の旅行計画について

今回私は、トルコのイスタンブールを選んで旅行計画を立てました。
企画タイトルは **「自作アプリで値切りに挑む旅」**。旅のコンセプトは **「旅を、5泊6日で終わらせない。」** です。

- **渡航先**: トルコ・イスタンブール
- **渡航日程**: 2027年3月9日（火）〜 3月14日（日）〈5泊6日〉
  - ※ 航空券の状況により、3月8日（月）出発・5泊6日に調整される場合があります

### 時期を活かした「二段構え戦略」と4つの柱

渡航前半（3/9〜3/11）はイスラム教の断食明けを祝う大型連休 **「ラマザン・バイラム（砂糖祭）」** と重なり、グランドバザール等の大型市場は休業します。この特別な時期を逆手に取り、前半と後半でメリハリをつけた二段構えの計画にしています。

1. **前半（3/9〜3/11）インプット＆交流フェーズ**
   - 砂糖祭特別企画『お菓子交換外交』（ハラル配慮の日本菓子を持参）
   - アジア側・カドゥキョイで現地トルコ人学生から「生の交渉術・相場・マナー」をヒアリング
2. **後半（3/12〜3/13）実践＆検証フェーズ**
   - 営業再開で活気が戻るグランドバザール・エジプシャン・バザールへ突入
   - 渡航前に AI コーディングで共同制作した「値切り交渉アプリ」と現地学生直伝ノウハウを使い、値切り交渉の記録をデータ化

### 大まかな旅程

#### 現地スケジュール（5泊6日／3月9日出発モデル）

| 日程 | テーマ | 主な予定 |
| :--- | :--- | :--- |
| **Day 1（3/9 火）** | 到着＆砂糖祭初日ナイトウォーク | 夕方〜夜に到着。ライトアップされたアヤソフィア周辺で祝祭の賑わいを体感し、トルコ料理で決起集会 |
| **Day 2（3/10 水）** | アジア側潜入＆現地学生ヒアリング | 連絡船でカドゥキョイへ。『お菓子交換外交』と交渉術インタビューを実施し、路地裏商店でウォームアップ交渉 |
| **Day 3（3/11 木）** | 伝統工房体験＆新市街アート散策 | 午前はカラキョイ周辺の伝統工芸工房で製作体験。午後はガラタ塔周辺で交流・取材 |
| **Day 4（3/12 金）** | 【本番決戦】バザール再開＆班別比較実験 | 営業再開したグランドバザールへ突入。自作アプリを使って値切り交渉を行い、夜に全班のログを集計・分析 |
| **Day 5（3/13 土）** | エジプシャン・バザール最終交渉＆編集会議 | スパイス・茶葉の市場で追加検証。夕方はハマムで疲れを癒やし、夜に同人誌の章立て・担当を決定 |
| **Day 6（3/14 日）** | 帰国＆執筆フェーズ開始 | 帰国便の機内から体験記の執筆をスタートし、制作フェーズへ移行 |

#### 全体ロードマップ（出発前〜帰国後）

- **2026年12月25日**: 渡航メンバー発表
- **2027年1月〜2月**: キックオフ、役割分担、初心者向け AI コーディングもくもく会、交渉アプリ共同開発、ハラル菓子選定、現地アポ取り、模擬バザール練習会
- **2027年3月9日〜14日**: イスタンブール渡航（フィールドワーク・比較実験）
- **2027年4月〜6月**: データ図解化・執筆・編集、現地メンバーとのオンライン打ち上げ、同人誌即売会（技術書典・文学フリマ等）での頒布・ブログ公開

---

## 開発セットアップ＆差し替えガイド

### ローカル起動・ビルド

```bash
# 依存パッケージのインストール
npm install

# 開発サーバー起動（http://localhost:5173）
npm run dev

# 型チェック＆本番用ビルド出力（dist/）
npm run build
```

### 後から差し替える項目

1. **外部リンク・動画IDの設定**（`src/data/content.ts` 先頭の `EXTERNAL_CONFIG`）
   - `votingUrl`: Bon Voyage Project 公式の投票ページ URL（空文字 `''` の間は「まだ投票期間前です」ポップアップを表示、URL記入後は自動で投票サイトへ遷移）
   - `instagramUrl`: 相談窓口用の公式 Instagram アカウント URL（空文字 `''` の間は「近日公開予定です」ポップアップを表示、URL記入後は自動で Instagram へ遷移）
   - `youtubeVideoId`: アピール動画の YouTube 11桁動画 ID（設定すると埋め込みプレーヤーに自動切替）
2. **画像アセットの配置**（`public/images/`）
   - 実画像が未配置の状態でも羊皮紙＋二重罫線＋八芒星プレースホルダーが表示されます。以下のファイル名で `public/images/` に配置すると自動的に実画像へ切り替わります：
     - `hero-main.webp`, `movie-thumb.webp`, `strategy-first.webp`, `strategy-second.webp`
     - `pillar-app.webp`, `pillar-sweets.webp`, `pillar-interview.webp`, `pillar-bazaar.webp`
     - `zine-mockup.webp`, `ogp.jpg`

---

## リポジトリの中身

LP 実装一式（`src/`, `public/`）および土台となる設計ドキュメント一式（`docs/`）を格納しています。

### 最初に読むべきところ

LP の設計・実装・文言修正を行う際は、以下の順番で `docs/` 内のドキュメントを参照してください。

1. [docs/00_blueprint.md](./docs/00_blueprint.md) — **企画全体設計書**: プロジェクト概要、コアコンセプト、二段構え戦略、ターゲットペルソナ、LP のゴール・CTA 定義
2. [docs/01_page-structure.md](./docs/01_page-structure.md) — **ページ構成・情報設計**: シングルページ LP の全セクション構成（Header〜Footer）とデスクトップ／モバイルのレイアウト方針
3. [docs/02_design.md](./docs/02_design.md) — **デザイン仕様・画像アセット一覧**: 「Bold Magazine Spread × Islamic Geometry × Travel Journal」の世界観、**角丸禁止（`border-radius: 0px`）ポリシー**、暖色ワントーンパレット、大型透過イラスト仕様
4. [docs/03_tech-stack.md](./docs/03_tech-stack.md) — **技術仕様・実装ルール**: Vite + React + TypeScript / Tailwind CSS v4 / Framer Motion の技術選定、予定ディレクトリ構成、実装ルール、SEO / OGP 要件
5. [docs/04_content-copy.md](./docs/04_content-copy.md) — **掲載文言・確定コピー集**: LP 各セクションにそのまま流し込める確定テキスト（Hero、4つの柱、4戦略比較実験、旅程、FAQ、CTA など）
6. [docs/05_user-action-checklist.md](./docs/05_user-action-checklist.md) — **公開までの作業チェックリスト**: 投票URL・相談用Instagram設定、透過イラスト・画像10点の配置、動画ID連携、公開確認手順

### 技術・デザイン方針（サマリー）

- **デザイン**: 羊皮紙ベージュ（`#F4EFE6`）・濃羊皮紙（`#EAE2D3`）・琥珀クラフト（`#DDD0BC`）の3段階の紙色に、深紅（`#8C1D18`）・チャイアンバー（`#8A4B22`）・真鍮ゴールド（`#B88E38`）を合わせた暖色統一のマガジンデザイン（角丸クラス `rounded-*` の使用禁止・大型背景透過イラスト対応）
- **技術スタック**: Vite + React + TypeScript / Tailwind CSS v4 / Framer Motion / Lucide React + カスタム SVG
- **ホスティング予定**: Vercel / Cloudflare Pages / GitHub Pages のいずれか（静的サイト出力）

### リポジトリ構造

```text
.
├── GEMINI.md                  # 実装ルール定義
├── README.md
├── docs/                      # 設計ドキュメント一式（00〜04）
├── public/
│   ├── images/                # LP用画像アセット格納先（hero-main.webp, ogp.jpg 等）
│   └── favicon.svg            # 八芒星モチーフのファビコン
├── src/
│   ├── components/
│   │   ├── ui/                # SharpButton, DoubleBorderCard, IslamicDivider, OctagramIcon, SmartImage 等
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── ConceptMovie.tsx
│   │   ├── TwoStageStrategy.tsx
│   │   ├── FourPillars.tsx
│   │   ├── ExperimentPreview.tsx
│   │   ├── ScheduleRoadmap.tsx
│   │   ├── FaqSection.tsx
│   │   └── FooterCta.tsx
│   ├── data/
│   │   └── content.ts         # 04_content-copy.md の構造化データ・外部リンク定数
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css              # Tailwind v4 テーマ・紙テクスチャ・角丸ゼロ強制ルール
├── index.html                 # Google Fonts・OGP・メタタグ設定
└── package.json
```
