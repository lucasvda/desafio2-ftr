import { gql } from '@apollo/client/core'

export const CATEGORY_FRAGMENT = gql`
  fragment CategoryFields on Category {
    id
    name
    color
    icon
    userId
    transactionCount
    createdAt
  }
`

export const GET_CATEGORIES = gql`
  ${CATEGORY_FRAGMENT}
  query GetCategories {
    categories {
      ...CategoryFields
    }
  }
`

export const CREATE_CATEGORY = gql`
  ${CATEGORY_FRAGMENT}
  mutation CreateCategory($input: CreateCategoryInput!) {
    createCategory(input: $input) {
      ...CategoryFields
    }
  }
`

export const UPDATE_CATEGORY = gql`
  ${CATEGORY_FRAGMENT}
  mutation UpdateCategory($id: ID!, $input: UpdateCategoryInput!) {
    updateCategory(id: $id, input: $input) {
      ...CategoryFields
    }
  }
`

export const DELETE_CATEGORY = gql`
  mutation DeleteCategory($id: ID!) {
    deleteCategory(id: $id)
  }
`
