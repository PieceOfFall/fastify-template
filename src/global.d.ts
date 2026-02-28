import { FastifyReply, FastifyRequest } from "fastify"

declare global {
  interface ResRecord<T> {
    data: T
    msg: string
    code: number
  }

  interface FastifyApi {
    readonly request: FastifyRequest
    readonly reply: FastifyReply
  }

}

export {}
