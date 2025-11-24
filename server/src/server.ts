import Fastify from 'fastify'
import env from '@fastify/env'
import dotenv from 'dotenv'
import { createLogger, type Level } from '#root/util/logger.ts'
import { productRouter } from '#root/api/product/router.ts'

dotenv.config({ quiet: true })

const level = process.env['PINO_LOG_LEVEL'] as Level
const isDev = process.env['NODE_ENV'] === 'development'
const logger = createLogger({ level, isDev })

export { logger }

export const createServer = async () => {
	const fastify = Fastify({
		loggerInstance: logger,
	})

	await fastify.register(env, options)

	fastify.get('/ping', (request, reply) => {
		reply.send({ message: 'pong' })
	})

	fastify.register(productRouter, { prefix: '/api/product' })

	return fastify
}

const optionsSch = {
	type: 'object',
	required: ['PORT', 'DATABASE_URL'],
	properties: {
		PORT: {
			type: 'string',
			default: 3000,
		},
		DATABASE_URL: {
			type: 'string',
		},
		PINO_LOG_LEVEL: {
			type: 'string',
			default: 'error',
		},
		NODE_ENV: {
			type: 'string',
			default: 'production',
		},
	},
}

const options = {
	schema: optionsSch,
	dotenv: true,
}

declare module 'fastify' {
	interface FastifyInstance {
		config: {
			PORT: string
			DATABASE_URL: string
			PINO_LOG_LEVEL: string
			NODE_ENV: string
		}
	}
}
