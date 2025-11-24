import { type FastifyRequest } from 'fastify'
import { listProduct, createProduct, readProduct, deleteProduct } from './sql.ts'
import { type ProductCreateBody } from './schema.ts'

export async function productListHandler(r: FastifyRequest) {
	const data = await listProduct()

	return { data }
}

export async function productCreateHandler(
	r: FastifyRequest<{ Body: ProductCreateBody }>,
) {
	const data = await createProduct(r.body)

	return { data }
}

export async function productReadHandler(r: FastifyRequest<{ Params: { id: number } }>) {
	const data = await readProduct(r.params.id)

	return { data }
}

export async function productDeleteHandler(
	r: FastifyRequest<{ Params: { id: number } }>,
) {
	const data = await deleteProduct(r.params.id)

	return { data }
}
