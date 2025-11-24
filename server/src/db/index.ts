import { Pool } from 'pg'
import { drizzle } from 'drizzle-orm/node-postgres'
import dotenv from 'dotenv'

dotenv.config({ quiet: true })

const connectionString = process.env['DATABASE_URL']

const pool = new Pool({
	connectionString,
	ssl: true,
})

export const db = drizzle(pool)
