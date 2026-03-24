'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Trash2, CheckCircle } from 'lucide-react'
import { updateTransactionStatus, deleteTransaction } from '@/actions/transactions'
import { Transaction } from '@/types'
import { formatCurrency, formatDate } from '@/lib/utils'

interface Props {
  transactions: Transaction[]
}

const statusStyles: Record<string, string> = {
  pendente: 'bg-yellow-100 text-yellow-700',
  pago: 'bg-green-100 text-green-700',
  recebido: 'bg-blue-100 text-blue-700',
}

export function TransactionTable({ transactions }: Props) {
  const [loading, setLoading] = useState<string | null>(null)

  async function handleStatusUpdate(t: Transaction) {
    const newStatus = t.type === 'expense' ? 'pago' : 'recebido'
    setLoading(t.id)
    const result = await updateTransactionStatus(t.id, newStatus)
    setLoading(null)
    if (result.error) {
      toast.error('Erro ao atualizar status')
    } else {
      toast.success(`Marcado como ${newStatus}!`)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Excluir esta transação?')) return
    setLoading(id + '-del')
    const result = await deleteTransaction(id)
    setLoading(null)
    if (result.error) {
      toast.error('Erro ao excluir transação')
    } else {
      toast.success('Transação excluída')
    }
  }

  if (transactions.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <CheckCircle className="mx-auto mb-3 text-gray-200" size={40} />
        <p>Nenhuma transação encontrada.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50">
            <th className="text-left py-3 px-5 font-medium text-gray-500">Descrição</th>
            <th className="text-left py-3 px-5 font-medium text-gray-500">Categoria</th>
            <th className="text-left py-3 px-5 font-medium text-gray-500">Vencimento</th>
            <th className="text-right py-3 px-5 font-medium text-gray-500">Valor</th>
            <th className="text-center py-3 px-5 font-medium text-gray-500">Status</th>
            <th className="text-center py-3 px-5 font-medium text-gray-500">Ações</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr
              key={t.id}
              className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors"
            >
              <td className="py-3.5 px-5">
                <div className="font-medium text-gray-900">{t.description}</div>
                <div className="text-xs mt-0.5">
                  {t.type === 'income' ? (
                    <span className="text-green-600 font-medium">Receita</span>
                  ) : (
                    <span className="text-red-600 font-medium">Despesa</span>
                  )}
                </div>
              </td>
              <td className="py-3.5 px-5 text-gray-500">{t.category}</td>
              <td className="py-3.5 px-5 text-gray-500">{formatDate(t.due_date)}</td>
              <td
                className={`py-3.5 px-5 text-right font-semibold ${
                  t.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {t.type === 'expense' ? '-' : '+'}
                {formatCurrency(Number(t.amount))}
              </td>
              <td className="py-3.5 px-5 text-center">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[t.status]}`}
                >
                  {t.status}
                </span>
              </td>
              <td className="py-3.5 px-5">
                <div className="flex items-center justify-center gap-2">
                  {t.status === 'pendente' && (
                    <button
                      onClick={() => handleStatusUpdate(t)}
                      disabled={loading === t.id}
                      className="px-3 py-1 text-xs font-medium rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 transition-colors"
                    >
                      {loading === t.id ? '...' : t.type === 'expense' ? 'Pagar' : 'Receber'}
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(t.id)}
                    disabled={loading === t.id + '-del'}
                    title="Excluir"
                    className="p-1 text-gray-300 hover:text-red-500 transition-colors disabled:opacity-50"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
