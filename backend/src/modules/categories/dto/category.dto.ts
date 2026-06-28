export interface CreateCategoryInput {
  name: string
  color: string
  icon?: string
}

export interface UpdateCategoryInput {
  name?: string
  color?: string
  icon?: string
}
