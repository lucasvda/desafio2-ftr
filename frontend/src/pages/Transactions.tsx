import { useState } from 'react'
import { useQuery, useMutation } from '@apollo/client/react'
import { Plus, Search, Trash2, Pencil, ArrowUpCircle, ArrowDownCircle, ChevronLeft, ChevronRight, ReceiptText } from 'lucide-react'
import { Card } from '@/components/Card'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { Select } from '@/components/Select'
import { Badge } from '@/components/Badge'
import { Loading } from '@/components/Loading'
import { EmptyState } from '@/components/EmptyState'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { CategoryIcon } from '@/components/CategoryIcon'
import { TransactionModal } from '@/pages/TransactionModal'
import { useToast } from '@/components/Toast'
import { GET_TRANSACTIONS, DELETE_TRANSACTION, GET_SUMMARY, GET_RECENT_TRANSACTIONS, GET_CATEGORY_SUMMARY } from '@/graphql/transactions'
import { GET_CATEGORIES } from '@/graphql/categories'
import { formatCurrency, formatDate, getMonthName } from '@/utils/format'
import { TRANSACTION_TYPES } from '@/utils/constants'
import type { TransactionList, Transaction, Category } from '@/types'

export function Transactions() {
  const { showToast } = useToast()
  const now = new Date()

  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [month, setMonth] = useState(now.getMonth() + 1)
  const [year, setYear] = useState(now.getFullYear())
  const [page, setPage] = useState(1)
  const [showModal, setShowModal] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const filters = {
    ...(search && { search }),
    ...(typeFilter && { type: typeFilter }),
    ...(categoryFilter && { categoryId: categoryFilter }),
    month,
    year,
  }

  const { data, loading } = useQuery<{ transactions: TransactionList }>(GET_TRANSACTIONS, {
    variables: { filters, page, limit: 10 },
  })

  const { data: categoriesData } = useQuery<{ categories: Category[] }>(GET_CATEGORIES)

  const refetchQueries = [
    { query: GET_TRANSACTIONS, variables: { filters, page, limit: 10 } },
    { query: GET_SUMMARY, variables: { month: now.getMonth() + 1, year: now.getFullYear() } },
    { query: GET_RECENT_TRANSACTIONS, variables: { limit: 5 } },
    { query: GET_CATEGORY_SUMMARY },
  ]

  const [deleteTransaction, { loading: deleting }] = useMutation(DELETE_TRANSACTION, { refetchQueries })

  const categoryOptions = [
    { label: 'Todas', value: '' },
    ...(categoriesData?.categories || []).map((cat) => ({ label: cat.name, value: cat.id })),
  ]

  const months = Array.from({ length: 12 }, (_, i) => ({
    label: `${getMonthName(i + 1)} / ${year}`,
    value: String(i + 1),
  }))

  async function handleDelete() {
    if (!deletingId) return
    try {
      await deleteTransaction({ variables: { id: deletingId } })
      showToast('Transação excluída com sucesso!', 'success')
      setDeletingId(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao excluir transação'
      showToast(message, 'error')
    }
  }

  function handleEdit(transaction: Transaction) {
    setEditingTransaction(transaction)
    setShowModal(true)
  }

  function handleCloseModal() {
    setShowModal(false)
    setEditingTransaction(null)
  }

  const transactions = data?.transactions.transactions || []
  const totalPages = data?.transactions.totalPages || 1
  const total = data?.transactions.total || 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transações</h1>
          <p className="text-sm text-gray-500 mt-1">Gerencie todas as suas transações financeiras</p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus size={16} className="mr-2" />
          Nova transação
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Input
            label="Buscar"
            placeholder="Buscar por descrição"
            icon={<Search size={16} />}
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          />
          <Select
            label="Tipo"
            options={TRANSACTION_TYPES}
            value={typeFilter}
            onChange={(e) => { setTypeFilter(e.target.value); setPage(1) }}
          />
          <Select
            label="Categoria"
            options={categoryOptions}
            value={categoryFilter}
            onChange={(e) => { setCategoryFilter(e.target.value); setPage(1) }}
          />
          <Select
            label="Período"
            options={months}
            value={String(month)}
            onChange={(e) => { setMonth(Number(e.target.value)); setPage(1) }}
          />
        </div>
      </Card>

      {/* Table */}
      {loading ? (
        <Loading size="lg" className="py-20" />
      ) : transactions.length === 0 ? (
        <Card>
          <EmptyState
            icon={<ReceiptText size={48} />}
            title="Nenhuma transação encontrada"
            description="Crie sua primeira transação para começar a controlar suas finanças."
            action={
              <Button onClick={() => setShowModal(true)}>
                <Plus size={16} className="mr-2" />
                Nova transação
              </Button>
            }
          />
        </Card>
      ) : (
        <Card noPadding>
          <div className="overflow-x-auto">
            <table className="w-full min-w-175">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-6 py-3">Descrição</th>
                  <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-4 py-3 whitespace-nowrap">Data</th>
                  <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-4 py-3 whitespace-nowrap">Categoria</th>
                  <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-4 py-3 whitespace-nowrap">Tipo</th>
                  <th className="text-right text-xs font-medium text-gray-400 uppercase tracking-wider px-4 py-3 whitespace-nowrap">Valor</th>
                  <th className="text-right text-xs font-medium text-gray-400 uppercase tracking-wider px-6 py-3 whitespace-nowrap">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {transactions.map((t) => (
                  <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                          <CategoryIcon icon={t.category.icon} color={t.category.color} size={16} />
                        </div>
                        <span className="text-sm font-medium text-gray-900 whitespace-nowrap">{t.title}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap">{formatDate(t.date)}</td>
                    <td className="px-4 py-4">
                      <Badge label={t.category.name} color={t.category.color} />
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        {t.type === 'INCOME' ? (
                          <ArrowUpCircle size={14} className="text-primary-500" />
                        ) : (
                          <ArrowDownCircle size={14} className="text-danger-500" />
                        )}
                        <span className={`text-xs font-medium ${t.type === 'INCOME' ? 'text-primary-600' : 'text-danger-500'}`}>
                          {t.type === 'INCOME' ? 'Entrada' : 'Saída'}
                        </span>
                      </div>
                    </td>
                    <td className={`px-4 py-4 text-sm font-semibold text-right whitespace-nowrap ${t.type === 'INCOME' ? 'text-primary-600' : 'text-danger-500'}`}>
                      {t.type === 'INCOME' ? '+' : '-'} {formatCurrency(t.amount)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setDeletingId(t.id)} className="p-1.5 text-gray-400 hover:text-danger-500 transition-colors cursor-pointer">
                          <Trash2 size={16} />
                        </button>
                        <button onClick={() => handleEdit(t)} className="p-1.5 text-gray-400 hover:text-primary-700 transition-colors cursor-pointer">
                          <Pencil size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
            <span className="text-sm text-gray-500 whitespace-nowrap">
              {((page - 1) * 10) + 1} a {Math.min(page * 10, total)} | {total} resultados
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-1.5 rounded text-gray-400 hover:text-gray-600 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft size={18} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 rounded text-sm font-medium cursor-pointer ${
                    p === page
                      ? 'bg-primary-700 text-white'
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-1.5 rounded text-gray-400 hover:text-gray-600 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </Card>
      )}

      <TransactionModal
        isOpen={showModal}
        onClose={handleCloseModal}
        transaction={editingTransaction}
      />

      <ConfirmDialog
        isOpen={!!deletingId}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDelete}
        title="Excluir transação"
        message="Tem certeza que deseja excluir esta transação? Esta ação não pode ser desfeita."
        isLoading={deleting}
      />
    </div>
  )
}
