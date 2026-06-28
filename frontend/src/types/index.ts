export interface User {
  id: string
  name: string
  email: string
  createdAt: string
}

export interface AuthResponse {
  token: string
  user: User
}

export interface Category {
  id: string
  name: string
  color: string
  icon: string | null
  userId: string
  transactionCount: number
  createdAt: string
}

export interface Transaction {
  id: string
  title: string
  description: string | null
  amount: number
  type: 'INCOME' | 'EXPENSE'
  date: string
  categoryId: string
  category: Category
  userId: string
  createdAt: string
}

export interface TransactionList {
  transactions: Transaction[]
  total: number
  page: number
  totalPages: number
}

export interface Summary {
  balance: number
  income: number
  expense: number
}

export interface CategorySummary {
  id: string
  name: string
  color: string
  icon: string | null
  transactionCount: number
  totalAmount: number
}
