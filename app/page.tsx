import Link from 'next/link'
import { createServerClient } from '@/lib/supabase/server'
import { SummaryCards } from '@/components/dashboard/SummaryCards'
import { Transaction } from '@/types'
import { formatCurrency, formatDate } from '@/lib/utils'
import { ArrowRight, Calendar } from 'lucide-react'

export default async function DashboardPage() {
  const supabase = createServerClient()

  const { data } = await supabase
    .from('transactions')
    .select('*')
    .order('due_date', { ascending: true })

  const transactions = (data || []) as Transaction[]

  const toReceive = transactions
    .filter((t) => t.type === 'income' && t.status === 'pendente')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  const toPay = transactions
    .filter((t) => t.type === 'expense' && t.status === 'pendente')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  const balance = toReceive - toPay

  const upcoming = transactions
    .filter((t) => t.status === 'pendente')
    .slice(0, 6)

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Resumo das suas finanças</p>
      </div>

      <SummaryCards balance={balance} toReceive={toReceive} toPay={toPay} />

      <div className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Próximos Vencimentos</h2>
          <Link
            href="/transactions"
            className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Ver todos <ArrowRight size={14} />
          </Link>
        </div>

        {upcoming.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
            <Calendar className="mx-auto text-gray-300 mb-3" size={40} />
            <p className="text-gray-400">Nenhuma transação pendente.</p>
            <Link
              href="/transactions/new"
              className="inline-block mt-4 text-sm text-blue-600 hover:underline"
            >
              Adicionar primeira transação
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left py-3 px-5 font-medium text-gray-500">Descrição</th>
                  <th className="text-left py-3 px-5 font-medium text-gray-500">Categoria</th>
                  <th className="text-left py-3 px-5 font-medium text-gray-500">Vencimento</th>
                  <th className="text-right py-3 px-5 font-medium text-gray-500">Valor</th>
                  <th className="text-center py-3 px-5 font-medium text-gray-500">Tipo</th>
                </tr>
              </thead>
              <tbody>
                {upcoming.map((t) => (
                  <tr key={t.id} className="border-b border-gray-50 last:border-0">
                    <td className="py-3 px-5 font-medium text-gray-900">{t.description}</td>
                    <td className="py-3 px-5 text-gray-500">{t.category}</td>
                    <td className="py-3 px-5 text-gray-500">{formatDate(t.due_date)}</td>
                    <td
                      className={`py-3 px-5 text-right font-semibold ${
                        t.type === 'income' ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {t.type === 'expense' ? '-' : '+'}
                      {formatCurrency(Number(t.amount))}
                    </td>
                    <td className="py-3 px-5 text-center">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          t.type === 'income'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {t.type === 'income' ? 'Receita' : 'Despesa'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
