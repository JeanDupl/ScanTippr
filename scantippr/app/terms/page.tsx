import type { CSSProperties } from 'react'

// DRAFT: have an attorney review this text before relying on it.

export const metadata = { title: 'Terms of Service | ScanTippr' }

const heading: CSSProperties = { fontSize: '20px', fontWeight: 700, margin: '32px 0 8px 0', color: '#0A0A0A' }
const para: CSSProperties = { fontSize: '15px', lineHeight: 1.7, color: '#475569', margin: '0 0 12px 0' }
const list: CSSProperties = { ...para, paddingLeft: '22px' }

export default function TermsPage() {
  return (
    <main style={{ maxWidth: '760px', margin: '0 auto', padding: '48px 20px 80px 20px', background: '#FFFFFF', minHeight: '100vh', colorScheme: 'light' }}>
      <a href="/" style={{ fontSize: '14px', color: '#F97316', textDecoration: 'none', fontWeight: 600 }}>← Back to ScanTippr</a>
      <h1 style={{ fontSize: '36px', fontWeight: 900, color: '#000000', margin: '24px 0 8px 0' }}>Terms of Service</h1>
      <p style={para}>Last updated: 10 December 2026</p>
      <p style={para}>These terms apply to your use of the ScanTippr platform, operated by ScanTippr (Pty) Ltd. By using ScanTippr you agree to them.</p>

      <h2 style={heading}>1. What ScanTippr does</h2>
      <p style={para}>ScanTippr lets customers show appreciation to workers by scanning a QR code and paying a voluntary amount, called a tip. Payments are processed by Ozow, an independent payment provider. Tips are collected on behalf of the worker or business and paid out as described below. Tips are voluntary, and ScanTippr does not guarantee that any worker will receive any amount.</p>

      <h2 style={heading}>2. Fees</h2>
      <ul style={list}>
        <li>ScanTippr charges 7.5% of each tip received.</li>
        <li>A payout fee of R3 is deducted from each payout.</li>
        <li>Fees are deducted automatically from tips before they are paid out. Customers who leave a tip do not pay any fee to ScanTippr.</li>
        <li>There are no monthly fees and no setup fees.</li>
        <li>ScanTippr may change its fees by giving at least 30 days notice in writing. New fees apply to tips received after the notice period ends.</li>
      </ul>

      <h2 style={heading}>3. Payouts</h2>
      <ul style={list}>
        <li>Payouts are made weekly or monthly, as agreed with ScanTippr, to the bank account saved on the account.</li>
        <li>The minimum payout is R50. If the balance due is below R50, it is held and included in the next payout.</li>
        <li>You are responsible for keeping your bank details correct. ScanTippr is not responsible for payments sent to incorrect details that you provided.</li>
        <li>Payout times depend on Ozow and the receiving bank.</li>
      </ul>

      <h2 style={heading}>4. Refunds, reversals and chargebacks</h2>
      <p style={para}>If a payment is refunded, reversed or charged back, ScanTippr may deduct that amount, together with any charges applied by the payment provider, from the balance due to the worker or business.</p>

      <h2 style={heading}>5. Accounts and acceptable use</h2>
      <p style={para}>You must give accurate information, keep your login details secure and use ScanTippr lawfully. Businesses are responsible for the employees they add to their account. ScanTippr may suspend an account that is used for fraud or abuse.</p>

      <h2 style={heading}>6. Availability and liability</h2>
      <p style={para}>ScanTippr is provided as is. We work to keep it available but do not promise uninterrupted service. To the extent the law allows, ScanTippr is not liable for indirect or consequential loss, or for delays caused by payment providers or banks.</p>

      <h2 style={heading}>7. Changes to these terms</h2>
      <p style={para}>We may update these terms from time to time. The date at the top shows when they were last changed.</p>

      <h2 style={heading}>8. Governing law</h2>
      <p style={para}>These terms are governed by the laws of South Africa.</p>

      <h2 style={heading}>9. Contact</h2>
      <p style={para}>Questions about these terms can be sent to jean076592@gmail.com.</p>
    </main>
  )
}
