import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Instrument_Serif } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const instrument = Instrument_Serif({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://ambedkar360.vercel.app'),
  title: {
    default: 'Ambedkar360 \u2014 A Living Digital Archive',
    template: '%s | Ambedkar360',
  },
  description:
    'Explore the writings, speeches, manuscripts, and public ideas of Dr. B. R. Ambedkar.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Ambedkar360',
    title: 'Ambedkar360 \u2014 A Living Digital Archive',
    description:
      'Explore the writings, speeches, manuscripts, and public ideas of Dr. B. R. Ambedkar.',
    url: 'https://ambedkar360.vercel.app',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ambedkar360 \u2014 A Living Digital Archive',
    description:
      'Explore the writings, speeches, manuscripts, and public ideas of Dr. B. R. Ambedkar.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: '#0f172a',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`bg-background ${inter.variable} ${instrument.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
        >
          Skip to content
        </a>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
