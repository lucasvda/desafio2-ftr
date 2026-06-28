export interface CreateTransactionInput {
  title: string
  description?: string
  amount: number
  type: string
  date: string
  categoryId: string
}

export interface UpdateTransactionInput {
  title?: string
  description?: string
  amount?: number
  type?: string
  date?: string
  categoryId?: string
}

export interface TransactionFilters {
  type?: string
  categoryId?: string
  month?: number
  year?: number
  search?: string
}
