import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BotTrade FX - AI Forex Trading',
  description: 'AI-powered forex trading bot that never sleeps',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
