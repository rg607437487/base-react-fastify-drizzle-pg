import { type FastifyInstance } from 'fastify'
import {
	productListHandler,
	productCreateHandler,
	productReadHandler,
	productDeleteHandler,
} from './handler.ts'
import { productCreateSch } from './schema.ts'
import * as z from 'zod'

const productCreateOpts = {
	schema: {
		body: z.toJSONSchema(productCreateSch, { target: 'draft-7' }),
	},
}

const productReadOpts = {
	schema: {
		params: {
			type: 'object',
			properties: {
				id: { type: 'number' },
			},
		},
	},
}

export const productRouter = (f: FastifyInstance) => {
	f.get('/', productListHandler)

	f.post('/', productCreateOpts, productCreateHandler)

	f.get('/:id', productReadOpts, productReadHandler)

	f.delete('/:id', productReadOpts, productDeleteHandler)
}
