import { defineConfig } from 'drizzle-kit'
import dotenv from 'dotenv'

dotenv.config()

const url = process.env['DATABASE_URL'] as string

export default defineConfig({
	out: './migrations',
	schema: './src/db/schema.ts',
	breakpoints: false,
	dialect: 'postgresql',
	dbCredentials: { url },
})
