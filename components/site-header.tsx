'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { ArrowRight, BookOpen, Menu, Search, X } from 'lucide-react'
import { ThemeToggle } from '@/components/ui/theme-toggle'

export const SITE_NAV = [
  { label: 'Archive', href: '/archive' },
  { label: 'Timeline', href: '/timeline' },
  { label: 'Biography', href: '/biography' },
  { label: 'Scholar', href: '/scholar' },
  { label: 'Resources', href: '/resources' },
  { label: 'About', href: '/about' },
] as const

type SiteHeaderProps = { variant?: 'default' | 'home' }

export function SiteHeader({ variant = 'default' }: SiteHeaderProps) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const panelId = useId()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const isHome = variant === 'home'

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 12))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    queueMicrotask(() => firstLinkRef.current?.focus())
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      data-scrolled={scrolled}
      className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl transition-[padding,background-color,border-color] duration-300 data-[scrolled=true]:border-border data-[scrolled=true]:bg-background/95"
    >
      <div className={`mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 transition-[padding] duration-300 lg:px-10 ${scrolled ? 'py-3' : 'py-4'}`}>
        <Link
          href="/"
          className="flex min-h-11 items-center gap-3 text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          onClick={() => setOpen(false)}
          aria-label="Ambedkar360 home"
        >
          <span className="flex size-9 items-center justify-center border border-accent/50 text-primary">
            <BookOpen size={17} aria-hidden />
          </span>
          <span className="font-serif text-xl tracking-[-0.04em] sm:text-2xl">
            Ambedkar<span className="text-accent">360</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
          {SITE_NAV.map(({ label, href }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`)
            return (
              <Link
                key={href}
                href={href}
                className={`relative flex min-h-11 items-center font-mono text-[10px] uppercase tracking-[0.13em] transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:text-foreground hover:after:scale-x-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${active ? 'text-foreground after:scale-x-100' : 'text-muted-foreground'}`}
                aria-current={active ? 'page' : undefined}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          {isHome && (
            <Link href="/archive" className="hidden min-h-11 items-center gap-2 bg-accent px-4 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-accent-foreground transition-colors hover:bg-primary-strong hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:inline-flex">
              Enter archive <ArrowRight size={14} aria-hidden />
            </Link>
          )}
          {!isHome && (
            <Link href="/archive" aria-label="Search the archive" className="hidden size-11 items-center justify-center border border-border text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:flex">
              <Search size={16} aria-hidden />
            </Link>
          )}
          <button
            ref={menuButtonRef}
            type="button"
            className="flex size-11 items-center justify-center border border-border text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring xl:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
          >
            {open ? <X size={19} aria-hidden /> : <Menu size={19} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id={panelId} className="border-t border-border bg-background px-5 py-4 lg:px-10 xl:hidden" aria-label="Mobile primary">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-1">
            {SITE_NAV.map(({ label, href }, index) => {
              const active = pathname === href || pathname.startsWith(`${href}/`)
              return (
                <Link
                  key={href}
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-12 items-center border-b border-border/70 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${active ? 'text-accent' : 'text-foreground'}`}
                  aria-current={active ? 'page' : undefined}
                >
                  {label}
                </Link>
              )
            })}
            <Link href="/archive" onClick={() => setOpen(false)} className="flex min-h-12 items-center gap-2 font-semibold text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <Search size={15} aria-hidden /> Search the archive
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
