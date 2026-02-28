import { Static } from '@fastify/type-provider-typebox'
import { buildResRecordSchema } from '@/schemas/common/response'
import { userEntitySchema, userListSchema } from './schema'

const listResSchema = buildResRecordSchema(userListSchema)

export const UserContract = {
  model: {
    entity: userEntitySchema,
    list: userListSchema
  },
  route: {
    getUsers: {
      tags: ['users'],
      response: {
        200: listResSchema
      }
    }
  }
} as const

export type User = Static<typeof userEntitySchema>
