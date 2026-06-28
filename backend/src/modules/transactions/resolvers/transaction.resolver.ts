import { requireAuth } from '../../../middlewares/auth'
import { TransactionService } from '../services/transaction.service'
import { toISOString } from '../../../shared/date'
import type { GraphQLContext } from '../../../types/context'
import type { CreateTransactionInput, UpdateTransactionInput, TransactionFilters } from '../dto/transaction.dto'

const transactionService = new TransactionService()

interface TransactionArgs {
  filters?: TransactionFilters
  page?: number
  limit?: number
}

export const transactionResolvers = {
  Transaction: {
    date: (parent: { date: unknown }) => toISOString(parent.date),
    createdAt: (parent: { createdAt: unknown }) => toISOString(parent.createdAt),
  },
  Query: {
    transactions: (_: unknown, args: TransactionArgs, context: GraphQLContext) => {
      const userId = requireAuth(context)
      return transactionService.findAll(userId, args.filters || {}, args.page || 1, args.limit || 10)
    },
    transaction: (_: unknown, { id }: { id: string }, context: GraphQLContext) => {
      const userId = requireAuth(context)
      return transactionService.findById(id, userId)
    },
    summary: (_: unknown, { month, year }: { month: number; year: number }, context: GraphQLContext) => {
      const userId = requireAuth(context)
      return transactionService.getSummary(userId, month, year)
    },
    recentTransactions: (_: unknown, { limit }: { limit?: number }, context: GraphQLContext) => {
      const userId = requireAuth(context)
      return transactionService.getRecent(userId, limit || 5)
    },
    categorySummary: (_: unknown, __: unknown, context: GraphQLContext) => {
      const userId = requireAuth(context)
      return transactionService.getCategorySummary(userId)
    },
  },
  Mutation: {
    createTransaction: (_: unknown, { input }: { input: CreateTransactionInput }, context: GraphQLContext) => {
      const userId = requireAuth(context)
      return transactionService.create(userId, input)
    },
    updateTransaction: (_: unknown, { id, input }: { id: string; input: UpdateTransactionInput }, context: GraphQLContext) => {
      const userId = requireAuth(context)
      return transactionService.update(id, userId, input)
    },
    deleteTransaction: (_: unknown, { id }: { id: string }, context: GraphQLContext) => {
      const userId = requireAuth(context)
      return transactionService.delete(id, userId)
    },
  },
}
