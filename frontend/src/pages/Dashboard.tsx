import { useState } from 'react'
import { useQuery } from '@apollo/client/react'
import { Link } from 'react-router-dom'
import { Wallet, TrendingUp, TrendingDown, Plus, ChevronRight, ArrowUpCircle, ArrowDownCircle } from 'lucide-react'
import { Card } from '@/components/Card'
import { Badge } from '@/components/Badge'
import { Loading } from '@/components/Loading'
import { CategoryIcon } from '@/components/CategoryIcon'
import { TransactionModal } from '@/pages/TransactionModal'
import { GET_SUMMARY, GET_RECENT_TRANSACTIONS, GET_CATEGORY_SUMMARY } from '@/graphql/transactions'
import { formatCurrency, formatDate } from '@/utils/format'
import type { Transaction, CategorySummary, Summary } from '@/types'

export function Dashboard() {
  const [showTransactionModal, setShowTransactionModal] = useState(false)
  const now = new Date()
  const month = now.getMonth() + 1
  const year = now.getFullYear()

  const { data: summaryData, loading: summaryLoading } = useQuery<{ summary: Summary }>(GET_SUMMARY, {
    variables: { month, year },
  })

  const { data: recentData, loading: recentLoading } = useQuery<{ recentTransactions: Transaction[] }>(
    GET_RECENT_TRANSACTIONS,
    { variables: { limit: 5 } },
  )

  const { data: catSummaryData, loading: catLoading } = useQuery<{ categorySummary: CategorySummary[] }>(
    GET_CATEGORY_SUMMARY,
  )

  const loading = summaryLoading || recentLoading || catLoading
  if (loading) return <Loading size="lg" className="py-20" />

  const summary = summaryData?.summary
  const recentTransactions = recentData?.recentTransactions || []
  const categorySummary = catSummaryData?.categorySummary || []

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center gap-2 text-gray-500 text-xs font-medium uppercase tracking-wider mb-3">
            <Wallet size={16} />
            Saldo Total
          </div>
          <p className="text-3xl font-bold text-gray-900">{formatCurrency(summary?.balance || 0)}</p>
        </Card>
        <Card>
          <div className="flex items-center gap-2 text-primary-600 text-xs font-medium uppercase tracking-wider mb-3">
            <TrendingUp size={16} />
            Receitas do Mês
          </div>
          <p className="text-3xl font-bold text-gray-900">{formatCurrency(summary?.income || 0)}</p>
        </Card>
        <Card>
          <div className="flex items-center gap-2 text-danger-500 text-xs font-medium uppercase tracking-wider mb-3">
            <TrendingDown size={16} />
            Despesas do Mês
          </div>
          <p className="text-3xl font-bold text-gray-900">{formatCurrency(summary?.expense || 0)}</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Transactions */}
        <div className="lg:col-span-2">
          <Card noPadding>
            <div className="flex items-center justify-between px-6 pt-6 pb-4">
              <h2 className="text-xs font-medium uppercase tracking-wider text-gray-500">Transações Recentes</h2>
              <Link to="/transactions" className="text-sm text-primary-700 hover:text-primary-800 font-medium inline-flex items-center gap-1">
                Ver todas <ChevronRight size={16} />
              </Link>
            </div>
            <div className="divide-y divide-gray-100">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center px-6 py-4 gap-4">
                  {/* Left: icon + text */}
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                      <CategoryIcon icon={transaction.category.icon} color={transaction.category.color} size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{transaction.title}</p>
                      <p className="text-xs text-gray-400">{formatDate(transaction.date)}</p>
                    </div>
                  </div>
                  {/* Right: badge + value + arrow */}
                  <div className="flex items-center gap-3 shrink-0">
                    <Badge label={transaction.category.name} color={transaction.category.color} />
                    <span className={`text-sm font-semibold whitespace-nowrap ${transaction.type === 'INCOME' ? 'text-primary-600' : 'text-danger-500'}`}>
                      {transaction.type === 'INCOME' ? '+' : '-'} {formatCurrency(transaction.amount)}
                    </span>
                    {transaction.type === 'INCOME' ? (
                      <ArrowUpCircle size={16} className="text-primary-500 shrink-0" />
                    ) : (
                      <ArrowDownCircle size={16} className="text-danger-500 shrink-0" />
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="px-6 py-4 border-t border-gray-100">
              <button
                onClick={() => setShowTransactionModal(true)}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary-700 mx-auto cursor-pointer"
              >
                <Plus size={16} />
                Nova transação
              </button>
            </div>
          </Card>
        </div>

        {/* Categories Summary */}
        <div>
          <Card noPadding>
            <div className="flex items-center justify-between px-6 pt-6 pb-4">
              <h2 className="text-xs font-medium uppercase tracking-wider text-gray-500">Categorias</h2>
              <Link to="/categories" className="text-sm text-primary-700 hover:text-primary-800 font-medium inline-flex items-center gap-1">
                Gerenciar <ChevronRight size={16} />
              </Link>
            </div>
            <div className="divide-y divide-gray-100">
              {categorySummary.map((cat) => (
                <div key={cat.id} className="flex items-center justify-between px-6 py-3">
                  <Badge label={cat.name} color={cat.color} />
                  <div className="flex items-center gap-4 text-sm whitespace-nowrap">
                    <span className="text-gray-400">{cat.transactionCount} itens</span>
                    <span className="font-semibold text-gray-900">{formatCurrency(cat.totalAmount)}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <TransactionModal
        isOpen={showTransactionModal}
        onClose={() => setShowTransactionModal(false)}
      />
    </div>
  )
}
