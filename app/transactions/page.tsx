import Link from 'next/link'
import { createServerClient } from '@/lib/supabase/server'
import { TransactionTable } from '@/components/transactions/TransactionTable'
import { Transaction } from '@/types'
import { PlusCircle } from 'lucide-react'

export default async function TransactionsPage() {
  const supabase = createServerClient()

  const { data } = await supabase
    .from('transactions')
    .select('*')
    .order('due_date', { ascending: true })

  const transactions = (data || []) as Transaction[]

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transações</h1>
          <p className="text-gray-500 text-sm mt-1">
            {transactions.length} transação{transactions.length !== 1 ? 'ões' : ''} encontrada
            {transactions.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Link
          href="/transactions/new"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          <PlusCircle size={16} />
          Nova Transação
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <TransactionTable transactions={transactions} />
      </div>
    </div>
  )
}
