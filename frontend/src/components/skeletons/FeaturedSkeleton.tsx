const FeaturedGridSkeleton = () => (
  <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" aria-label="Loading music picks">
    {Array.from({ length: 5 }).map((_, index) => (
      <div key={index} className="space-y-3 rounded-[18px] border border-white/[0.04] p-2.5 sm:p-3">
        <div className="skeleton-shimmer aspect-square rounded-[14px]" />
        <div className="skeleton-shimmer h-3.5 w-4/5 rounded-full" />
        <div className="skeleton-shimmer h-3 w-2/3 rounded-full" />
      </div>
    ))}
  </div>
);

export default FeaturedGridSkeleton;
