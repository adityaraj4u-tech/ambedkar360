import type { Metadata } from 'next'
import { createElement } from 'react'
import { ArchiveShell, Eyebrow } from '@/components/archive-shell'

export const metadata: Metadata = {
  title: 'Timeline | Ambedkar360',
  description: 'A selective chronology of the places, movements, and texts that shaped Dr. B. R. Ambedkar\u2019s public life.',
}

const events = [
  { id: '1891', year: '1891', title: 'Birth in Mhow', copy: 'Bhimrao Ramji Ambedkar is born into a Mahar family, beginning a life that would reshape the meaning of citizenship in India.' },
  { id: '1913', year: '1913', title: 'Columbia University', copy: 'Ambedkar begins his graduate studies in New York, encountering new traditions of democracy and social thought.' },
  { id: '1927', year: '1927', title: 'Mahad Satyagraha', copy: 'He leads a public movement for the right to access water, making equality a visible and collective demand.' },
  { id: '1932', year: '1932', title: 'Poona Pact', copy: 'After the Communal Award, Ambedkar negotiates the Poona Pact with Gandhi, shaping reserved representation for the depressed classes in the legislatures.' },
  { id: '1936', year: '1936', title: 'Annihilation of Caste', copy: 'The undelivered speech becomes one of the most powerful critiques of caste ever written.' },
  { id: '1947', year: '1947', title: 'Constitutional Assembly', copy: 'Ambedkar becomes chairman of the Drafting Committee of the Constitution of India.' },
  { id: '1956', year: '1956', title: 'Dhamma and legacy', copy: 'He embraces Buddhism in Nagpur and leaves behind a body of work still in active conversation.' },
] as const

function TimelineItem({ event }: { event: (typeof events)[number] }) {
  return createElement(
    'article',
    { id: event.id, className: 'relative scroll-mt-28 pb-14 last:pb-0' },
    createElement('span', {
      className: 'absolute -left-[2.05rem] top-0 size-2 rounded-full bg-accent ring-8 ring-background sm:-left-[3.05rem]',
    }),
    createElement('p', { className: 'font-mono text-sm font-bold text-accent' }, event.year),
    createElement('h2', { className: 'mt-2 text-3xl font-semibold tracking-[-0.04em]' }, event.title),
    createElement('p', { className: 'mt-3 max-w-2xl text-sm leading-7 text-muted-foreground' }, event.copy),
  )
}

export default function TimelinePage() {
  return (
    <ArchiveShell>
      <main id="main-content" className="mx-auto max-w-5xl px-5 py-16 lg:px-8 lg:py-24">
        <Eyebrow>A life in public thought</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-6xl font-semibold tracking-[-0.07em] sm:text-8xl">
          A timeline of becoming.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">
          A selective chronology of the places, movements, and texts that shaped Ambedkar&apos;s public life.
        </p>
        <div className="mt-20 border-l border-foreground/15 pl-7 sm:pl-12">
          {events.map((event) => (
            <TimelineItem key={event.id} event={event} />
          ))}
        </div>
      </main>
    </ArchiveShell>
  )
}
