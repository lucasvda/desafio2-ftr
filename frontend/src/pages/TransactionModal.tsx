import { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery } from '@apollo/client/react'
import { Modal } from '@/components/Modal'
import { Input } from '@/components/Input'
import { Select } from '@/components/Select'
import { Button } from '@/components/Button'
import { useToast } from '@/components/Toast'
import { transactionSchema, type TransactionFormData } from '@/schemas/transaction.schema'
import { CREATE_TRANSACTION, UPDATE_TRANSACTION, GET_TRANSACTIONS, GET_SUMMARY, GET_RECENT_TRANSACTIONS, GET_CATEGORY_SUMMARY } from '@/graphql/transactions'
import { GET_CATEGORIES } from '@/graphql/categories'
import type { Transaction, Category } from '@/types'
import clsx from 'clsx'

interface TransactionModalProps {
  isOpen: boolean
  onClose: () => void
  transaction?: Transaction | null
}

export function TransactionModal({ isOpen, onClose, transaction }: TransactionModalProps) {
  const { showToast } = useToast()
  const isEditing = !!transaction

  const { data: categoriesData } = useQuery<{ categories: Category[] }>(GET_CATEGORIES)

  const refetchQueries = [
    { query: GET_TRANSACTIONS },
    { query: GET_SUMMARY, variables: { month: new Date().getMonth() + 1, year: new Date().getFullYear() } },
    { query: GET_RECENT_TRANSACTIONS, variables: { limit: 5 } },
    { query: GET_CATEGORY_SUMMARY },
  ]

  const [createTransaction, { loading: creating }] = useMutation(CREATE_TRANSACTION, { refetchQueries })
  const [updateTransaction, { loading: updating }] = useMutation(UPDATE_TRANSACTION, { refetchQueries })

  const { register, handleSubmit, control, reset, watch, setValue, formState: { errors } } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      type: 'EXPENSE',
      amount: 0,
    },
  })

  const selectedType = watch('type')

  useEffect(() => {
    if (isOpen) {
      if (transaction) {
        reset({
          title: transaction.title,
          description: transaction.description || '',
          amount: transaction.amount,
          type: transaction.type,
          date: transaction.date.split('T')[0],
          categoryId: transaction.categoryId,
        })
      } else {
        reset({ type: 'EXPENSE', amount: 0, title: '', description: '', date: '', categoryId: '' })
      }
    }
  }, [isOpen, transaction, reset])

  const categoryOptions = (categoriesData?.categories || []).map((cat) => ({
    label: cat.name,
    value: cat.id,
  }))

  async function onSubmit(data: TransactionFormData) {
    try {
      if (isEditing) {
        await updateTransaction({ variables: { id: transaction.id, input: data } })
        showToast('Transação atualizada com sucesso!', 'success')
      } else {
        await createTransaction({ variables: { input: data } })
        showToast('Transação criada com sucesso!', 'success')
      }
      onClose()
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao salvar transação'
      showToast(message, 'error')
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Editar transação' : 'Nova transação'}
      subtitle="Registre sua despesa ou receita"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Type Toggle — matching Figma: rounded border, selected has bg */}
        <div className="grid grid-cols-2 rounded-lg border border-gray-200 overflow-hidden">
          <button
            type="button"
            onClick={() => setValue('type', 'EXPENSE')}
            className={clsx(
              'py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer border-r border-gray-200',
              selectedType === 'EXPENSE'
                ? 'bg-gray-100 text-gray-900'
                : 'bg-white text-gray-500 hover:bg-gray-50',
            )}
          >
            <span className="w-2 h-2 rounded-full bg-danger-500" />
            Despesa
          </button>
          <button
            type="button"
            onClick={() => setValue('type', 'INCOME')}
            className={clsx(
              'py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer',
              selectedType === 'INCOME'
                ? 'bg-gray-100 text-gray-900'
                : 'bg-white text-gray-500 hover:bg-gray-50',
            )}
          >
            <span className="w-2 h-2 rounded-full bg-primary-500" />
            Receita
          </button>
        </div>

        <Input
          label="Descrição"
          placeholder="Ex. Almoço no restaurante"
          error={errors.title?.message}
          {...register('title')}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Data"
            type="date"
            error={errors.date?.message}
            {...register('date')}
          />
          <Controller
            name="amount"
            control={control}
            render={({ field }) => (
              <Input
                label="Valor"
                type="number"
                step="0.01"
                min="0"
                placeholder="R$ 0,00"
                error={errors.amount?.message}
                value={field.value || ''}
                onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
              />
            )}
          />
        </div>

        <Select
          label="Categoria"
          options={categoryOptions}
          placeholder="Selecione"
          error={errors.categoryId?.message}
          {...register('categoryId')}
        />

        <Button type="submit" fullWidth size="lg" isLoading={creating || updating}>
          Salvar
        </Button>
      </form>
    </Modal>
  )
}
