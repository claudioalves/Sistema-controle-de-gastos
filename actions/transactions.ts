'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@supabase/supabase-js'
import { z } from 'zod'

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

const transactionSchema = z.object({
  description: z.string().min(1, 'Descrição é obrigatória'),
  amount: z.coerce.number().positive('Valor deve ser positivo'),
  type: z.enum(['income', 'expense']),
  due_date: z.string().min(1, 'Data é obrigatória'),
  category: z.enum(['Alimentação', 'Moradia', 'Assinaturas', 'Transporte', 'Saúde', 'Receita', 'Outros']),
  status: z.enum(['pendente', 'pago', 'recebido']).default('pendente'),
})

export async function createTransaction(formData: FormData) {
  const parsed = transactionSchema.safeParse({
    description: formData.get('description'),
    amount: formData.get('amount'),
    type: formData.get('type'),
    due_date: formData.get('due_date'),
    category: formData.get('category'),
    status: formData.get('status') || 'pendente',
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message }
  }

  const { error } = await getSupabase().from('transactions').insert(parsed.data)
  if (error) return { error: error.message }

  revalidatePath('/')
  revalidatePath('/transactions')
  return { success: true }
}

export async function updateTransactionStatus(
  id: string,
  status: 'pago' | 'recebido' | 'pendente'
) {
  const { error } = await getSupabase()
    .from('transactions')
    .update({ status })
    .eq('id', id)

  if (error) return { error: error.message }

  revalidatePath('/')
  revalidatePath('/transactions')
  return { success: true }
}

export async function deleteTransaction(id: string) {
  const { error } = await getSupabase().from('transactions').delete().eq('id', id)
  if (error) return { error: error.message }

  revalidatePath('/')
  revalidatePath('/transactions')
  return { success: true }
}
