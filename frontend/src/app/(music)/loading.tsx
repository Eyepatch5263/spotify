export default function MusicLoading() {
  return (
    <div className="flex h-full flex-col gap-5 p-5 sm:p-7" aria-label="Loading listening room">
      <div className="skeleton-shimmer h-12 w-full rounded-2xl" />
      <div className="skeleton-shimmer h-[260px] w-full rounded-3xl" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="space-y-3">
            <div className="skeleton-shimmer aspect-square rounded-2xl" />
            <div className="skeleton-shimmer h-4 w-3/4 rounded-full" />
            <div className="skeleton-shimmer h-3 w-1/2 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
