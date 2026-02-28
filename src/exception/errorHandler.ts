import { FastifyError, FastifyReply, FastifyRequest } from 'fastify'
import { RemoteRecord } from '@/common/remoteRecord'

const getStatusCode = (error: FastifyError): number => {
  if (typeof error.statusCode === 'number' && error.statusCode > 0) {
    return error.statusCode
  }
  return 500
}

export const handleError = (
  error: FastifyError,
  _request: FastifyRequest,
  reply: FastifyReply
): void => {
  const statusCode = getStatusCode(error)

  if (error.validation) {
    reply.code(400).send(RemoteRecord.fail(400, 'Request validation failed', error.validation))
    return
  }

  reply.code(statusCode).send(RemoteRecord.fail(statusCode, error.message || 'Internal Server Error'))
}
