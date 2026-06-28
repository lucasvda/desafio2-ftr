import { useState, useMemo } from 'react'
import { useQuery, useMutation } from '@apollo/client/react'
import { Plus, Trash2, Pencil, Tag, TrendingUp, LayoutGrid } from 'lucide-react'
import { Card } from '@/components/Card'
import { Button } from '@/components/Button'
import { Badge } from '@/components/Badge'
import { Loading } from '@/components/Loading'
import { EmptyState } from '@/components/EmptyState'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { CategoryIcon } from '@/components/CategoryIcon'
import { CategoryModal } from '@/pages/CategoryModal'
import { useToast } from '@/components/Toast'
import { GET_CATEGORIES, DELETE_CATEGORY } from '@/graphql/categories'
import { GET_CATEGORY_SUMMARY } from '@/graphql/transactions'
import type { Category } from '@/types'

export function Categories() {
  const { showToast } = useToast()
  const [showModal, setShowModal] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const { data, loading } = useQuery<{ categories: Category[] }>(GET_CATEGORIES)
  const [deleteCategory, { loading: deleting }] = useMutation(DELETE_CATEGORY, {
    refetchQueries: [{ query: GET_CATEGORIES }, { query: GET_CATEGORY_SUMMARY }],
  })

  const categories = data?.categories || []

  const totalTransactions = useMemo(
    () => categories.reduce((sum, cat) => sum + cat.transactionCount, 0),
    [categories],
  )

  const mostUsed = useMemo(
    () => categories.reduce((max, cat) => (cat.transactionCount > (max?.transactionCount || 0) ? cat : max), categories[0]),
    [categories],
  )

  async function handleDelete() {
    if (!deletingId) return
    try {
      await deleteCategory({ variables: { id: deletingId } })
      showToast('Categoria excluída com sucesso!', 'success')
      setDeletingId(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao excluir categoria'
      showToast(message, 'error')
    }
  }

  function handleEdit(category: Category) {
    setEditingCategory(category)
    setShowModal(true)
  }

  function handleCloseModal() {
    setShowModal(false)
    setEditingCategory(null)
  }

  if (loading) return <Loading size="lg" className="py-20" />

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categorias</h1>
          <p className="text-sm text-gray-500 mt-1">Organize suas transações por categorias</p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus size={16} className="mr-2" />
          Nova categoria
        </Button>
      </div>

      {/* Stats Cards — matching Figma: icon left, big number, label below */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center gap-4">
            <Tag size={28} className="text-gray-400 shrink-0" />
            <div>
              <p className="text-3xl font-bold text-gray-900">{categories.length}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Total de Categorias</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-4">
            <TrendingUp size={28} className="text-gray-400 shrink-0" />
            <div>
              <p className="text-3xl font-bold text-gray-900">{totalTransactions}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Total de Transações</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-4">
            {mostUsed ? (
              <CategoryIcon icon={mostUsed.icon} color={mostUsed.color} size={28} />
            ) : (
              <Tag size={28} className="text-gray-400" />
            )}
            <div>
              <p className="text-2xl font-bold text-gray-900 truncate">{mostUsed?.name || '-'}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Categoria Mais Utilizada</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Category Grid */}
      {categories.length === 0 ? (
        <Card>
          <EmptyState
            icon={<LayoutGrid size={48} />}
            title="Nenhuma categoria criada"
            description="Crie categorias para organizar suas transações."
            action={
              <Button onClick={() => setShowModal(true)}>
                <Plus size={16} className="mr-2" />
                Nova categoria
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Card key={cat.id}>
              {/* Top row: icon + action buttons */}
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${cat.color}15` }}
                >
                  <CategoryIcon icon={cat.icon} color={cat.color} size={20} />
                </div>
                <div className="flex items-center gap-0.5">
                  <button
                    onClick={() => setDeletingId(cat.id)}
                    className="p-1.5 text-gray-400 hover:text-danger-500 transition-colors cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                  <button
                    onClick={() => handleEdit(cat)}
                    className="p-1.5 text-gray-400 hover:text-primary-700 transition-colors cursor-pointer"
                  >
                    <Pencil size={14} />
                  </button>
                </div>
              </div>

              {/* Name */}
              <h3 className="text-sm font-semibold text-gray-900">{cat.name}</h3>

              {/* Bottom row: badge + count */}
              <div className="flex items-center justify-between mt-4">
                <Badge label={cat.name} color={cat.color} />
                <span className="text-xs text-gray-400 whitespace-nowrap">
                  {cat.transactionCount} {cat.transactionCount === 1 ? 'item' : 'itens'}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}

      <CategoryModal
        isOpen={showModal}
        onClose={handleCloseModal}
        category={editingCategory}
      />

      <ConfirmDialog
        isOpen={!!deletingId}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDelete}
        title="Excluir categoria"
        message="Tem certeza que deseja excluir esta categoria? Todas as transações associadas também serão removidas."
        isLoading={deleting}
      />
    </div>
  )
}
