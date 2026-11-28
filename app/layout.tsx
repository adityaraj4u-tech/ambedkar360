import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Instrument_Serif } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const instrument = Instrument_Serif({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
})

const themeBootstrap = `try {
  var savedTheme = localStorage.getItem('ambedkar360-theme');
  var preferredTheme = savedTheme === 'light' || savedTheme === 'dark'
    ? savedTheme
    : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = preferredTheme;
  document.documentElement.style.colorScheme = preferredTheme;
} catch (_) {
  document.documentElement.dataset.theme = 'light';
}`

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
  colorScheme: 'light dark',
  themeColor: '#FAF6EE',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${instrument.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
          >
            Skip to content
          </a>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
