import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'BSAPP | Business Software Application',
  description:
    'Arquitectura Escalable. Seguridad Militar. Ejecución Implacable. Diseñamos infraestructura digital preparada para alta concurrencia.',
  keywords: [
    'desarrollo de software',
    'ethical hacking',
    'arquitectura escalable',
    'SaaS',
    'Lima',
    'Perú',
    'BSAPP',
  ],
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
