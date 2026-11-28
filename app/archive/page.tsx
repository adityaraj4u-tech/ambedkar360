import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ArchiveShell } from '@/components/archive-shell'
import { countPublishedManuscripts, listPublishedManuscripts } from '@/lib/archive'
import { ArchiveBrowser } from './archive-browser'

export const metadata: Metadata = {
  title: 'Archive | Ambedkar360',
  description:
    'Browse the digital archive of Dr. B. R. Ambedkar\u2019s writings, speeches, essays, and letters.',
}

type SearchParams = Promise<{ q?: string; type?: string }>

export default async function ArchivePage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const params = await searchParams
  const q = params.q?.trim() || undefined
  const type = params.type?.trim() || 'all'

  const [{ data, error }, totalPublished] = await Promise.all([
    listPublishedManuscripts(q, type),
    countPublishedManuscripts(),
  ])

  return (
    <ArchiveShell>
      <Suspense fallback={<ArchiveSkeleton />}>
        <ArchiveBrowser
          initialManuscripts={data}
          initialError={error}
          totalPublished={totalPublished}
        />
      </Suspense>
    </ArchiveShell>
  )
}

function ArchiveSkeleton() {
  return (
    <main className="min-h-screen bg-background px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl animate-pulse space-y-6">
        <div className="h-4 w-32 rounded bg-muted" />
        <div className="h-16 w-2/3 max-w-lg rounded bg-muted" />
        <div className="h-12 w-full rounded bg-muted" />
        <div className="grid gap-4 xl:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-40 rounded border border-foreground/10 bg-card" />
          ))}
        </div>
      </div>
    </main>
  )
}
