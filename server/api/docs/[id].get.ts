import { and, eq } from 'drizzle-orm'
import type { DocContent } from '~~/shared/langs'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const row = await useDb(event).query.docs.findFirst({
    where: and(eq(schema.docs.id, getRouterParam(event, 'id')!), eq(schema.docs.userId, user.id)),
  })
  if (!row) throw createError({ statusCode: 404, message: '見つかりません' })
  return { ...row, content: row.content as DocContent }
})
