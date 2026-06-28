import express from 'express'
import cors from 'cors'
import { ApolloServer } from '@apollo/server'
import { expressMiddleware } from '@apollo/server/express4'
import { schema } from './graphql/schema'
import { extractUserId } from './middlewares/auth'
import { env } from './config/env'
import type { GraphQLContext } from './types/context'

async function bootstrap() {
  const app = express()

  const server = new ApolloServer<GraphQLContext>({ schema })

  await server.start()

  app.use(
    '/graphql',
    cors<cors.CorsRequest>({
      origin: '*',
      credentials: true,
    }),
    express.json(),
    expressMiddleware(server, {
      context: async ({ req }): Promise<GraphQLContext> => {
        const userId = extractUserId(req)
        return { userId }
      },
    }),
  )

  app.listen(env.port, () => {
    console.log(`Server running at http://localhost:${env.port}/graphql`)
  })
}

bootstrap()
