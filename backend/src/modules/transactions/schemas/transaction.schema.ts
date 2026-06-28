import gql from 'graphql-tag'

export const transactionTypeDefs = gql`
  type Transaction {
    id: ID!
    title: String!
    description: String
    amount: Float!
    type: String!
    date: String!
    categoryId: String!
    category: Category!
    userId: String!
    createdAt: String!
  }

  type TransactionList {
    transactions: [Transaction!]!
    total: Int!
    page: Int!
    totalPages: Int!
  }

  type Summary {
    balance: Float!
    income: Float!
    expense: Float!
  }

  type CategorySummary {
    id: ID!
    name: String!
    color: String!
    icon: String
    transactionCount: Int!
    totalAmount: Float!
  }

  input CreateTransactionInput {
    title: String!
    description: String
    amount: Float!
    type: String!
    date: String!
    categoryId: String!
  }

  input UpdateTransactionInput {
    title: String
    description: String
    amount: Float
    type: String
    date: String
    categoryId: String
  }

  input TransactionFilters {
    type: String
    categoryId: String
    month: Int
    year: Int
    search: String
  }

  extend type Query {
    transactions(filters: TransactionFilters, page: Int, limit: Int): TransactionList!
    transaction(id: ID!): Transaction!
    summary(month: Int!, year: Int!): Summary!
    recentTransactions(limit: Int): [Transaction!]!
    categorySummary: [CategorySummary!]!
  }

  extend type Mutation {
    createTransaction(input: CreateTransactionInput!): Transaction!
    updateTransaction(id: ID!, input: UpdateTransactionInput!): Transaction!
    deleteTransaction(id: ID!): Boolean!
  }
`
