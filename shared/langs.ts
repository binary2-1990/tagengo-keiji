/** 対応言語（やさしい日本語は常に入る） */
export const LANGS = [
  { code: 'vi', ja: 'ベトナム語', native: 'Tiếng Việt' },
  { code: 'en', ja: '英語', native: 'English' },
  { code: 'id', ja: 'インドネシア語', native: 'Bahasa Indonesia' },
  { code: 'zh-Hans', ja: '中国語（簡体字）', native: '简体中文' },
  { code: 'zh-Hant', ja: '中国語（繁体字）', native: '繁體中文' },
  { code: 'ne', ja: 'ネパール語', native: 'नेपाली' },
  { code: 'my', ja: 'ミャンマー語', native: 'မြန်မာ' },
  { code: 'tl', ja: 'タガログ語', native: 'Tagalog' },
  { code: 'pt', ja: 'ポルトガル語', native: 'Português' },
  { code: 'es', ja: 'スペイン語', native: 'Español' },
  { code: 'th', ja: 'タイ語', native: 'ภาษาไทย' },
  { code: 'ko', ja: '韓国語', native: '한국어' },
] as const

export type LangCode = (typeof LANGS)[number]['code']
export const LANG_CODES = LANGS.map((l) => l.code) as [LangCode, ...LangCode[]]
export const langOf = (code: string) => LANGS.find((l) => l.code === code)
export const MAX_LANGS = 3

export type DocKind = 'notice' | 'steps'
export const KIND_LABEL: Record<DocKind, string> = { notice: '貼り紙・お知らせ', steps: '作業手順・ルール（番号付き）' }

export interface DocContent {
  /** 元の日本語のタイトル */
  title: string
  /** やさしい日本語のタイトル（{漢字|かんじ} 形式のルビ付き） */
  easyTitle: string
  /** 項目ごとの元の日本語と、やさしい日本語（ルビ付き） */
  items: { ja: string; easy: string }[]
  translations: { lang: LangCode; title: string; items: string[] }[]
}
