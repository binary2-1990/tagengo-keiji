import { desc, eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  return useDb(event)
    .select({ id: schema.docs.id, createdAt: schema.docs.createdAt, title: schema.docs.title, kind: schema.docs.kind })
    .from(schema.docs)
    .where(eq(schema.docs.userId, user.id))
    .orderBy(desc(schema.docs.createdAt))
    .limit(100)
})
