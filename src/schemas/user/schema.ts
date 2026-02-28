import { Type } from "@fastify/type-provider-typebox";

export const userEntitySchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1 }),
    name: Type.String({ minLength: 1 }),
    email: Type.String({ format: "email" }),
  },
  { additionalProperties: false }
);
export const userListSchema = Type.Array(userEntitySchema)
