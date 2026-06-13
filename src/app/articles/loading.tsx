export default function ArticlesLoading() {
  return (
    <div className="min-h-screen bg-bg-primary pt-28">
      <div className="mx-auto max-w-6xl px-6 pb-20">
        {/* Header */}
        <div className="mb-10 animate-pulse">
          <div className="mb-2 h-10 w-48 rounded-lg bg-white/5" />
          <div className="h-4 w-64 rounded bg-white/5" />
        </div>

        {/* Search */}
        <div className="mb-6 h-12 w-full max-w-md animate-pulse rounded-full bg-white/5" />

        {/* Category pills */}
        <div className="mb-8 flex gap-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-8 w-20 animate-pulse rounded-full bg-white/5" />
          ))}
        </div>

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="animate-pulse rounded-xl border border-white/5 bg-bg-secondary p-5">
              <div className="mb-4 h-44 rounded-lg bg-white/5" />
              <div className="mb-3 flex gap-2">
                <div className="h-5 w-16 rounded-full bg-white/5" />
                <div className="h-5 w-14 rounded-full bg-white/5" />
              </div>
              <div className="mb-2 h-5 w-3/4 rounded bg-white/5" />
              <div className="mb-4 space-y-2">
                <div className="h-4 w-full rounded bg-white/5" />
                <div className="h-4 w-5/6 rounded bg-white/5" />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-7 w-7 rounded-full bg-white/5" />
                  <div className="space-y-1.5">
                    <div className="h-3 w-20 rounded bg-white/5" />
                    <div className="h-2.5 w-28 rounded bg-white/5" />
                  </div>
                </div>
                <div className="h-4 w-10 rounded bg-white/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
