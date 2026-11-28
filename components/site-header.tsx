'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { BookOpen, Menu, Search, X } from 'lucide-react'

export const SITE_NAV = [
  { label: 'Archive', href: '/archive' },
  { label: 'Timeline', href: '/timeline' },
  { label: 'Biography', href: '/biography' },
  { label: 'Scholar', href: '/scholar' },
  { label: 'Resources', href: '/resources' },
  { label: 'About', href: '/about' },
] as const

type SiteHeaderProps = {
  variant?: 'default' | 'home'
}

export function SiteHeader({ variant = 'default' }: SiteHeaderProps) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    queueMicrotask(() => firstLinkRef.current?.focus())
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const isHome = variant === 'home'

  return (
    <header
      className={
        isHome
          ? 'sticky top-0 z-40 border-b border-border/70 bg-background/95 px-5 py-4 backdrop-blur-xl lg:px-10'
          : 'sticky top-0 z-50 border-b border-foreground/10 bg-background/90 backdrop-blur-xl'
      }
    >
      <div
        className={
          isHome
            ? 'mx-auto flex max-w-[1440px] items-center justify-between gap-6'
            : 'mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8'
        }
      >
        <Link
          href="/"
          className={
            isHome
              ? 'font-serif text-xl font-bold tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
              : 'flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
          }
          onClick={() => setOpen(false)}
        >
          {isHome ? (
            <>
              Ambedkar<span className="text-accent">360</span>
            </>
          ) : (
            <>
              <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <BookOpen size={16} aria-hidden />
              </span>
              <span className="font-mono text-xs font-bold tracking-[0.18em]">
                AMBEDKAR<span className="text-accent">360</span>
              </span>
            </>
          )}
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {SITE_NAV.map(({ label, href }) => {
            const active = pathname === href || pathname.startsWith(href + '/')
            return (
              <Link
                key={href}
                href={href}
                className={
                  isHome
                    ? `text-xs font-semibold uppercase tracking-[0.16em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        active ? 'text-foreground' : 'text-muted-foreground hover:text-accent'
                      }`
                    : `font-mono text-[10px] uppercase tracking-[0.16em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        active ? 'text-accent' : 'text-muted-foreground hover:text-accent'
                      }`
                }
                aria-current={active ? 'page' : undefined}
              >
                {label}
              </Link>
            )
          })}
          {!isHome && (
            <Link
              href="/archive"
              className="flex items-center gap-2 border border-foreground/20 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Search size={13} aria-hidden /> Search
            </Link>
          )}
          {isHome && (
            <Link
              href="/archive"
              className="flex min-h-12 items-center gap-2 bg-accent px-4 text-xs font-bold uppercase tracking-[0.12em] text-accent-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Enter archive
            </Link>
          )}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className={
            isHome
              ? 'flex size-12 items-center justify-center border border-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden'
              : 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden'
          }
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
        >
          {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </button>
      </div>

      {open && (
        <nav
          id={panelId}
          className={
            isHome
              ? 'mx-auto flex max-w-[1440px] flex-col gap-4 border-t border-border/70 px-5 pt-4 pb-6 lg:hidden'
              : 'flex flex-col gap-5 border-t border-foreground/10 px-5 py-6 lg:hidden'
          }
          aria-label="Mobile primary"
        >
          {SITE_NAV.map(({ label, href }, i) => {
            const active = pathname === href || pathname.startsWith(href + '/')
            return (
              <Link
                key={href}
                ref={i === 0 ? firstLinkRef : undefined}
                href={href}
                onClick={() => setOpen(false)}
                className="font-mono text-xs uppercase tracking-[0.16em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-current={active ? 'page' : undefined}
              >
                {label}
              </Link>
            )
          })}
          <Link
            href="/archive"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 text-sm font-semibold text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Search size={14} aria-hidden /> Search the archive
          </Link>
        </nav>
      )}
    </header>
  )
}
