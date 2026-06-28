import { GraphQLError } from 'graphql'
import { verifyToken } from '../utils/jwt'
import type { GraphQLContext } from '../types/context'

export function extractUserId(req: { headers: { authorization?: string } }): string | null {
  const authHeader = req.headers.authorization
  if (!authHeader) return null

  const token = authHeader.replace('Bearer ', '')
  try {
    const payload = verifyToken(token)
    return payload.userId
  } catch {
    return null
  }
}

export function requireAuth(context: GraphQLContext): string {
  if (!context.userId) {
    throw new GraphQLError('Não autenticado', {
      extensions: { code: 'UNAUTHENTICATED' },
    })
  }
  return context.userId
}
