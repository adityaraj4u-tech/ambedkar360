import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  className?: string
  titleClassName?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={cn('mt-3 font-serif text-[clamp(2.25rem,5vw,4.75rem)] leading-[0.98] tracking-[-0.045em] text-balance', titleClassName)}>
        {title}
      </h2>
      {description && <p className="mt-5 max-w-[68ch] text-base leading-7 text-muted-foreground">{description}</p>}
    </div>
  )
}

export function QuoteBlock({
  children,
  attribution,
  className,
}: {
  children: ReactNode
  attribution?: ReactNode
  className?: string
}) {
  return (
    <figure className={cn('border-l-2 border-accent pl-6 sm:pl-8', className)}>
      <blockquote className="font-serif text-[clamp(1.75rem,3.6vw,3.25rem)] italic leading-[1.12] tracking-[-0.025em] text-foreground">
        <span className="mr-2 text-accent" aria-hidden="true">“</span>{children}
      </blockquote>
      {attribution && <figcaption className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">{attribution}</figcaption>}
    </figure>
  )
}

export function ArchiveBadge({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('inline-flex items-center border border-border bg-surface-alt px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground', className)}>{children}</span>
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn('animate-pulse bg-surface-alt', className)} />
}

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
  className,
}: {
  title: string
  description: string
  actionHref?: string
  actionLabel?: string
  className?: string
}) {
  return (
    <div role="status" className={cn('border border-border bg-surface px-6 py-12 text-center', className)}>
      <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-accent/50 font-serif text-xl text-accent" aria-hidden="true">A</span>
      <h2 className="mt-5 font-serif text-2xl tracking-tight text-foreground">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
      {actionHref && actionLabel && (
        <Link href={actionHref} className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          {actionLabel}<ArrowRight size={15} aria-hidden />
        </Link>
      )}
    </div>
  )
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('reveal-in', className)}>{children}</div>
}
