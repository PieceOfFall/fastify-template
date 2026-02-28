import { FastifyInstance } from 'fastify'
import { handleError } from './errorHandler'

export const registerExceptionHandlers = (fastify: FastifyInstance): void => {
  fastify.setErrorHandler(handleError)
}
