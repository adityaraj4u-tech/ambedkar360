import type { Metadata } from 'next'
import Link from 'next/link'
import { ArchiveShell, Eyebrow } from '@/components/archive-shell'

export const metadata: Metadata = {
  title: 'Reading guide | Ambedkar360',
  description: 'A short path through major works and themes in Dr. B. R. Ambedkar\u2019s writings.',
}

const steps = [
  { title: 'Castes in India (1916)', note: 'Early sociological argument on how caste is maintained — a foundation for later critique.' },
  { title: 'Annihilation of Caste (1936)', note: 'The undelivered presidential address; central text on social reform and Hindu orthodoxy.' },
  { title: 'Who Were the Shudras? / The Untouchables', note: 'Historical investigations into the origins of graded inequality.' },
  { title: 'Writings on the Constitution and state', note: 'Constituent Assembly speeches and notes on rights, safeguards, and democracy.' },
  { title: 'The Buddha and His Dhamma', note: 'Late philosophical work; religion as ethics and social practice.' },
] as const

export default function ReadingGuidePage() {
  return (
    <ArchiveShell>
      <main id="main-content" className="mx-auto max-w-3xl px-5 py-16 lg:px-8 lg:py-24">
        <Eyebrow>Resources</Eyebrow>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.06em] sm:text-6xl">
          Reading guide
        </h1>
        <p className="mt-6 text-sm leading-7 text-muted-foreground">
          One possible order for first-time readers. Prefer primary text over secondary summary;
          use the{' '}
          <Link href="/archive" className="text-accent underline-offset-2 hover:underline">
            archive
          </Link>{' '}
          when a manuscript is available here.
        </p>
        <ol className="mt-12 space-y-8">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t border-foreground/10 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h2 className="mt-2 text-xl font-semibold">{step.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{step.note}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-xs text-muted-foreground">
          Full volumes are published by the Government of India as{' '}
          <em>Dr. Babasaheb Ambedkar: Writings and Speeches</em> (BAWS). See{' '}
          <Link href="/resources/public-sources" className="text-accent underline-offset-2 hover:underline">
            public sources
          </Link>
          .
        </p>
      </main>
    </ArchiveShell>
  )
}
