import { z } from 'zod'
import { LANG_CODES, MAX_LANGS } from '~~/shared/langs'

const Body = z
  .object({
    text: z.string().trim().max(3000, '3,000文字以内にしてください').optional(),
    image: z
      .object({ mediaType: z.enum(['image/jpeg', 'image/png', 'image/webp']), data: z.string().max(4_000_000, '画像が大きすぎます') })
      .optional(),
    kind: z.enum(['notice', 'steps']),
    langs: z.array(z.enum(LANG_CODES)).min(1, '言語を1つ以上選んでください').max(MAX_LANGS, `言語は${MAX_LANGS}つまでです`),
  })
  .refine((b) => (b.text && b.text.length >= 2) || b.image, { message: '文章を入力するか、写真を選んでください' })

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const body = await readValidatedBody(event, Body.parse)
  await consumeUsage(event, user)
  const content = await makeDoc(event, body)
  const id = newId()
  await useDb(event).insert(schema.docs).values({ id, userId: user.id, createdAt: new Date(), kind: body.kind, title: content.title, content })
  return { id }
})
