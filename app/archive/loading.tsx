export default function ArchiveLoading() {
  return (
    <div className="min-h-screen bg-background px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl animate-pulse space-y-6">
        <div className="h-4 w-32 rounded bg-muted" />
        <div className="h-16 w-2/3 max-w-lg rounded bg-muted" />
        <div className="h-12 w-full rounded bg-muted" />
        <div className="grid gap-4 xl:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-40 rounded border border-foreground/10 bg-card" />
          ))}
        </div>
      </div>
    </div>
  )
}
