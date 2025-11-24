import * as z from 'zod'

export const productSch = z.object({
	id: z.int(),
	name: z.string().min(1).max(255),
	description: z.string().max(255),
	price: z.string(), // NUMERIC z.number().min(0).max(999999999999.99),
})

export const productCreateSch = productSch.omit({ id: true })

export type ProductCreateBody = z.infer<typeof productCreateSch>
