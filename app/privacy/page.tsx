import type { Metadata } from 'next'
import { ArchiveShell, Eyebrow } from '@/components/archive-shell'

export const metadata: Metadata = {
  title: 'Privacy & provenance | Ambedkar360',
  description:
    'How Ambedkar360 handles data, citations, and access to Dr. B. R. Ambedkar\u2019s public writings.',
}

export default function PrivacyPage() {
  return (
    <ArchiveShell>
      <main id="main-content" className="mx-auto max-w-3xl px-5 py-16 lg:px-8 lg:py-24">
        <Eyebrow>Trust & access</Eyebrow>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">
          Privacy &amp; provenance
        </h1>

        <div className="mt-12 space-y-10 text-sm leading-7 text-muted-foreground">
          <section>
            <h2 className="text-base font-semibold text-foreground">What this site is</h2>
            <p className="mt-3">
              Ambedkar360 is a digital reading room for the public work of Dr. B. R. Ambedkar.
              Texts shown here are drawn from published volumes and public historical records.
              We aim to keep sources visible and not to invent citations or page numbers.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">Data we collect</h2>
            <p className="mt-3">
              The public archive does not require an account. If you use the admin area, we
              store only what is needed for authentication (via Supabase Auth) and to manage
              manuscript records. We do not sell personal data. Analytics, if enabled, are
              limited to aggregate traffic via Vercel Analytics.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">Provenance</h2>
            <p className="mt-3">
              Where a work is linked to an official volume (for example, Dr. Babasaheb
              Ambedkar: Writings and Speeches), we prefer the edition and volume over vague
              attribution. Unverified page numbers are withheld until confirmed.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">Access</h2>
            <p className="mt-3">
              Reading the archive is open. Administrative write access is restricted to
              allowlisted accounts. Third-party tools that scrape this site should respect
              robots.txt and should not present Ambedkar\u2019s words without clear citation.
            </p>
          </section>
        </div>
      </main>
    </ArchiveShell>
  )
}
