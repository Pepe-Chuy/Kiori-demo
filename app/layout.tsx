import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { MockProvider } from '@/lib/mock-context'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import RoleSwitcher from '@/components/layout/RoleSwitcher'
import { Toaster } from 'sonner'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Kiori — Bienestar que se entrega en tu puerta',
  description: 'Suscríbete a Kiori y recibe cada mes una caja curada con los mejores productos de bienestar, skincare, aromaterapia y más.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans bg-secondary antialiased">
        <MockProvider>
          <Navbar />
          <main className="pt-16">
            {children}
          </main>
          <Footer />
          <RoleSwitcher />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                fontFamily: 'Inter, sans-serif',
              },
            }}
          />
        </MockProvider>
      </body>
    </html>
  )
}
