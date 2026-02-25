import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'Module — Модульные дома нового поколения',
  description: 'Проектирование и производство модульных каркасных конструкций нового поколения. Российское производство, современные технологии, надёжные дома.',
  openGraph: {
    title: 'Module — Модульные дома нового поколения',
    description: 'Проектирование и производство модульных каркасных конструкций нового поколения.',
    type: 'website',
    locale: 'ru_RU',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
