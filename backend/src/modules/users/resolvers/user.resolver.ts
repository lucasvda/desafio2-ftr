import { requireAuth } from '../../../middlewares/auth'
import { UserService } from '../services/user.service'
import type { GraphQLContext } from '../../../types/context'
import type { UpdateUserInput } from '../dto/user.dto'

const userService = new UserService()

export const userResolvers = {
  Query: {
    me: (_: unknown, __: unknown, context: GraphQLContext) => {
      const userId = requireAuth(context)
      return userService.getProfile(userId)
    },
  },
  Mutation: {
    updateUser: (_: unknown, { input }: { input: UpdateUserInput }, context: GraphQLContext) => {
      const userId = requireAuth(context)
      return userService.updateProfile(userId, input)
    },
  },
}
