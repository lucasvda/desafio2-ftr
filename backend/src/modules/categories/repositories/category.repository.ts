import { prisma } from '../../../database/prisma'
import type { CreateCategoryInput, UpdateCategoryInput } from '../dto/category.dto'

export class CategoryRepository {
  async findAllByUser(userId: string) {
    return prisma.category.findMany({
      where: { userId },
      include: { _count: { select: { transactions: true } } },
      orderBy: { createdAt: 'desc' },
    })
  }

  async findById(id: string) {
    return prisma.category.findUnique({
      where: { id },
      include: { _count: { select: { transactions: true } } },
    })
  }

  async create(userId: string, data: CreateCategoryInput) {
    return prisma.category.create({
      data: { ...data, userId },
      include: { _count: { select: { transactions: true } } },
    })
  }

  async update(id: string, data: UpdateCategoryInput) {
    return prisma.category.update({
      where: { id },
      data,
      include: { _count: { select: { transactions: true } } },
    })
  }

  async delete(id: string) {
    return prisma.category.delete({ where: { id } })
  }
}
