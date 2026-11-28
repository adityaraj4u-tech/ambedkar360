'use client'

import { useCallback, useMemo, useTransition } from 'react'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { BookOpen, Filter, Search } from 'lucide-react'
import type { ArchiveManuscript } from '@/lib/archive'

const categories = ['all', 'Essay', 'Speech', 'Writing', 'Letter'] as const

type Props = {
  initialManuscripts: ArchiveManuscript[]
  initialError: string | null
  totalPublished: number
}

export function ArchiveBrowser({ initialManuscripts, initialError, totalPublished }: Props) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [pending, startTransition] = useTransition()

  const q = searchParams.get('q') ?? ''
  const type = (searchParams.get('type') ?? 'all').toLowerCase()
  const selectedCategory = categories.find((c) => c.toLowerCase() === type) ?? 'all'

  const setParams = useCallback(
    (next: { q?: string; type?: string }) => {
      const params = new URLSearchParams(searchParams.toString())
      if (next.q !== undefined) {
        if (next.q.trim()) params.set('q', next.q.trim())
        else params.delete('q')
      }
      if (next.type !== undefined) {
        if (next.type && next.type !== 'all') params.set('type', next.type.toLowerCase())
        else params.delete('type')
      }
      const qs = params.toString()
      startTransition(() => {
        router.replace(qs ? pathname + '?' + qs : pathname, { scroll: false })
      })
    },
    [pathname, router, searchParams],
  )

  const clearFilters = () => {
    startTransition(() => router.replace(pathname, { scroll: false }))
  }

  const topicCount = useMemo(
    () => new Set(initialManuscripts.map((item) => item.category)).size,
    [initialManuscripts],
  )

  const countLabel = pending
    ? '...'
    : String(initialManuscripts.length) + ' records · ' + String(topicCount) + ' categories'

  return (
    <main id="main-content" className="min-h-screen bg-background text-foreground">
      <section className="border-b border-foreground/10 px-5 pb-10 pt-12 lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
                The reading room
              </p>
              <h1 className="text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">
                Digital Archive
              </h1>
            </div>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:block">
              {countLabel}
            </span>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
            Explore the writings, speeches, and manuscripts of Dr. B. R. Ambedkar.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">Search archive</span>
              <Search size={16} className="absolute left-3 top-3.5 text-muted-foreground" aria-hidden />
              <input
                defaultValue={q}
                key={q}
                onChange={(event) => setParams({ q: event.target.value })}
                placeholder="Search manuscripts, speeches, essays..."
                className="w-full border border-foreground/20 bg-card py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:border-primary focus-visible:ring-2 focus-visible:ring-accent"
              />
            </label>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
              {categories.map((category) => {
                const active = selectedCategory === category
                const cls = active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-foreground/20 bg-card hover:border-primary'
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setParams({ type: category })}
                    aria-pressed={active}
                    className={'border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ' + cls}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-10 lg:px-10">
        <div className="mb-5 flex items-center gap-2">
          <Filter size={14} aria-hidden />
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
            {pending ? 'Updating results' : String(initialManuscripts.length) + ' manuscripts found'}
          </span>
        </div>

        {initialError ? (
          <div role="alert" className="border border-foreground/10 bg-card p-10 text-center text-sm text-muted-foreground">
            <p className="mb-4">Could not load the archive. {initialError}</p>
            <button
              type="button"
              onClick={() => startTransition(() => router.refresh())}
              className="border border-foreground/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Retry
            </button>
          </div>
        ) : initialManuscripts.length === 0 ? (
          <div className="border border-foreground/10 bg-muted p-10 text-center text-sm text-muted-foreground">
            <p className="mb-4">No records match your search.</p>
            {(q || selectedCategory !== 'all') && (
              <button
                type="button"
                onClick={clearFilters}
                className="border border-foreground/20 bg-card px-4 py-2 text-xs font-semibold uppercase tracking-wider hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-4 xl:grid-cols-2">
            {initialManuscripts.map((manuscript) => (
              <Link
                key={manuscript.id}
                href={'/manuscript/' + manuscript.slug}
                className="group block border border-foreground/15 bg-card/70 p-5 transition-all hover:-translate-y-0.5 hover:border-foreground/35 hover:bg-card hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <div className="flex gap-5">
                  <div className="flex h-32 w-24 shrink-0 items-center justify-center bg-muted text-foreground/20">
                    <BookOpen size={32} aria-hidden />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                      {manuscript.category}
                    </span>
                    <h2 className="mt-1 text-lg font-semibold transition-colors group-hover:text-accent">
                      {manuscript.title}
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {manuscript.author} · {manuscript.year != null ? manuscript.year : 'Undated'}
                    </p>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {manuscript.description}
                    </p>
                    <div className="mt-4 border-t border-foreground/10 pt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                      Read manuscript
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
