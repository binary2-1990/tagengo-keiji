/** サービスごとに変える設定はここに集約する */
export const SITE = {
  /** 計測・識別用のID（リポジトリ名と同じ） */
  id: 'tagengo-keiji',
  name: 'やさしい掲示',
  shortName: 'やさしい掲示',
  description: '職場の貼り紙や作業手順を撮影するだけで、ルビ付きの「やさしい日本語」とベトナム語・英語など母語を並べたA4の掲示物を作ります。外国人スタッフのいる工場・倉庫・介護・飲食の現場向け。',
  priceMonthly: 980,
  priceYearly: 9800,
  /** 1か月あたりの作成回数（無料・有料） */
  limits: { free: 2, paid: 30 },
  serviceSummary:
    '本サービスは、利用者が入力した日本語の文章または画像から、AIにより、ふりがな付きのやさしい日本語と外国語訳を並べた掲示物を作成する機能を提供するものです。',
  disclaimer:
    'AIによる翻訳・やさしい日本語への言い換えには誤りが含まれる可能性があります。特に安全・衛生・法令に関わる掲示は、利用者が内容を確認し、必要に応じて母語話者や専門家の確認を受けたうえで使用してください。',
  extraTokushoho: [] as [string, string][],
  dataHandling: 'アップロードされた画像はAIでの読み取りにのみ使い、保存しません。作成した掲示物の文章は、管理画面から削除するまで保存します。',
} as const

export const yen = (n: number) => `${n.toLocaleString('ja-JP')}円`
export const priceLabel = `月額${yen(SITE.priceMonthly)}（税込）／年額${yen(SITE.priceYearly)}（税込）`
