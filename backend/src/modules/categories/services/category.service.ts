import { GraphQLError } from 'graphql'
import { CategoryRepository } from '../repositories/category.repository'
import { validateCreateCategoryInput } from '../validators/category.validator'
import type { CreateCategoryInput, UpdateCategoryInput } from '../dto/category.dto'

const categoryRepository = new CategoryRepository()

export class CategoryService {
  async findAll(userId: string) {
    const categories = await categoryRepository.findAllByUser(userId)
    return categories.map((cat) => ({
      ...cat,
      transactionCount: cat._count.transactions,
    }))
  }

  async findById(id: string, userId: string) {
    const category = await categoryRepository.findById(id)
    if (!category || category.userId !== userId) {
      throw new GraphQLError('Categoria não encontrada', {
        extensions: { code: 'NOT_FOUND' },
      })
    }
    return { ...category, transactionCount: category._count.transactions }
  }

  async create(userId: string, input: CreateCategoryInput) {
    validateCreateCategoryInput(input)
    const category = await categoryRepository.create(userId, input)
    return { ...category, transactionCount: category._count.transactions }
  }

  async update(id: string, userId: string, input: UpdateCategoryInput) {
    await this.findById(id, userId)
    const category = await categoryRepository.update(id, input)
    return { ...category, transactionCount: category._count.transactions }
  }

  async delete(id: string, userId: string) {
    await this.findById(id, userId)
    await categoryRepository.delete(id)
    return true
  }
}
