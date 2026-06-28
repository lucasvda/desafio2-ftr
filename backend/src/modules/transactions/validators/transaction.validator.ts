import { GraphQLError } from 'graphql'
import type { CreateTransactionInput } from '../dto/transaction.dto'

export function validateCreateTransactionInput(input: CreateTransactionInput): void {
  if (!input.title || input.title.trim().length < 2) {
    throw new GraphQLError('Título deve ter no mínimo 2 caracteres', {
      extensions: { code: 'BAD_USER_INPUT' },
    })
  }

  if (input.amount <= 0) {
    throw new GraphQLError('Valor deve ser maior que zero', {
      extensions: { code: 'BAD_USER_INPUT' },
    })
  }

  if (!['INCOME', 'EXPENSE'].includes(input.type)) {
    throw new GraphQLError('Tipo deve ser INCOME ou EXPENSE', {
      extensions: { code: 'BAD_USER_INPUT' },
    })
  }

  if (!input.date) {
    throw new GraphQLError('Data é obrigatória', {
      extensions: { code: 'BAD_USER_INPUT' },
    })
  }

  if (!input.categoryId) {
    throw new GraphQLError('Categoria é obrigatória', {
      extensions: { code: 'BAD_USER_INPUT' },
    })
  }
}
