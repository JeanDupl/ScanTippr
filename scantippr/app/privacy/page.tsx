import type { CSSProperties } from 'react'

// DRAFT: have an attorney review this text before relying on it.

export const metadata = { title: 'Privacy Policy | ScanTippr' }

const heading: CSSProperties = { fontSize: '20px', fontWeight: 700, margin: '32px 0 8px 0', color: '#0A0A0A' }
const para: CSSProperties = { fontSize: '15px', lineHeight: 1.7, color: '#475569', margin: '0 0 12px 0' }
const list: CSSProperties = { ...para, paddingLeft: '22px' }

export default function PrivacyPage() {
  return (
    <main style={{ maxWidth: '760px', margin: '0 auto', padding: '48px 20px 80px 20px', background: '#FFFFFF', minHeight: '100vh', colorScheme: 'light' }}>
      <a href="/" style={{ fontSize: '14px', color: '#F97316', textDecoration: 'none', fontWeight: 600 }}>← Back to ScanTippr</a>
      <h1 style={{ fontSize: '36px', fontWeight: 900, color: '#000000', margin: '24px 0 8px 0' }}>Privacy Policy</h1>
      <p style={para}>Last updated: 10 December 2026</p>
      <p style={para}>This policy explains how ScanTippr (Pty) Ltd collects and uses personal information, in line with the Protection of Personal Information Act (POPIA).</p>

      <h2 style={heading}>1. Information we collect</h2>
      <ul style={list}>
        <li>Workers and employees: name, job title, location, photo, email address, cell number and bank account details.</li>
        <li>Businesses: company name, logo, contact details and bank account details.</li>
        <li>Tips: the amount, date, time, status and payment reference of each tip. Customers who leave a tip pay through Ozow. ScanTippr does not see or store card details or online banking logins.</li>
      </ul>

      <h2 style={heading}>2. How we use it</h2>
      <p style={para}>We use personal information to run the platform, record tips, calculate fees, pay out to the correct account, provide reports, give support, prevent fraud, and meet legal and accounting requirements.</p>

      <h2 style={heading}>3. Who we share it with</h2>
      <p style={para}>We share information only as needed to provide the service: with Ozow for payments and payouts, with hosting and database providers that run the platform (Supabase and Vercel), and with email providers that send account emails. We do not sell personal information. We may disclose information where the law requires it.</p>

      <h2 style={heading}>4. Storage and security</h2>
      <p style={para}>We use reasonable technical and organisational measures to protect personal information. Our hosting providers may store data outside South Africa.</p>

      <h2 style={heading}>5. How long we keep it</h2>
      <p style={para}>We keep information for as long as it is needed to provide the service and to meet legal, tax and accounting duties.</p>

      <h2 style={heading}>6. Your rights</h2>
      <p style={para}>You may ask to see the personal information we hold about you, ask us to correct or delete it, or object to how we use it. You may also complain to the Information Regulator.</p>

      <h2 style={heading}>7. Cookies</h2>
      <p style={para}>ScanTippr uses essential cookies or similar browser storage to keep you signed in.</p>

      <h2 style={heading}>8. Changes and contact</h2>
      <p style={para}>We may update this policy from time to time. The date at the top shows when it was last changed. Questions or requests can be sent to jean076592@gmail.com.</p>
    </main>
  )
}
