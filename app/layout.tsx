import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CoHost Ticketing - Find and Book Amazing Events',
  description: 'Discover and book tickets for concerts, festivals, conferences, and more.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gray-900 text-white py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>&copy; 2024 CoHost Ticketing. All rights reserved.</p>
            <p className="mt-2 text-gray-400 text-sm">
              Powered by Stripe for secure payments
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}

