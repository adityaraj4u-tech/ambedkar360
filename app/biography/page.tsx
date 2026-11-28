import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Quote } from 'lucide-react'
import { ArchiveShell, Eyebrow } from '@/components/archive-shell'

export const metadata: Metadata = {
  title: 'Biography | Ambedkar360',
  description: 'The life and public work of Dr. Bhimrao Ramji Ambedkar — lawyer, economist, constitutionalist, and organiser.',
}

export default function BiographyPage() {
  return (
    <ArchiveShell>
      <main id="main-content">
        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:px-8 lg:py-24">
          <div>
            <Eyebrow>Dr. Bhimrao Ramji Ambedkar</Eyebrow>
            <h1 className="mt-5 text-6xl font-semibold leading-[0.92] tracking-[-0.07em] sm:text-8xl">
              The work of becoming free.
            </h1>
          </div>
          <div className="border-t border-foreground/15 pt-6">
            <p className="text-xl leading-8">
              Ambedkar&apos;s life was not a journey from marginality to power. It was a sustained argument that a democracy is only as free as the people it has taught itself to exclude.
            </p>
            <p className="mt-7 text-sm leading-7 text-muted-foreground">
              Lawyer, economist, constitutionalist, writer, and organiser, he treated knowledge as a public instrument. His archive crosses disciplines because his questions did too: who belongs, who decides, and what must change before liberty can be real?
            </p>
            <Link href="/timeline" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent">
              Explore the timeline <ArrowRight size={15} />
            </Link>
          </div>
        </section>
        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-2 lg:px-8">
            <div>
              <Quote className="text-accent" size={34} />
              <p className="mt-6 max-w-lg font-serif text-4xl leading-tight">
                “I measure the progress of a community by the degree of progress which women have achieved.”
              </p>
            </div>
            <div className="grid gap-6 text-sm leading-7 text-primary-foreground/70">
              <p>
                <span className="text-primary-foreground">1891—1913</span>
                <br />
                Education in Bombay and abroad made scholarship a means of resistance.
              </p>
              <p>
                <span className="text-primary-foreground">1920—1946</span>
                <br />
                Public movements, journalism, and political organising turned rights into demands.
              </p>
              <p>
                <span className="text-primary-foreground">1947—1956</span>
                <br />
                Constitution-making and the turn to Dhamma widened the horizon of social democracy.
              </p>
            </div>
          </div>
        </section>
      </main>
    </ArchiveShell>
  )
}
