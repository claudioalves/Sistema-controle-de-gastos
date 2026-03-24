export type TransactionType = 'income' | 'expense'
export type TransactionStatus = 'pendente' | 'pago' | 'recebido'
export type TransactionCategory =
  | 'Alimentação'
  | 'Moradia'
  | 'Assinaturas'
  | 'Transporte'
  | 'Saúde'
  | 'Receita'
  | 'Outros'

export interface Transaction {
  id: string
  created_at: string
  description: string
  amount: number
  type: TransactionType
  due_date: string
  category: TransactionCategory
  status: TransactionStatus
}

export const CATEGORIES: TransactionCategory[] = [
  'Alimentação',
  'Moradia',
  'Assinaturas',
  'Transporte',
  'Saúde',
  'Receita',
  'Outros',
]
