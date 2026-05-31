import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LinkedIn Job Post Analyzer – Optimize for Better Candidates',
  description: 'Analyze LinkedIn job posting performance, get AI-powered title and description improvements, and track application quality metrics. Built for HR managers and recruiters.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d9875157-b683-4a74-8a03-f2d59682d4e3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
