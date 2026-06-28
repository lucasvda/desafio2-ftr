import { z } from 'zod'

export const transactionSchema = z.object({
  title: z.string().min(2, 'Descrição deve ter no mínimo 2 caracteres'),
  description: z.string().optional(),
  amount: z.number().positive('Valor deve ser maior que zero'),
  type: z.enum(['INCOME', 'EXPENSE']),
  date: z.string().min(1, 'Data é obrigatória'),
  categoryId: z.string().min(1, 'Selecione uma categoria'),
})

export type TransactionFormData = z.infer<typeof transactionSchema>
