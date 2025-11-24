import {
	pgTable,
	date,
	timestamp,
	integer,
	numeric,
	text,
	json,
} from 'drizzle-orm/pg-core'

const PRICE = { precision: 12, scale: 2 }

const TIMESTAMPS = {
	createdAt: timestamp('created_at').defaultNow(),
	updatedAt: timestamp('updated_at')
		.defaultNow()
		.$onUpdate(() => new Date()),
}

export const customer = pgTable('customer', {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: text().notNull().unique(),
	email: text().notNull(),
	...TIMESTAMPS,
})

export const product = pgTable('product', {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: text().notNull().unique(),
	description: text().notNull().default(''),
	price: numeric({ precision: 12, scale: 2 }).notNull(),
	...TIMESTAMPS,
})

export const order = pgTable('order', {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	customerId: integer('customer_id')
		.notNull()
		.references(() => customer.id, { onDelete: 'cascade' }),
	total: numeric(PRICE).notNull(),
	dateCreated: date('date_created').notNull(),
	dateDue: date('date_created').notNull(),
	...TIMESTAMPS,
})

export const orderLine = pgTable('order_line', {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	orderId: integer('order_id')
		.notNull()
		.references(() => order.id, { onDelete: 'cascade' }),
	productId: integer('product_id')
		.notNull()
		.references(() => product.id, { onDelete: 'cascade' }),
	quantity: integer().notNull(),
	price: numeric(PRICE).notNull(),
	...TIMESTAMPS,
})

export const session = pgTable('session', {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	json: json().$type<{ foo: string }>(),
	...TIMESTAMPS,
})
