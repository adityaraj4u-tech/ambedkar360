import type { Metadata } from 'next'
import Link from 'next/link'
import { ArchiveShell, Eyebrow } from '@/components/archive-shell'

export const metadata: Metadata = {
  title: 'Scholar | Ambedkar360',
  description:
    'Coming soon: a citation-first AI research companion grounded in Dr. B. R. Ambedkar\u2019s writings.',
}

export default function ScholarPage() {
  return (
    <ArchiveShell>
      <main id="main-content" className="mx-auto max-w-3xl px-5 py-16 lg:px-8 lg:py-24">
        <Eyebrow>Research companion</Eyebrow>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">
          Coming soon
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          A citation-first AI research companion for Ambedkar\u2019s writings and speeches.
          Answers will link back to the source text in this archive \u2014 not free-floating
          summaries.
        </p>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          This page is a placeholder until the chat interface is ready. In the meantime,
          explore the{' '}
          <Link href="/archive" className="text-accent underline-offset-2 hover:underline">
            digital archive
          </Link>{' '}
          and the{' '}
          <Link href="/timeline" className="text-accent underline-offset-2 hover:underline">
            timeline
          </Link>
          .
        </p>
      </main>
    </ArchiveShell>
  )
}
