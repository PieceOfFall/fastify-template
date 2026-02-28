import fp from 'fastify-plugin'
import fastifyRequestContext, { requestContext } from '@fastify/request-context'

export type AppRequestContext = {
  requestId: string
}

export default fp(async (fastify) => {
  fastify.register(fastifyRequestContext, {
    defaultStoreValues: (request) => ({
      requestId: request.id,
    })
  })
})

export const getRequestContext = (): AppRequestContext | undefined =>
  requestContext.getStore() as AppRequestContext | undefined
