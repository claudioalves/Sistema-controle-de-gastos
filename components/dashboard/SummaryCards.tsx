import { TrendingDown, TrendingUp, Wallet } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface Props {
  balance: number
  toReceive: number
  toPay: number
}

export function SummaryCards({ balance, toReceive, toPay }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div
        className={`rounded-xl p-6 text-white shadow-sm ${
          balance >= 0 ? 'bg-blue-600' : 'bg-red-600'
        }`}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium opacity-80">Saldo Previsto</span>
          <Wallet size={20} className="opacity-80" />
        </div>
        <p className="text-3xl font-bold">{formatCurrency(balance)}</p>
        <p className="text-xs mt-1.5 opacity-70">A receber menos a pagar (pendentes)</p>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-500">A Receber</span>
          <TrendingUp size={20} className="text-green-500" />
        </div>
        <p className="text-3xl font-bold text-gray-900">{formatCurrency(toReceive)}</p>
        <p className="text-xs mt-1.5 text-gray-400">Receitas pendentes</p>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-500">A Pagar</span>
          <TrendingDown size={20} className="text-red-500" />
        </div>
        <p className="text-3xl font-bold text-gray-900">{formatCurrency(toPay)}</p>
        <p className="text-xs mt-1.5 text-gray-400">Despesas pendentes</p>
      </div>
    </div>
  )
}
