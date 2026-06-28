import { GraphQLError } from 'graphql'
import type { RegisterInput, LoginInput } from '../dto/auth.dto'

export function validateRegisterInput(input: RegisterInput): void {
  if (!input.name || input.name.trim().length < 2) {
    throw new GraphQLError('Nome deve ter no mínimo 2 caracteres', {
      extensions: { code: 'BAD_USER_INPUT' },
    })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!input.email || !emailRegex.test(input.email)) {
    throw new GraphQLError('E-mail inválido', {
      extensions: { code: 'BAD_USER_INPUT' },
    })
  }

  if (!input.password || input.password.length < 8) {
    throw new GraphQLError('Senha deve ter no mínimo 8 caracteres', {
      extensions: { code: 'BAD_USER_INPUT' },
    })
  }
}

export function validateLoginInput(input: LoginInput): void {
  if (!input.email) {
    throw new GraphQLError('E-mail é obrigatório', {
      extensions: { code: 'BAD_USER_INPUT' },
    })
  }

  if (!input.password) {
    throw new GraphQLError('Senha é obrigatória', {
      extensions: { code: 'BAD_USER_INPUT' },
    })
  }
}
