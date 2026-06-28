import dotenv from 'dotenv'

dotenv.config()

export const env = {
  jwtSecret: process.env.JWT_SECRET || 'default-secret',
  databaseUrl: process.env.DATABASE_URL || 'file:./dev.db',
  port: Number(process.env.PORT) || 4000,
}
