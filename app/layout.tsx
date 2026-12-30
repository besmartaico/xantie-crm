import type { Metadata, Viewport } from 'next'
import './globals.css'
import { RESTORE_LOGIN_SCRIPT } from '@/lib/persistLogin'

export const metadata: Metadata = {
  title: 'Xantie CRM',
  description: 'Time tracking for Xantie',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        {/* Android app: restore the remembered sign-in before any page reads sessionStorage */}
        <script dangerouslySetInnerHTML={{ __html: RESTORE_LOGIN_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  )
}