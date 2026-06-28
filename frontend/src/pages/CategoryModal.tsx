import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@apollo/client/react'
import { Modal } from '@/components/Modal'
import { Input } from '@/components/Input'
import { Button } from '@/components/Button'
import { CategoryIcon } from '@/components/CategoryIcon'
import { useToast } from '@/components/Toast'
import { categorySchema, type CategoryFormData } from '@/schemas/category.schema'
import { CREATE_CATEGORY, UPDATE_CATEGORY, GET_CATEGORIES } from '@/graphql/categories'
import { GET_CATEGORY_SUMMARY } from '@/graphql/transactions'
import { CATEGORY_COLORS, CATEGORY_ICONS } from '@/utils/constants'
import type { Category } from '@/types'
import clsx from 'clsx'

interface CategoryModalProps {
  isOpen: boolean
  onClose: () => void
  category?: Category | null
}

export function CategoryModal({ isOpen, onClose, category }: CategoryModalProps) {
  const { showToast } = useToast()
  const isEditing = !!category

  const refetchQueries = [
    { query: GET_CATEGORIES },
    { query: GET_CATEGORY_SUMMARY },
  ]

  const [createCategory, { loading: creating }] = useMutation(CREATE_CATEGORY, { refetchQueries })
  const [updateCategory, { loading: updating }] = useMutation(UPDATE_CATEGORY, { refetchQueries })

  const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      color: CATEGORY_COLORS[0].value,
    },
  })

  const selectedColor = watch('color')
  const selectedIcon = watch('icon')

  useEffect(() => {
    if (isOpen) {
      if (category) {
        reset({
          name: category.name,
          color: category.color,
          icon: category.icon || '',
        })
      } else {
        reset({ name: '', description: '', color: CATEGORY_COLORS[0].value, icon: '' })
      }
    }
  }, [isOpen, category, reset])

  async function onSubmit(data: CategoryFormData) {
    try {
      const input = { name: data.name, color: data.color, icon: data.icon || null }
      if (isEditing) {
        await updateCategory({ variables: { id: category.id, input } })
        showToast('Categoria atualizada com sucesso!', 'success')
      } else {
        await createCategory({ variables: { input } })
        showToast('Categoria criada com sucesso!', 'success')
      }
      onClose()
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao salvar categoria'
      showToast(message, 'error')
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Editar categoria' : 'Nova categoria'}
      subtitle="Organize suas transações com categorias"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input
          label="Título"
          placeholder="Ex. Alimentação"
          error={errors.name?.message}
          {...register('name')}
        />

        <div>
          <Input
            label="Descrição"
            placeholder="Descrição da categoria"
            {...register('description')}
          />
          <p className="mt-1 text-xs text-gray-400">Opcional</p>
        </div>

        {/* Icon Picker — Figma: 9 columns grid */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ícone</label>
          <div className="grid grid-cols-9 gap-2">
            {CATEGORY_ICONS.map((icon) => (
              <button
                key={icon}
                type="button"
                onClick={() => setValue('icon', icon)}
                className={clsx(
                  'aspect-square rounded-lg flex items-center justify-center transition-all cursor-pointer',
                  selectedIcon === icon
                    ? 'bg-gray-200 ring-2 ring-primary-500'
                    : 'bg-gray-50 hover:bg-gray-100',
                )}
              >
                <CategoryIcon icon={icon} color={selectedIcon === icon ? selectedColor : '#6b7280'} size={16} />
              </button>
            ))}
          </div>
        </div>

        {/* Color Picker — Figma: row of circles */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Cor</label>
          <div className="flex gap-2.5">
            {CATEGORY_COLORS.map((color) => (
              <button
                key={color.value}
                type="button"
                onClick={() => setValue('color', color.value)}
                className={clsx(
                  'w-9 h-9 rounded-full cursor-pointer transition-all',
                  selectedColor === color.value && 'ring-2 ring-offset-2 ring-gray-400',
                )}
                style={{ backgroundColor: color.value }}
              />
            ))}
          </div>
          {errors.color && <p className="mt-1 text-xs text-danger-500">{errors.color.message}</p>}
        </div>

        <Button type="submit" fullWidth size="lg" isLoading={creating || updating}>
          Salvar
        </Button>
      </form>
    </Modal>
  )
}
