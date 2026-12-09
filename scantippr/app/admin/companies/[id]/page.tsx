import { createClient } from '@supabase/supabase-js'
import { notFound } from 'next/navigation'
import CompanyProfileClient from './CompanyProfileClient'

export const revalidate = 0

export default async function CompanyProfilePage({ params, searchParams }: { params: Promise<{ id: string }>, searchParams: Promise<{ tab?: string }> }) {
  const { id } = await params
  const resolvedSearch = await searchParams
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { data: company } = await supabase
    .from('companies')
    .select('*')
    .eq('id', id)
    .single()

  if (!company) notFound()

  const firstOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString()

  const [{ data: guards }, { data: transactions }, { data: payoutPeriods }] = await Promise.all([
    supabase.from('guards').select('*').eq('company_id', id).order('first_name'),
    supabase.from('transactions').select('*').eq('company_id', id).order('created_at', { ascending: false }),
    supabase.from('payout_periods').select('*, payout_line_items(*)').eq('recipient_id', id).eq('recipient_type', 'company').order('period_month', { ascending: false }).limit(12),
  ])

  const completedTx = (transactions ?? []).filter(tx => ['complete', 'completed'].includes(tx.payment_status))
  const totalDonations = completedTx.reduce((s, tx) => s + (tx.amount ?? 0), 0)
  const thisMonthDonations = completedTx.filter(tx => tx.created_at >= firstOfMonth).reduce((s, tx) => s + (tx.amount ?? 0), 0)

  return (
    <CompanyProfileClient
      company={company}
      guards={guards ?? []}
      transactions={transactions ?? []}
      payoutPeriods={payoutPeriods ?? []}
      totalDonations={totalDonations}
      thisMonthDonations={thisMonthDonations}
      initialTab={resolvedSearch.tab ?? 'overview'}
    />
  )
}
