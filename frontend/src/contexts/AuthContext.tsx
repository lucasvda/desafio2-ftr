import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import { useApolloClient } from '@apollo/client/react'
import type { User } from '@/types'

interface AuthContextData {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (token: string, user: User) => void
  logout: () => void
  updateUser: (user: User) => void
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData)

const STORAGE_TOKEN_KEY = 'financy_token'
const STORAGE_USER_KEY = 'financy_user'

export function AuthProvider({ children }: { children: ReactNode }) {
  const client = useApolloClient()
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(STORAGE_TOKEN_KEY))
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem(STORAGE_USER_KEY)
    return stored ? JSON.parse(stored) : null
  })

  const login = useCallback((newToken: string, newUser: User) => {
    localStorage.setItem(STORAGE_TOKEN_KEY, newToken)
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(newUser))
    setToken(newToken)
    setUser(newUser)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_TOKEN_KEY)
    localStorage.removeItem(STORAGE_USER_KEY)
    setToken(null)
    setUser(null)
    client.resetStore()
  }, [client])

  const updateUser = useCallback((updatedUser: User) => {
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(updatedUser))
    setUser(updatedUser)
  }, [])

  useEffect(() => {
    if (token && !user) {
      logout()
    }
  }, [token, user, logout])

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!token, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
