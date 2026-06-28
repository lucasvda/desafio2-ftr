export interface AuthUser {
  id: string
  name: string
  email: string
  createdAt: Date
}

export interface AuthResponse {
  token: string
  user: AuthUser
}
