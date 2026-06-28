import { GraphQLError } from 'graphql'
import { TransactionRepository } from '../repositories/transaction.repository'
import { validateCreateTransactionInput } from '../validators/transaction.validator'
import type { CreateTransactionInput, UpdateTransactionInput, TransactionFilters } from '../dto/transaction.dto'

const transactionRepository = new TransactionRepository()

export class TransactionService {
  async findAll(userId: string, filters: TransactionFilters, page: number = 1, limit: number = 10) {
    const { transactions, total } = await transactionRepository.findAllByUser(userId, filters, page, limit)

    return {
      transactions,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    }
  }

  async findById(id: string, userId: string) {
    const transaction = await transactionRepository.findById(id)
    if (!transaction || transaction.userId !== userId) {
      throw new GraphQLError('Transação não encontrada', {
        extensions: { code: 'NOT_FOUND' },
      })
    }
    return transaction
  }

  async create(userId: string, input: CreateTransactionInput) {
    validateCreateTransactionInput(input)
    return transactionRepository.create(userId, input)
  }

  async update(id: string, userId: string, input: UpdateTransactionInput) {
    await this.findById(id, userId)
    return transactionRepository.update(id, input)
  }

  async delete(id: string, userId: string) {
    await this.findById(id, userId)
    await transactionRepository.delete(id)
    return true
  }

  async getSummary(userId: string, month: number, year: number) {
    return transactionRepository.getSummary(userId, month, year)
  }

  async getRecent(userId: string, limit: number = 5) {
    return transactionRepository.getRecent(userId, limit)
  }

  async getCategorySummary(userId: string) {
    return transactionRepository.getCategorySummary(userId)
  }
}
