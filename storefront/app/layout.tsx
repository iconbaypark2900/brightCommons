import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Bright Commons - Ethical Digital Store',
  description: 'Empowering individuals and nonprofits with tools that reduce waste, strengthen communities, and promote sustainable living.',
  keywords: ['sustainability', 'digital products', 'nonprofit tools', 'ethical commerce', 'carbon tracking'],
  authors: [{ name: 'Bright Commons' }],
  openGraph: {
    title: 'Bright Commons - Ethical Digital Store',
    description: 'Empowering individuals and nonprofits with tools that reduce waste, strengthen communities, and promote sustainable living.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#22c55e',
                secondary: '#fff',
              },
            },
          }}
        />
      </body>
    </html>
  )
}
