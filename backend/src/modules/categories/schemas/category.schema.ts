import gql from 'graphql-tag'

export const categoryTypeDefs = gql`
  type Category {
    id: ID!
    name: String!
    color: String!
    icon: String
    userId: String!
    transactionCount: Int!
    createdAt: String!
  }

  input CreateCategoryInput {
    name: String!
    color: String!
    icon: String
  }

  input UpdateCategoryInput {
    name: String
    color: String
    icon: String
  }

  extend type Query {
    categories: [Category!]!
    category(id: ID!): Category!
  }

  extend type Mutation {
    createCategory(input: CreateCategoryInput!): Category!
    updateCategory(id: ID!, input: UpdateCategoryInput!): Category!
    deleteCategory(id: ID!): Boolean!
  }
`
