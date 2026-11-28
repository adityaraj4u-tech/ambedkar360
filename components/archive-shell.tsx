import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export function ArchiveShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  )
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
      {children}
    </p>
  )
}

export function Rule() {
  return <div className="h-px bg-foreground/10" />
}
