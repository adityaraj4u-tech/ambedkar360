import Link from 'next/link'
import { ArchiveShell } from '@/components/archive-shell'

export default function NotFound() {
  return (
    <ArchiveShell>
      <main id="main-content" className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-start justify-center px-5 py-24">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
          404
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em]">Page not found</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          That path is not in the archive. Return to the reading room or the home page.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/archive"
            className="bg-accent px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-accent-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Go to Archive
          </Link>
          <Link
            href="/"
            className="border border-foreground/20 px-4 py-2.5 text-xs font-bold uppercase tracking-wider focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Home
          </Link>
        </div>
      </main>
    </ArchiveShell>
  )
}
