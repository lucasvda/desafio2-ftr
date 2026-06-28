import { GraphQLError } from 'graphql'
import type { CreateCategoryInput } from '../dto/category.dto'

export function validateCreateCategoryInput(input: CreateCategoryInput): void {
  if (!input.name || input.name.trim().length < 2) {
    throw new GraphQLError('Nome da categoria deve ter no mínimo 2 caracteres', {
      extensions: { code: 'BAD_USER_INPUT' },
    })
  }

  if (!input.color) {
    throw new GraphQLError('Cor é obrigatória', {
      extensions: { code: 'BAD_USER_INPUT' },
    })
  }
}
