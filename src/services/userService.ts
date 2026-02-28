import type { User } from '@/schemas/user/index'
import { httpErrors } from '@fastify/sensible'

class UserService {
  private readonly users: User[] = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' },
    { id: 3, name: 'Peter Jones', email: 'peter.jones@example.com' }
  ]

  async getUsers({ request }: FastifyApi): Promise<User[]> {
    
    if(!request) {
      throw httpErrors.badRequest('测试异常')
    }

    return this.users
  }
}

export default new UserService()
