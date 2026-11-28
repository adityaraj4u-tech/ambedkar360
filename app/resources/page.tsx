import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, BookMarked, ExternalLink, Library } from 'lucide-react'
import { ArchiveShell, Eyebrow } from '@/components/archive-shell'

export const metadata: Metadata = {
  title: 'Resources | Ambedkar360',
  description: 'Reading guides and public sources for studying Dr. B. R. Ambedkar\u2019s writings and context.',
}

const resources = [
  {
    title: 'Guide',
    heading: 'Reading guide',
    copy: 'A short path through major works and themes for first-time readers.',
    href: '/resources/reading-guide',
    Icon: BookMarked,
  },
  {
    title: 'Sources',
    heading: 'Public sources',
    copy: 'Official volumes and institutional collections you can verify independently.',
    href: '/resources/public-sources',
    Icon: Library,
  },
  {
    title: 'Context',
    heading: 'Timeline',
    copy: 'Key dates that situate the texts in Ambedkar\u2019s public life.',
    href: '/timeline',
    Icon: ExternalLink,
  },
] as const

export default function ResourcesPage() {
  return (
    <ArchiveShell>
      <main id="main-content" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <Eyebrow>For readers, teachers, and researchers</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-6xl font-semibold tracking-[-0.07em] sm:text-8xl">
          A place to begin.
        </h1>
        <div className="mt-16 grid gap-px bg-foreground/10 md:grid-cols-3">
          {resources.map((item) => (
            <Link
              href={item.href}
              key={item.title}
              className="group bg-background p-7 transition-colors hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:p-9"
            >
              <item.Icon size={24} className="text-accent" aria-hidden />
              <p className="mt-16 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                {item.title}
              </p>
              <h2 className="mt-3 text-2xl font-semibold">
                {item.heading}
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {item.copy}
              </p>
              <span className="mt-8 inline-flex items-center gap-2 text-xs font-bold">
                Open resource{' '}
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  aria-hidden
                />
              </span>
            </Link>
          ))}
        </div>
      </main>
    </ArchiveShell>
  )
}
