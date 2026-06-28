import { GraphQLError } from 'graphql'
import { UserRepository } from '../repositories/user.repository'
import type { UpdateUserInput } from '../dto/user.dto'
import type { UserProfile } from '../entities/user.entity'

const userRepository = new UserRepository()

export class UserService {
  async getProfile(userId: string): Promise<UserProfile> {
    const user = await userRepository.findById(userId)
    if (!user) {
      throw new GraphQLError('Usuário não encontrado', {
        extensions: { code: 'NOT_FOUND' },
      })
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    }
  }

  async updateProfile(userId: string, input: UpdateUserInput): Promise<UserProfile> {
    if (!input.name || input.name.trim().length < 2) {
      throw new GraphQLError('Nome deve ter no mínimo 2 caracteres', {
        extensions: { code: 'BAD_USER_INPUT' },
      })
    }

    const user = await userRepository.update(userId, { name: input.name.trim() })

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    }
  }
}
