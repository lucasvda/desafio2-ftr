import { AuthService } from '../services/auth.service'
import { toISOString } from '../../../shared/date'
import type { RegisterInput, LoginInput } from '../dto/auth.dto'

const authService = new AuthService()

export const authResolvers = {
  User: {
    createdAt: (parent: { createdAt: unknown }) => toISOString(parent.createdAt),
  },
  Mutation: {
    register: (_: unknown, { input }: { input: RegisterInput }) => {
      return authService.register(input)
    },
    login: (_: unknown, { input }: { input: LoginInput }) => {
      return authService.login(input)
    },
  },
}
