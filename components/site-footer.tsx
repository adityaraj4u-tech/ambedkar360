import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="border-t border-foreground/10 px-5 py-8 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>Access is a right, not a privilege.</span>
        <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[0.14em]">
          <span>A living digital archive</span>
          <Link
            href="/privacy"
            className="transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Privacy &amp; provenance
          </Link>
        </div>
      </div>
    </footer>
  )
}
