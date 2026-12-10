/**
 * Bon voyage Project — Istanbul 2027 LP
 * Single source of truth for all copywriting, schedules, FAQs, image assets, and external URLs.
 * Based strictly on docs/04_content-copy.md & docs/02_design.md.
 */

export const EXTERNAL_CONFIG = {
  /**
   * Bon Voyage Project 公式の投票・申し込みページURL
   * - 空文字（''）の間はクリック時に「現在はまだ投票期間前です」ポップアップを表示します。
   * - リンク公開後にURLを記入すると、自動的に外部投票サイトへの遷移に切り替わります。
   */
  votingUrl: '',
  /**
   * 相談窓口用の公式 Instagram アカウントURL（DM相談用）
   * - 空文字（''）の間はクリック時に「相談用Instagramは近日公開予定です」ポップアップを表示します。
   * - アカウント開設後にURLを記入すると、自動的にInstagramへの遷移に切り替わります。
   */
  instagramUrl: 'https://www.instagram.com/mibuki.takei/',
  /**
   * 相談窓口用の X (Twitter) アカウントURL（DM相談用）
   * - 空文字（''）の間はクリック時に「相談用アカウントは近日公開予定です」ポップアップを表示します。
   */
  xUrl: 'https://x.com/ponosaurus',
} as const;

export interface ImageAssetSpec {
  filename: string;
  src: string;
  alt: string;
  ratioLabel: string;
  sceneHint: string;
}

const BASE_URL = import.meta.env.BASE_URL;

export const IMAGE_ASSETS = {
  heroMain: {
    filename: 'hero-main.webp',
    src: `${BASE_URL}images/hero-main.webp`,
    alt: 'イスタンブールの街並みとモザイクランプ、チャイが並ぶ旅のメインビジュアル',
    ratioLabel: 'CUTOUT // 5:4',
    sceneHint: '背景透過イラスト推奨：チャイ・モザイクランプ・街並みモチーフ',
  },
  strategyFirst: {
    filename: 'strategy-first.webp',
    src: `${BASE_URL}images/strategy-first.webp`,
    alt: '前半（砂糖祭）：静かな街並み、カフェのチャイ、和菓子とバクラヴァ',
    ratioLabel: 'CUTOUT // 5:4',
    sceneHint: '背景透過イラスト推奨：カフェのチャイ、和菓子とバクラヴァ',
  },
  strategySecond: {
    filename: 'strategy-second.webp',
    src: `${BASE_URL}images/strategy-second.webp`,
    alt: '後半（バザール再開）：活気あるグランドバザールのアーチと無数のモザイクランプ',
    ratioLabel: 'CUTOUT // 5:4',
    sceneHint: '背景透過イラスト推奨：グランドバザールのモザイクランプ・交渉風景',
  },
  pillarApp: {
    filename: 'pillar-app.webp',
    src: `${BASE_URL}images/pillar-app.webp`,
    alt: 'AIコーディングによる値切り交渉アプリの共同制作風景',
    ratioLabel: 'CUTOUT // 4:3',
    sceneHint: '背景透過イラスト推奨：ノートPC・交渉アプリUIスマホ・付箋',
  },
  pillarSweets: {
    filename: 'pillar-sweets.webp',
    src: `${BASE_URL}images/pillar-sweets.webp`,
    alt: '砂糖祭特別企画『日/土 お菓子交換外交』の日本菓子とトルコ菓子',
    ratioLabel: 'CUTOUT // 4:3',
    sceneHint: '背景透過イラスト推奨：抹茶・和三盆等の日本菓子とトルコ菓子',
  },
  pillarInterview: {
    filename: 'pillar-interview.webp',
    src: `${BASE_URL}images/pillar-interview.webp`,
    alt: 'カドゥキョイのカフェで現地トルコ学生から生の交渉術をヒアリングする様子',
    ratioLabel: 'CUTOUT // 4:3',
    sceneHint: '背景透過イラスト推奨：開かれた攻略フィールドノート・ペン・チャイ',
  },
  pillarBazaar: {
    filename: 'pillar-bazaar.webp',
    src: `${BASE_URL}images/pillar-bazaar.webp`,
    alt: 'バザール比較実験とカラキョイ伝統工芸工房でのプチお仕事体験',
    ratioLabel: 'CUTOUT // 4:3',
    sceneHint: '背景透過イラスト推奨：伝統陶器・真鍮天秤・スマホを構える手元',
  },
  zineMockup: {
    filename: 'zine-mockup.webp',
    src: `${BASE_URL}images/zine-mockup.webp`,
    alt: '帰国後に制作する同人誌・ブログ記録集のモックアップイメージ',
    ratioLabel: 'CUTOUT // 5:4',
    sceneHint: '背景透過イラスト推奨：同人誌（ZINE）冊子見開きモックアップ',
  },
} as const satisfies Record<string, ImageAssetSpec>;

/** Hero title logo lockup decorative icons (transparent WebP, brass tone) */
export const HERO_LOGO_ICONS = {
  code: {
    filename: 'icon-code.webp',
    src: `${BASE_URL}images/icon-code.webp`,
  },
  phone: {
    filename: 'icon-phone.webp',
    src: `${BASE_URL}images/icon-phone.webp`,
  },
} as const;

export const HEADER_CONTENT = {
  brandEn: 'BON VOYAGE // ISTANBUL',
  brandSub: 'FIELDWORK EDITION 2027',
  navItems: [
    { label: 'Concept', jp: '思想', href: '#concept' },
    { label: 'Strategy', jp: '二段構え', href: '#strategy' },
    { label: 'Plan', jp: '4つの挑戦', href: '#pillars' },
    { label: 'Experiment', jp: '比較実験', href: '#experiment' },
    { label: 'Schedule', jp: '旅程・出版', href: '#schedule' },
    { label: 'FAQ', jp: '質問', href: '#faq' },
  ],
  ctaLabel: 'この旅行計画に投票する',
} as const;

export const HERO_CONTENT = {
  upperLabel: 'BON VOYAGE PROJECT // ISTANBUL 2027',
  titleLines: ['自作アプリで', '値切りに挑む旅'] as const,
  catchphrase: '事前準備と帰国後の制作で、5泊6日を最大限楽しむ。',
  dateCode: '2027.03.09 TUE — 03.14 SUN',
  locationCode: 'ISTANBUL, TURKEY',
  dateNote: '※ 3月8日（月）出発の可能性あり（5泊6日）',
  primaryCta: 'この旅行計画に投票する',
  consultPrefix: '事前の質問・相談：',
  consultInstagramLabel: 'Instagram DM (@mibuki.takei)',
  consultXLabel: 'X DM (@ponosaurus)',
  coordinates: '41°00′30″N 28°58′06″E',
  editionStamp: 'VOL.01 // GRAND BAZAAR EXPEDITION',
} as const;

export const CONCEPT_CONTENT = {
  code: '01 / CONCEPT',
  heading: '旅を、5泊6日で終わらせない。',
  leadParagraphs: [
    'ただ観光するだけの5泊6日じゃ物足りない。そう思いませんか？',
    '旅の貴重な時間を最大限に活かす鍵は、「旅行前の準備」と「帰国後のアウトプット」にあります。',
    '渡航前にAIを使って値切り交渉アプリを自作し、祝祭のイスタンブールで現地の人々と深く交流。そして帰国後は、開発体験と旅の全記録を同人誌やブログとして形に残します。',
    '美しい思い出も、実践的な経験も、手元に残る成果物も、すべて叶えます。',
  ],
  phases: [
    {
      code: 'PHASE 01',
      period: '1〜2月',
      title: '事前準備（1〜2月）',
      summary: 'AIコーディングで「値切り交渉アプリ」を共同制作',
    },
    {
      code: 'PHASE 02',
      period: '3/9〜14',
      title: '現地渡航（3/9〜14）',
      summary: '砂糖祭の交流＆バザールでのガチ実験',
    },
    {
      code: 'PHASE 03',
      period: '4〜6月',
      title: '帰国後制作（4〜6月）',
      summary: '旅と開発の記録を同人誌・ブログとして公開',
    },
  ],
} as const;

export const STRATEGY_CONTENT = {
  code: '02 / STRATEGY',
  heading: '「砂糖祭」と「バザール再開」を味方につける。',
  intro:
    '2027年3月9日〜11日のイスタンブールは、イスラム教の断食明けを祝う大型祝祭「ラマザン・バイラム（砂糖祭）」の真っ最中。グランドバザールなどの大型市場はすべて休業した状態で旅がスタートします。この特別なカレンダーを逆手にとった、二段構えの計画を用意しました。',
  firstHalf: {
    label: 'FIRST HALF // 03.09 - 03.11',
    badge: 'ラマザン・バイラム（砂糖祭）期間',
    bazaarState: '大型市場：休業',
    title: '砂糖祭の祝祭ムード × インプット＆交流',
    body: '甘いお菓子を贈り合う祝祭の空気を体感しながら、『日/土 お菓子交換外交』や現地学生への交渉術ヒアリング、伝統工房でのプチお仕事体験を実施。後半戦に向けた「リアルな攻略法」を仕上げます。',
    image: IMAGE_ASSETS.strategyFirst,
  },
  secondHalf: {
    label: 'SECOND HALF // 03.12 - 03.13',
    badge: '連休明け・市場一斉再開',
    bazaarState: '大型市場：営業再開',
    title: 'バザール営業再開 × 自作アプリで実践＆検証',
    body: '連休明けで一斉に営業再開するグランドバザール・エジプシャン・バザールへ突入。自作アプリと現地学生直伝のノウハウを武器に、ガチ交渉比較実験に挑みます。',
    image: IMAGE_ASSETS.strategySecond,
  },
} as const;

export const PILLARS_CONTENT = {
  code: '03 / WHAT WE DO',
  heading: 'この旅を彩る、4つの挑戦',
  welcomeBanner: {
    title: '開発未経験でも大歓迎！',
    description: '役割分担しながら進めるため、プログラミング経験は不問です。',
    tags: ['#AI開発', '#現地取材', '#写真・映像', '#デザイン', '#編集・執筆'],
  },
  items: [
    {
      num: '01',
      enLabel: 'AI APP CO-CREATION',
      title: 'AIコーディングで「値切り交渉アプリ」を自作',
      body: '渡航前の1〜2月に、AIを活用して交渉サポート＆記録アプリを共同制作。模擬バザールでのリハーサルも行い、実践的な開発体験を積みます。',
      image: IMAGE_ASSETS.pillarApp,
    },
    {
      num: '02',
      enLabel: 'HALAL SWEETS DIPLOMACY',
      title: '砂糖祭特別企画『日/土 お菓子交換外交』',
      body: 'イスラム文化に配慮したハラル対応・植物性中心の日本菓子（和三盆・抹茶菓子・煎餅など）を持参。トルコのバクラヴァ等と交換し、現地の学生や家族と自然に打ち解けます。',
      image: IMAGE_ASSETS.pillarSweets,
    },
    {
      num: '03',
      enLabel: 'LOCAL STUDENT INTERVIEW',
      title: '現地トルコ学生から「生の交渉術」をヒアリング',
      body: 'アジア側の学生街カドゥキョイで現地学生と交流。ガイドブックには載っていないリアルな言い回し・相場感・絶対に避けるべきマナーを聞き出し、攻略メモ化します。',
      image: IMAGE_ASSETS.pillarInterview,
    },
    {
      num: '04',
      enLabel: 'BAZAAR EXPERIMENT & CRAFT',
      title: 'バザール比較実験＆伝統工房プチお仕事体験',
      body: '再開したバザールでの交渉実験に加え、カラキョイ周辺の伝統工芸工房で製作体験にも挑みます。',
      image: IMAGE_ASSETS.pillarBazaar,
    },
  ],
} as const;

export const EXPERIMENT_CONTENT = {
  code: '04 / THE EXPERIMENT',
  heading: '同一商品・4つの戦略でガチ比較実験',
  description:
    '共通のターゲット商品（チャイグラスセット、ミニモザイクランプ、陶器小皿など）を定め、4つの異なる戦略で別々の店舗へ挑戦。初期提示額からの価格推移・最終割引率・所要時間・店主の反応をすべて記録し、同人誌の目玉コンテンツとしてデータ化します。',
  metrics: ['初期提示額からの価格推移', '最終割引率', '所要時間', '店主の反応・会話ログ'],
  targetItems: ['チャイグラスセット', 'ミニモザイクランプ', '陶器小皿'],
  strategies: [
    {
      code: 'STRATEGY A',
      title: 'リスペクト＆褒めちぎり作戦',
      body: '手仕事やデザインの良さを徹底的に褒め、チャイをご馳走になりながら人情ベースで交渉。',
      focusTag: 'HUMANITY & CHAI',
    },
    {
      code: 'STRATEGY B',
      title: 'まとめ買いコンボ作戦',
      body: 'お土産用に複数点をまとめて購入する前提で、ボリュームディスカウントを狙う。',
      focusTag: 'VOLUME BUNDLE',
    },
    {
      code: 'STRATEGY C',
      title: '相場基準＆笑顔の立ち去りフリ作戦',
      body: '適正相場を軸に誠実に交渉し、折り合わなければ笑顔で感謝を伝えて店を出る姿勢で反応を検証。',
      focusTag: 'BENCHMARK & WALK-AWAY',
    },
    {
      code: 'STRATEGY D',
      title: '現地学生直伝スペシャル作戦',
      body: '旅の前半でトルコ人学生から教わった、最新・ローカル流の秘伝テクニックをそのまま実践。',
      focusTag: 'KADIKÖY INSIDER',
    },
  ],
  mannersHeading: '実験の共通マナー（3箇条）',
  mannersSub: 'FIELDWORK PROTOCOL // RESPECT LOCAL MERCHANTS',
  manners: [
    '値札がある定価販売の店舗では値切りを行わない。',
    '商品をけなす（「安っぽい」「品質が悪い」等）言動は厳禁。',
    '購入する意思がない金額を提示し、合意後に断る行為は行わない。',
  ],
} as const;

export const SCHEDULE_CONTENT = {
  code: '05 / SCHEDULE',
  heading: '5泊6日の旅と、その前後',
  itinerarySubheading: '5泊6日スケジュール（3/9出発モデル）',
  itineraryNote: '※ 航空券の状況等により3月8日（月）出発・5泊6日となる可能性があります。',
  days: [
    {
      dayCode: 'DAY 01',
      dateLabel: '3/9 火',
      phase: 'FIRST HALF',
      isHighlight: false,
      title: '到着＆砂糖祭初日ナイトウォーク',
      description:
        '夕方〜夜に到着。ライトアップされたアヤソフィア周辺で祝祭の賑わいを体感し、トルコ料理で決起集会。',
    },
    {
      dayCode: 'DAY 02',
      dateLabel: '3/10 水',
      phase: 'FIRST HALF',
      isHighlight: false,
      title: 'アジア側潜入＆現地学生ヒアリング',
      description:
        'ボスポラス海峡を連絡船で渡りカドゥキョイへ。『お菓子交換外交』と交渉術インタビューを実施し、路地裏商店でウォームアップ交渉。',
    },
    {
      dayCode: 'DAY 03',
      dateLabel: '3/11 木',
      phase: 'FIRST HALF',
      isHighlight: false,
      title: '伝統工房体験＆新市街アート散策',
      description:
        '午前はカラキョイ周辺の伝統工芸工房で体験。午後はガラタ塔周辺のギャラリーやカフェで交流・取材。',
    },
    {
      dayCode: 'DAY 04',
      dateLabel: '3/12 金',
      phase: 'SECOND HALF',
      isHighlight: true,
      title: '【本番決戦】グランドバザール再開＆班別比較実験',
      description:
        '営業再開したグランドバザールへ突入。自作アプリを駆使して4戦略の比較実験を実施し、夜に全買い物のログを集計・分析。',
    },
    {
      dayCode: 'DAY 05',
      dateLabel: '3/13 土',
      phase: 'SECOND HALF',
      isHighlight: false,
      title: 'エジプシャン・バザール最終交渉＆同人誌編集会議',
      description:
        'スパイスや茶葉の市場で追加検証。夕方はハマム（トルコ式公衆浴場）で疲れを癒やし、夜に同人誌の章立て・担当を決定。',
    },
    {
      dayCode: 'DAY 06',
      dateLabel: '3/14 日',
      phase: 'OUTPUT',
      isHighlight: false,
      title: '帰国＆執筆フェーズ開始',
      description:
        '帰国便の機内から体験記の執筆をスタート。旅の熱量をそのまま制作フェーズへ。',
    },
  ],
  roadmapSubheading: '全体ロードマップ',
  roadmap: [
    {
      period: '2026.12.25',
      text: '渡航メンバー発表',
      isCurrentTrip: false,
    },
    {
      period: '2027.01',
      text: 'キックオフ、役割分担、初心者向けAIコーディングもくもく会、ハラル菓子選定',
      isCurrentTrip: false,
    },
    {
      period: '2027.02',
      text: '交渉アプリ開発、現地学生・工房への事前アポ取り、模擬バザール練習会',
      isCurrentTrip: false,
    },
    {
      period: '2027.03.09–14',
      text: 'イスタンブール渡航（5泊6日）',
      isCurrentTrip: true,
    },
    {
      period: '2027.04',
      text: 'データ図解化、執筆・編集。連絡先を交換した現地学生・店主とのオンラインお披露目打ち上げ',
      isCurrentTrip: false,
    },
    {
      period: '2027.05–06',
      text: '同人誌即売会（技術書典・文学フリマ等）での頒布・ブログ公開',
      isCurrentTrip: false,
    },
  ],
  zineSubheading: '同人誌 構成案（仮）',
  zineCode: 'EDITORIAL ANTHOLOGY // DRAFT TABLE OF CONTENTS',
  zineChapters: [
    {
      chapter: '第1章',
      title: '事前準備＆開発編',
      subtitle: 'AIアプリ開発と模擬バザール実験記',
    },
    {
      chapter: '第2章',
      title: '祝祭と交流編',
      subtitle: '『お菓子交換外交』＆現地学生直伝リアル交渉術まとめ',
    },
    {
      chapter: '第3章',
      title: 'バザール決戦編',
      subtitle: '4戦略比較実験の全記録・価格推移グラフ・ハプニング集',
    },
    {
      chapter: '第4章',
      title: 'アフターストーリー',
      subtitle: '帰国後のオンライン再会＆現地へ冊子を届ける後日談',
    },
  ],
  zineImage: IMAGE_ASSETS.zineMockup,
} as const;

export const FAQ_CONTENT = {
  code: '06 / FAQ',
  heading: 'よくある質問',
  subheading: '参加前の疑問や不安にお答えします。',
  items: [
    {
      num: 'Q1',
      question: 'プログラミングやアプリ開発の経験が全くないのですが、参加できますか？',
      answer:
        '大歓迎です！AIコーディングを使うため初心者でも一緒に開発に関われますし、取材・写真・デザイン・編集など開発以外の役割もたくさんあります。',
    },
    {
      num: 'Q2',
      question: '英語やトルコ語が話せなくても大丈夫ですか？',
      answer:
        '問題ありません。AI翻訳や自作アプリをフル活用する前提の企画ですし、チームで役割分担しながら行動するため語学力に不安がある方でも楽しめます。',
    },
    {
      num: 'Q3',
      question: '帰国後のアウトプット（同人誌やブログ）は必須ですか？忙しくなった場合はどうなりますか？',
      answer:
        'どのような媒体・ボリュームで公開するかは、参加メンバーのスケジュールやキャパシティを見て柔軟に調整する予定です。無理のない範囲で一緒に形にしましょう。',
    },
    {
      num: 'Q4',
      question: '砂糖祭で大型バザールが閉まっている期間は退屈になりませんか？',
      answer:
        'むしろ一番の醍醐味です！街全体がお祝いムードに包まれる特別な時期に、現地学生との交流会や伝統工房での体験、個人商店でのウォームアップなど、前半ならではの濃い企画を詰め込んでいます。',
    },
    {
      num: 'Q5',
      question: '日本から持っていくお菓子は自分で用意する必要がありますか？',
      answer:
        '1〜2月の事前準備期間に、イスラム教の戒律（ハラル）に配慮したお菓子をメンバー全員で選定・手配する予定です。',
    },
    {
      num: 'Q6',
      question: '渡航日程は3月9日出発で確定ですか？',
      answer:
        '航空券の状況等により3月8日（月）出発・5泊6日となる可能性があります。詳細はメンバー決定後に共有・確定します。',
    },
  ],
} as const;

export const FOOTER_CONTENT = {
  code: '07 / VOTE & CONTACT',
  heading: 'イスタンブールでの体験を、一緒に丸ごと楽しみませんか？',
  lead: 'この旅行計画への応援・参加申し込みは、Bon Voyage Project 公式ページからの「投票」で行います。少しでも気になる方・話だけ聞いてみたいという段階の方も大歓迎ですので、Instagram または X のDMよりお気軽にご相談ください。',
  voteButton: 'この旅行計画に投票する',
  consultHeading: 'CONSULTATION DESK // INSTAGRAM & X DM',
  consultNote: '質問・相談窓口（まずは話だけ聞いてみたい方もDMでお気軽にどうぞ）',
  consultInstagramButton: 'InstagramのDMで相談する',
  consultXButton: 'XのDMで相談する',
  mobileConsultShort: 'DMで相談',
  copyright: '© 2026-2027 Bon voyage Project Istanbul Team.',
} as const;

export type NoticeModalType = 'voting' | 'instagram';

export interface NoticeModalSpec {
  badge: string;
  accent: 'crimson' | 'amber';
  title: string;
  paragraphs: readonly string[];
  subNote?: string;
  closeLabel: string;
}

export const POPUP_NOTICES: Record<NoticeModalType, NoticeModalSpec> = {
  voting: {
    badge: 'VOTING NOTICE // BEFORE VOTING PERIOD',
    accent: 'crimson',
    title: '現在はまだ投票期間前です',
    paragraphs: [
      'この旅行計画への投票・申し込みは、Bon Voyage Project 公式の外部サイトにて行われます。',
      '現在はまだ公式の投票ページが公開されていないため、投票期間がスタートし次第、こちらのボタンから投票ページへ進めるようになります。公開まで今しばらくお待ちください！',
    ],
    subNote:
      '※ 企画について事前に聞いてみたいことがある方は、ページ下部の相談窓口（Instagram / X のDM）よりお気軽にご連絡ください。',
    closeLabel: '閉じる',
  },
  instagram: {
    badge: 'CONSULTATION DESK // COMING SOON',
    accent: 'amber',
    title: '相談用アカウントは近日公開予定です',
    paragraphs: [
      '「少し気になる」「まずは話だけ聞いてみたい」といった事前のご質問・ご相談は、SNSのDMにて受け付ける予定です。',
      '現在アカウントを準備中のため、近日中にリンクを設置いたします。もう少々お待ちください！',
    ],
    closeLabel: '閉じる',
  },
} as const;
