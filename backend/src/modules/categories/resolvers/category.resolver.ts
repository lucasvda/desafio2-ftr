import { requireAuth } from '../../../middlewares/auth'
import { CategoryService } from '../services/category.service'
import type { GraphQLContext } from '../../../types/context'
import type { CreateCategoryInput, UpdateCategoryInput } from '../dto/category.dto'

const categoryService = new CategoryService()

export const categoryResolvers = {
  Query: {
    categories: (_: unknown, __: unknown, context: GraphQLContext) => {
      const userId = requireAuth(context)
      return categoryService.findAll(userId)
    },
    category: (_: unknown, { id }: { id: string }, context: GraphQLContext) => {
      const userId = requireAuth(context)
      return categoryService.findById(id, userId)
    },
  },
  Mutation: {
    createCategory: (_: unknown, { input }: { input: CreateCategoryInput }, context: GraphQLContext) => {
      const userId = requireAuth(context)
      return categoryService.create(userId, input)
    },
    updateCategory: (_: unknown, { id, input }: { id: string; input: UpdateCategoryInput }, context: GraphQLContext) => {
      const userId = requireAuth(context)
      return categoryService.update(id, userId, input)
    },
    deleteCategory: (_: unknown, { id }: { id: string }, context: GraphQLContext) => {
      const userId = requireAuth(context)
      return categoryService.delete(id, userId)
    },
  },
}
