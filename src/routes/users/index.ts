import { FastifyPluginAsyncTypebox } from '@fastify/type-provider-typebox'
import { UserContract } from '@/schemas/user/index'
import userService from '@/services/userService'
import { RemoteRecord } from '@/common/remoteRecord'

const users: FastifyPluginAsyncTypebox = async (fastify) => {
  fastify.get('/', {
    schema: UserContract.route.getUsers,
    handler: async (request, reply) => {
      const userList = await userService.getUsers({request, reply})
      return RemoteRecord.success(userList)
    }
  })
}

export default users
