import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MyTrip - Plataforma de Viagens',
  description: 'Descubra e reserve viagens incríveis com agências locais',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-50">
        {children}
      </body>
    </html>
  )
}
