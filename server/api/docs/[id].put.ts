import { and, eq } from 'drizzle-orm'
import { z } from 'zod'
import { LANG_CODES } from '~~/shared/langs'

/** 手直し（AIは使わないので回数を消費しない） */
const Body = z.object({
  title: z.string().max(200),
  easyTitle: z.string().max(400),
  items: z.array(z.object({ ja: z.string().max(1000), easy: z.string().max(2000) })).max(12),
  translations: z.array(z.object({ lang: z.enum(LANG_CODES), title: z.string().max(400), items: z.array(z.string().max(2000)).max(12) })).max(3),
})

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const content = await readValidatedBody(event, Body.parse)
  await useDb(event)
    .update(schema.docs)
    .set({ title: content.title, content })
    .where(and(eq(schema.docs.id, getRouterParam(event, 'id')!), eq(schema.docs.userId, user.id)))
  return { ok: true }
})
