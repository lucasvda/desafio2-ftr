import { AuthService } from '../services/auth.service'
import type { RegisterInput, LoginInput } from '../dto/auth.dto'

const authService = new AuthService()

export const authResolvers = {
  Mutation: {
    register: (_: unknown, { input }: { input: RegisterInput }) => {
      return authService.register(input)
    },
    login: (_: unknown, { input }: { input: LoginInput }) => {
      return authService.login(input)
    },
  },
}
