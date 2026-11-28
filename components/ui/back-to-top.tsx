'use client'

import { ArrowUp } from 'lucide-react'

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({
        top: 0,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      })}
      className="inline-flex min-h-11 items-center gap-2 border-b border-accent pb-1 font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-foreground transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      Back to top <ArrowUp size={14} aria-hidden />
    </button>
  )
}
