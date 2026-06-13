export default function Loading() {
  return (
    <div className="min-h-screen bg-bg-primary pt-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Hero skeleton */}
        <div className="mb-16 animate-pulse">
          <div className="mx-auto mb-6 h-4 w-32 rounded-full bg-white/5" />
          <div className="mx-auto mb-4 h-12 w-3/4 rounded-lg bg-white/5 md:h-16" />
          <div className="mx-auto h-12 w-1/2 rounded-lg bg-white/5" />
        </div>

        {/* Category pills */}
        <div className="mb-12 flex justify-center gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-9 w-24 rounded-full bg-white/5" />
          ))}
        </div>

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse rounded-xl border border-white/5 bg-bg-secondary p-5">
              <div className="mb-4 h-40 rounded-lg bg-white/5" />
              <div className="mb-3 h-4 w-16 rounded bg-white/5" />
              <div className="mb-2 h-5 w-3/4 rounded bg-white/5" />
              <div className="mb-4 h-4 w-full rounded bg-white/5" />
              <div className="flex items-center gap-2.5">
                <div className="h-7 w-7 rounded-full bg-white/5" />
                <div className="space-y-1.5">
                  <div className="h-3 w-20 rounded bg-white/5" />
                  <div className="h-2.5 w-24 rounded bg-white/5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
