# 03. Tech Stack & Architecture（技術仕様・実装ルール）

## 1. 推奨技術スタック

Antigravityでの開発効率・保守性・表示速度を最大化するため、軽量な静的ビルド構成を採用する。

- **Framework**: **Vite + React + TypeScript**（または Astro）
  - 単一LPのため、SSRは不要。高速な静的サイト（SSG / SPA）として出力する。
- **Styling**: **Tailwind CSS v4**
  - カスタムカラー（Parchment / Aged / Warm Kraft / Crimson / Chai Amber / Brass Gold）とフォントをCSS変数・テーマとして定義。
  - デフォルトで `rounded-none` を徹底し、角丸クラス（`rounded-*`）の使用を禁止する。
- **Animation**: **Framer Motion**（軽量なスクロール連動アニメーション・アコーディオン開閉用）
- **Icons**: **Lucide React**（極細ストローク `strokeWidth={1.25}` で使用）＋ **カスタムSVGコンポーネント**（八芒星・イスラム幾何学ディバイダー・尖頭アーチ用）
- **Hosting**: **Vercel** / **Cloudflare Pages** / **GitHub Pages** のいずれか（無料枠で運用可能）

## 2. ディレクトリ構成

```text
project-root/
├── docs/
│   ├── 00_blueprint.md
│   ├── 01_page-structure.md
│   ├── 02_design.md
│   ├── 03_tech-stack.md
│   └── 04_content-copy.md
├── public/
│   ├── images/              # ユーザー準備の画像アセットを格納
│   └── favicon.svg          # 八芒星またはランプモチーフのファビコン
├── src/
│   ├── components/
│   │   ├── ui/              # SharpButton, DoubleBorderCard, IslamicDivider, OctagramIcon, SmartImage, EditorialModal 等
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── AboutBvp.tsx
│   │   ├── ConceptSection.tsx
│   │   ├── TwoStageStrategy.tsx
│   │   ├── FourPillars.tsx
│   │   ├── ExperimentPreview.tsx
│   │   ├── ScheduleRoadmap.tsx
│   │   ├── FaqSection.tsx
│   │   └── FooterCta.tsx
│   ├── data/
│   │   └── content.ts       # 04_content-copy.md のテキストデータを構造化して管理
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css            # Google Fonts読み込み、紙テクスチャ、カラー変数定義
├── index.html               # OGP・メタタグ・タイトル設定
└── package.json
```

## 3. 実装上の重要ルール（Antigravity向け指示）

1. **参照順序**: コード生成前に必ず `docs/00_blueprint.md` → `01_page-structure.md` → `02_design.md` → `04_content-copy.md` を順に読み込むこと。
2. **角丸の完全排除**: Tailwindの `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-full` は原則使用しないこと（丸いドット等の最小要素を除く）。
3. **画像未配置時のフォールバック**: `public/images/` にまだ実画像がない状態でもレイアウトが崩れないよう、羊皮紙トーン＋イスラム幾何学の枠線＋推奨ファイル名を表示する美しいプレースホルダーコンポーネントを用意し、画像配置後は自動で切り替わるようにすること。
4. **羊皮紙の質感**: `index.css` でSVGノイズフィルター（`feTurbulence`）を極薄（`opacity: 0.03〜0.05`）で背景に重ね、フラットすぎる単色背景を避けること。
5. **外部リンクと公開前ポップアップ制御**: Bon Voyage Project 公式サイトURL（`officialSiteUrl`）、招待コード（`inviteCode`）、投票サイトURL（`votingUrl`）、相談用Instagram URL（`instagramUrl`）、相談用X URL（`xUrl`）は `src/data/content.ts` 先頭の `EXTERNAL_CONFIG` で一元管理すること。投票URL等が空文字（`''`）の間はクリック時に「投票期間前」「相談用アカウント近日公開予定」のシャープな案内モーダルを表示し、URLを記入するだけで自動的に外部リンク遷移へ切り替わるようにすること。

## 4. パフォーマンス・SEO / OGP 要件

- **Google Fonts最適化**: `Shippori Mincho`, `Noto Sans JP`, `Cormorant Garamond`, `Space Mono` を `display=swap` で読み込み。
- **画像最適化**: `loading="lazy"`（Hero画像のみ `fetchPriority="high"`）、明示的な `aspect-ratio` 指定によるCLS（レイアウトシフト）防止。
- **OGP設定**: `index.html` に `og:title`, `og:description`, `og:image`（`/images/ogp.jpg`）, `twitter:card`（`summary_large_image`）を設定。