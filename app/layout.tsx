import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aeoly - Get your business discovered in AI Search',
  description: 'Aeoly audits your AI search presence, shows where you\'re missing visibility, and fixes your content with structured context so AI systems can finally surface your startup.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}



