import { gql } from '@apollo/client/core'

export const TRANSACTION_FRAGMENT = gql`
  fragment TransactionFields on Transaction {
    id
    title
    description
    amount
    type
    date
    categoryId
    category {
      id
      name
      color
      icon
    }
    userId
    createdAt
  }
`

export const GET_TRANSACTIONS = gql`
  ${TRANSACTION_FRAGMENT}
  query GetTransactions($filters: TransactionFilters, $page: Int, $limit: Int) {
    transactions(filters: $filters, page: $page, limit: $limit) {
      transactions {
        ...TransactionFields
      }
      total
      page
      totalPages
    }
  }
`

export const GET_SUMMARY = gql`
  query GetSummary($month: Int!, $year: Int!) {
    summary(month: $month, year: $year) {
      balance
      income
      expense
    }
  }
`

export const GET_RECENT_TRANSACTIONS = gql`
  ${TRANSACTION_FRAGMENT}
  query GetRecentTransactions($limit: Int) {
    recentTransactions(limit: $limit) {
      ...TransactionFields
    }
  }
`

export const GET_CATEGORY_SUMMARY = gql`
  query GetCategorySummary {
    categorySummary {
      id
      name
      color
      icon
      transactionCount
      totalAmount
    }
  }
`

export const CREATE_TRANSACTION = gql`
  ${TRANSACTION_FRAGMENT}
  mutation CreateTransaction($input: CreateTransactionInput!) {
    createTransaction(input: $input) {
      ...TransactionFields
    }
  }
`

export const UPDATE_TRANSACTION = gql`
  ${TRANSACTION_FRAGMENT}
  mutation UpdateTransaction($id: ID!, $input: UpdateTransactionInput!) {
    updateTransaction(id: $id, input: $input) {
      ...TransactionFields
    }
  }
`

export const DELETE_TRANSACTION = gql`
  mutation DeleteTransaction($id: ID!) {
    deleteTransaction(id: $id)
  }
`
