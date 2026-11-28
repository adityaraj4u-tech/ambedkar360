import Link from 'next/link'
import { BackToTop } from '@/components/ui/back-to-top'

const footerLinks = [
  { label: 'Archive', href: '/archive' },
  { label: 'Biography', href: '/biography' },
  { label: 'Resources', href: '/resources' },
  { label: 'About', href: '/about' },
]

export function SiteFooter() {

  return (
    <footer className="border-t border-border bg-surface px-5 pb-6 pt-12 lg:px-10 lg:pt-16">
      <div className="mx-auto grid max-w-[1440px] gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex min-h-11 items-center font-serif text-2xl tracking-[-0.04em] text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            Ambedkar<span className="text-accent">360</span>
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">A living digital archive</p>
          <p className="mt-6 max-w-xs text-sm leading-6 text-muted-foreground">Access is a right, not a privilege.</p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="eyebrow">Explore</h2>
          <ul className="mt-4 flex flex-col items-start gap-1">
            {footerLinks.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col items-start justify-between gap-6 sm:col-span-2 lg:col-span-1">
          <div>
            <h2 className="eyebrow">Ambedkar360</h2>
            <Link href="/privacy" className="mt-4 inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              Privacy &amp; provenance
            </Link>
          </div>
          <BackToTop />
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-[1440px] border-t border-accent/50 pt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground" />
    </footer>
  )
}
