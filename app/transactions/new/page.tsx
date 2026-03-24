import { TransactionForm } from '@/components/transactions/TransactionForm'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function NewTransactionPage() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="mb-8">
        <Link
          href="/transactions"
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-4 transition-colors"
        >
          <ArrowLeft size={16} />
          Voltar
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Nova Transação</h1>
        <p className="text-gray-500 text-sm mt-1">Cadastre uma nova conta a pagar ou receber</p>
      </div>

      <TransactionForm />
    </div>
  )
}
