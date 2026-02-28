import { Type, type TSchema } from '@fastify/type-provider-typebox'

export const buildResRecordSchema = <T extends TSchema>(dataSchema: T) =>
  Type.Object({
    code: Type.Integer(),
    msg: Type.String(),
    data: dataSchema
  }, {
    additionalProperties: false
  })
