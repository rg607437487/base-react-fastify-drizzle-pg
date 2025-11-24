import { eq } from 'drizzle-orm'
import { db } from '#root/db/index.ts'
import { product } from '#root/db/schema.ts'

export const listProduct = async () => {
	return await db.select().from(product)
}

export const createProduct = async (data: typeof product.$inferInsert) => {
	const arr = await db.insert(product).values(data).returning()
	return arr[0]
}

export const readProduct = async (id: number) => {
	const arr = await db.select().from(product).where(eq(product.id, id))
	return arr[0]
}

// TODO update

export const deleteProduct = async (id: number) => {
	const arr = await db.delete(product).where(eq(product.id, id)).returning()
	return arr[0]
}
