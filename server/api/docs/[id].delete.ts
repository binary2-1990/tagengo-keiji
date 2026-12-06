import { and, eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  await useDb(event).delete(schema.docs).where(and(eq(schema.docs.id, getRouterParam(event, 'id')!), eq(schema.docs.userId, user.id)))
  return { ok: true }
})
