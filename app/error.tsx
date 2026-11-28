'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-start justify-center px-5 py-24"
    >
      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
        Something went wrong
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em]">We could not load this page</h1>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">
        {error.message || 'An unexpected error occurred. You can try again.'}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 bg-accent px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-accent-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Try again
      </button>
    </main>
  )
}
