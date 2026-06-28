import { prisma } from '../../../database/prisma'
import type { CreateTransactionInput, UpdateTransactionInput, TransactionFilters } from '../dto/transaction.dto'

export class TransactionRepository {
  async findAllByUser(userId: string, filters: TransactionFilters, page: number, limit: number) {
    const where: Record<string, unknown> = { userId }

    if (filters.type) {
      where.type = filters.type
    }

    if (filters.categoryId) {
      where.categoryId = filters.categoryId
    }

    if (filters.search) {
      where.title = { contains: filters.search }
    }

    if (filters.month && filters.year) {
      const startDate = new Date(filters.year, filters.month - 1, 1)
      const endDate = new Date(filters.year, filters.month, 0, 23, 59, 59)
      where.date = { gte: startDate, lte: endDate }
    }

    const [transactions, total] = await Promise.all([
      prisma.transaction.findMany({
        where,
        include: { category: true },
        orderBy: { date: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.transaction.count({ where }),
    ])

    return { transactions, total }
  }

  async findById(id: string) {
    return prisma.transaction.findUnique({
      where: { id },
      include: { category: true },
    })
  }

  async create(userId: string, data: CreateTransactionInput) {
    return prisma.transaction.create({
      data: {
        title: data.title,
        description: data.description,
        amount: data.amount,
        type: data.type,
        date: new Date(data.date),
        categoryId: data.categoryId,
        userId,
      },
      include: { category: true },
    })
  }

  async update(id: string, data: UpdateTransactionInput) {
    const updateData: Record<string, unknown> = {}
    if (data.title !== undefined) updateData.title = data.title
    if (data.description !== undefined) updateData.description = data.description
    if (data.amount !== undefined) updateData.amount = data.amount
    if (data.type !== undefined) updateData.type = data.type
    if (data.date !== undefined) updateData.date = new Date(data.date)
    if (data.categoryId !== undefined) updateData.categoryId = data.categoryId

    return prisma.transaction.update({
      where: { id },
      data: updateData,
      include: { category: true },
    })
  }

  async delete(id: string) {
    return prisma.transaction.delete({ where: { id } })
  }

  async getSummary(userId: string, month: number, year: number) {
    const startDate = new Date(year, month - 1, 1)
    const endDate = new Date(year, month, 0, 23, 59, 59)

    const [income, expense, total] = await Promise.all([
      prisma.transaction.aggregate({
        where: { userId, type: 'INCOME', date: { gte: startDate, lte: endDate } },
        _sum: { amount: true },
      }),
      prisma.transaction.aggregate({
        where: { userId, type: 'EXPENSE', date: { gte: startDate, lte: endDate } },
        _sum: { amount: true },
      }),
      prisma.transaction.aggregate({
        where: { userId },
        _sum: { amount: true },
      }),
    ])

    const totalIncome = income._sum.amount || 0
    const totalExpense = expense._sum.amount || 0

    const allTransactions = await prisma.transaction.findMany({
      where: { userId },
      select: { type: true, amount: true },
    })

    const balance = allTransactions.reduce((acc, t) => {
      return t.type === 'INCOME' ? acc + t.amount : acc - t.amount
    }, 0)

    return {
      balance,
      income: totalIncome,
      expense: totalExpense,
    }
  }

  async getRecent(userId: string, limit: number) {
    return prisma.transaction.findMany({
      where: { userId },
      include: { category: true },
      orderBy: { date: 'desc' },
      take: limit,
    })
  }

  async getCategorySummary(userId: string) {
    const categories = await prisma.category.findMany({
      where: { userId },
      include: {
        transactions: {
          select: { amount: true, type: true },
        },
        _count: { select: { transactions: true } },
      },
    })

    return categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      color: cat.color,
      icon: cat.icon,
      transactionCount: cat._count.transactions,
      totalAmount: cat.transactions.reduce((sum, t) => sum + t.amount, 0),
    }))
  }
}
