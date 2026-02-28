import fp from 'fastify-plugin'
import { registerExceptionHandlers } from '@/exception'

export default fp(async (fastify) => {
  registerExceptionHandlers(fastify)
})
