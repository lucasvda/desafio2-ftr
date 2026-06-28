export interface TransactionEntity {
  id: string
  title: string
  description: string | null
  amount: number
  type: string
  date: Date
  categoryId: string
  userId: string
  createdAt: Date
}
