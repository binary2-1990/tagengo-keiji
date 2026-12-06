import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod'
import type { H3Event } from 'h3'
import { z } from 'zod'
import { LANG_CODES, langOf, type DocContent, type DocKind, type LangCode } from '~~/shared/langs'

const Schema = z.object({
  title: z.string().describe('元の掲示物の日本語タイトル。なければ内容から短く付ける'),
  easyTitle: z.string().describe('タイトルのやさしい日本語版。漢字には {漢字|かんじ} 形式でふりがなを付ける'),
  items: z
    .array(
      z.object({
        ja: z.string().describe('元の日本語の1項目（1文〜2文）'),
        easy: z.string().describe('やさしい日本語版。文は短く、です・ます調、分かち書き（文節ごとに半角スペース）。漢字には必ず {漢字|かんじ} 形式でふりがな'),
      }),
    )
    .describe('掲示の本文を、意味のまとまりごとに最大12項目に分けたもの'),
  translations: z.array(
    z.object({
      lang: z.enum(LANG_CODES),
      title: z.string(),
      items: z.array(z.string()).describe('items と同じ順番・同じ数の翻訳'),
    }),
  ),
})

const SYSTEM = `あなたは日本の職場で働く外国人スタッフ向けの掲示物を作る編集者です。
入力（日本語の文章、または貼り紙・手順書の写真）から、次の3つを作ります。
1. 元の日本語を、意味のまとまりごとの短い項目に分ける（写真の場合は文字を正確に読み取る）
2. 各項目の「やさしい日本語」版：
   - 1文を短く、です・ます調。二重否定・敬語・カタカナ語の多用を避ける
   - 文節ごとに半角スペースで区切る
   - 漢字には必ず {漢字|かんじ} の形式でふりがなを付ける（例：{安全靴|あんぜんぐつ}を はきます）
   - 数字・時間・場所・禁止事項など、安全に関わる情報は省略しない
3. 指定された言語への翻訳：職場の掲示として自然な、短く明確な表現にする。命令・禁止は誤解のない強さで書く
画像に掲示物以外（人の顔など）が写っていても無視する。読み取れない部分は推測で補わず、その項目を省く。`

export interface ImageInput {
  mediaType: 'image/jpeg' | 'image/png' | 'image/webp'
  data: string
}

export async function makeDoc(
  event: H3Event,
  input: { text?: string; image?: ImageInput; kind: DocKind; langs: LangCode[] },
): Promise<DocContent> {
  if (import.meta.dev && !useRuntimeConfig(event).anthropicApiKey) return devSample(input)
  const langList = input.langs.map((c) => `${c}（${langOf(c)?.ja}）`).join('、')
  const res = await callAi(() =>
    useAnthropic(event).beta.messages.parse({
      model: MODEL,
      max_tokens: 16000,
      system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
      output_config: { format: betaZodOutputFormat(Schema), effort: 'medium' },
      messages: [
        {
          role: 'user',
          content: [
            ...(input.image ? [{ type: 'image' as const, source: { type: 'base64' as const, media_type: input.image.mediaType, data: input.image.data } }] : []),
            {
              type: 'text' as const,
              text: `# 種類\n${input.kind === 'steps' ? '作業手順・ルール（番号付きで掲示する）' : '貼り紙・お知らせ'}\n# 翻訳する言語\n${langList}\n${
                input.text ? `\n# 本文\n<source>\n${input.text}\n</source>` : '\n本文は画像から読み取ってください。'
              }`,
            },
          ],
        },
      ],
      ...FALLBACK,
    }),
  )
  if (res.stop_reason === 'refusal' || !res.parsed_output) {
    throw createError({ statusCode: 422, message: 'この内容は作成できませんでした。文章を見直して再度お試しください。' })
  }
  const out = res.parsed_output
  if (!out.items.length) throw createError({ statusCode: 422, message: '文字を読み取れませんでした。明るい場所で正面から撮り直すか、文章を貼り付けてください。' })
  const n = out.items.length
  return {
    ...out,
    items: out.items.slice(0, 12),
    // 指定外の言語や項目数のずれは捨てる
    translations: input.langs
      .map((lang) => out.translations.find((t) => t.lang === lang))
      .filter((t): t is NonNullable<typeof t> => !!t)
      .map((t) => ({ ...t, items: Array.from({ length: Math.min(n, 12) }, (_, i) => t.items[i] ?? '') })),
  }
}

/** 開発用（APIキーなし）：画面確認のための見本 */
function devSample(input: { text?: string; langs: LangCode[] }): DocContent {
  const lines = (input.text || '（画像の文字はAPIキー設定後に読み取られます）').split(/\n+/).map((s) => s.trim()).filter(Boolean).slice(0, 12)
  return {
    title: lines[0]!.slice(0, 30),
    easyTitle: `【{開発|かいはつ}モード】${lines[0]!.slice(0, 30)}`,
    items: lines.map((ja) => ({ ja, easy: `${ja}（{本番|ほんばん}では やさしい {日本語|にほんご}に なります）` })),
    translations: input.langs.map((lang) => ({ lang, title: `[${lang}] ${lines[0]!.slice(0, 30)}`, items: lines.map((l) => `[${lang}] ${l}`) })),
  }
}
