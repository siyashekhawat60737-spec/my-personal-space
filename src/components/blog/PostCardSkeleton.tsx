export default function PostCardSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-white/5 bg-bg-secondary">
      {/* Image placeholder */}
      <div className="h-48 bg-white/5 md:h-56" />

      <div className="p-5">
        {/* Category pills */}
        <div className="mb-3 flex gap-2">
          <div className="h-5 w-16 rounded-full bg-white/5" />
          <div className="h-5 w-14 rounded-full bg-white/5" />
        </div>

        {/* Title */}
        <div className="mb-2 h-6 w-3/4 rounded bg-white/5" />
        <div className="mb-2 h-6 w-1/2 rounded bg-white/5" />

        {/* Excerpt */}
        <div className="mb-4 space-y-2">
          <div className="h-4 w-full rounded bg-white/5" />
          <div className="h-4 w-5/6 rounded bg-white/5" />
        </div>

        {/* Meta row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-full bg-white/5" />
            <div className="space-y-1.5">
              <div className="h-3 w-20 rounded bg-white/5" />
              <div className="h-2.5 w-24 rounded bg-white/5" />
            </div>
          </div>
          <div className="h-4 w-10 rounded bg-white/5" />
        </div>
      </div>
    </div>
  );
}
