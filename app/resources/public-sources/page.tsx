import type { Metadata } from 'next'
import { ArchiveShell, Eyebrow } from '@/components/archive-shell'

export const metadata: Metadata = {
  title: 'Public sources | Ambedkar360',
  description:
    'Institutional collections and official volumes for verifying Dr. B. R. Ambedkar\u2019s published work.',
}

const sources = [
  {
    name: 'Dr. Babasaheb Ambedkar: Writings and Speeches (BAWS)',
    org: 'Dr. Ambedkar Foundation / Ministry of Social Justice & Empowerment, Government of India',
    href: 'https://www.mea.gov.in/Images/attach/amb/Volume_01.pdf',
    note: 'Official multi-volume series. Prefer Foundation editions for citation.',
  },
  {
    name: 'Constituent Assembly Debates',
    org: 'Parliament of India / Lok Sabha',
    href: 'https://loksabha.nic.in/',
    note: 'Official record of debates, including Ambedkar\u2019s speeches as Chairman of the Drafting Committee.',
  },
  {
    name: 'Columbia University Libraries',
    org: 'Columbia University',
    href: 'https://library.columbia.edu/',
    note: 'Ambedkar studied at Columbia (1913–1916). Search for dissertations, catalogs, and related holdings.',
  },
] as const

export default function PublicSourcesPage() {
  return (
    <ArchiveShell>
      <main id="main-content" className="mx-auto max-w-3xl px-5 py-16 lg:px-8 lg:py-24">
        <Eyebrow>Resources</Eyebrow>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.06em] sm:text-6xl">
          Public sources
        </h1>
        <p className="mt-6 text-sm leading-7 text-muted-foreground">
          External links point only to established public institutions. Always verify the
          edition and page against the official volume before citing.
        </p>
        <ul className="mt-12 space-y-10">
          {sources.map((s) => (
            <li key={s.name} className="border-t border-foreground/10 pt-6">
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-foreground underline-offset-2 hover:text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {s.name}
              </a>
              <p className="mt-1 text-xs font-medium text-accent">
                {s.org}
              </p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {s.note}
              </p>
            </li>
          ))}
        </ul>
      </main>
    </ArchiveShell>
  )
}
