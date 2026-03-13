import type { User } from '@/schemas/user/index'

class UserService {
  private readonly users: User[] = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' },
    { id: 3, name: 'Peter Jones', email: 'peter.jones@example.com' }
  ]

  async getUsers({ request }: FastifyApi): Promise<User[]> {
    // request context is always available in route handlers
    // can be used for logging, tracing, or authorization
    void request // placeholder to avoid unused variable warning
    
    return this.users
  }
}

export default new UserService()
