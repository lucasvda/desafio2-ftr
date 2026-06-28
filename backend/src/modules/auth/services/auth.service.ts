import { GraphQLError } from 'graphql'
import { AuthRepository } from '../repositories/auth.repository'
import { hashPassword, comparePassword } from '../../../utils/hash'
import { generateToken } from '../../../utils/jwt'
import { validateRegisterInput, validateLoginInput } from '../validators/auth.validator'
import type { RegisterInput, LoginInput } from '../dto/auth.dto'
import type { AuthResponse } from '../entities/auth.entity'

const authRepository = new AuthRepository()

export class AuthService {
  async register(input: RegisterInput): Promise<AuthResponse> {
    validateRegisterInput(input)

    const existingUser = await authRepository.findUserByEmail(input.email)
    if (existingUser) {
      throw new GraphQLError('E-mail já cadastrado', {
        extensions: { code: 'BAD_USER_INPUT' },
      })
    }

    const hashedPassword = await hashPassword(input.password)
    const user = await authRepository.createUser({
      name: input.name,
      email: input.email,
      password: hashedPassword,
    })

    const token = generateToken(user.id)

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    }
  }

  async login(input: LoginInput): Promise<AuthResponse> {
    validateLoginInput(input)

    const user = await authRepository.findUserByEmail(input.email)
    if (!user) {
      throw new GraphQLError('E-mail ou senha inválidos', {
        extensions: { code: 'UNAUTHENTICATED' },
      })
    }

    const validPassword = await comparePassword(input.password, user.password)
    if (!validPassword) {
      throw new GraphQLError('E-mail ou senha inválidos', {
        extensions: { code: 'UNAUTHENTICATED' },
      })
    }

    const token = generateToken(user.id)

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    }
  }
}
