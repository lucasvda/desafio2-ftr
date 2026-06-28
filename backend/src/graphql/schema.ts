import { makeExecutableSchema } from '@graphql-tools/schema'
import { mergeTypeDefs, mergeResolvers } from '@graphql-tools/merge'
import gql from 'graphql-tag'
import { authTypeDefs } from '../modules/auth/schemas/auth.schema'
import { userTypeDefs } from '../modules/users/schemas/user.schema'
import { categoryTypeDefs } from '../modules/categories/schemas/category.schema'
import { transactionTypeDefs } from '../modules/transactions/schemas/transaction.schema'
import { authResolvers } from '../modules/auth/resolvers/auth.resolver'
import { userResolvers } from '../modules/users/resolvers/user.resolver'
import { categoryResolvers } from '../modules/categories/resolvers/category.resolver'
import { transactionResolvers } from '../modules/transactions/resolvers/transaction.resolver'

const baseTypeDefs = gql`
  type Query {
    _empty: String
  }

  type Mutation {
    _empty: String
  }
`

const typeDefs = mergeTypeDefs([
  baseTypeDefs,
  authTypeDefs,
  userTypeDefs,
  categoryTypeDefs,
  transactionTypeDefs,
])

const resolvers = mergeResolvers([
  authResolvers,
  userResolvers,
  categoryResolvers,
  transactionResolvers,
])

export const schema = makeExecutableSchema({ typeDefs, resolvers })
