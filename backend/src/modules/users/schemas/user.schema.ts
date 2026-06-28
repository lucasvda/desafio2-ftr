import gql from 'graphql-tag'

export const userTypeDefs = gql`
  input UpdateUserInput {
    name: String!
  }

  extend type Query {
    me: User!
  }

  extend type Mutation {
    updateUser(input: UpdateUserInput!): User!
  }
`
