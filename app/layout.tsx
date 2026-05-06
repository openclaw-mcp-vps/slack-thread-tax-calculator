import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Slack Thread Tax Calculator — Stop Losing Money to Chat Chaos',
  description: 'Calculate the real productivity cost of Slack thread chaos. See exactly how much time and money your team loses to context switching and scattered conversations.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="34e835ec-f036-49c8-9ec8-2e7993e4ecdc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
