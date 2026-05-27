function UserSkeleton() {
  return (
    <div className="glass-panel overflow-hidden rounded-3xl p-4">
      <div className="flex gap-4">
        <div className="skeleton-shimmer h-20 w-20 rounded-2xl" />
        <div className="flex-1 space-y-3">
          <div className="skeleton-shimmer h-4 w-24 rounded-full" />
          <div className="skeleton-shimmer h-6 w-3/4 rounded-full" />
          <div className="skeleton-shimmer h-4 w-full rounded-full" />
          <div className="skeleton-shimmer h-4 w-5/6 rounded-full" />
          <div className="skeleton-shimmer h-4 w-2/3 rounded-full" />
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[color:var(--border)] pt-4">
        <div className="skeleton-shimmer h-4 w-24 rounded-full" />
        <div className="skeleton-shimmer h-8 w-28 rounded-full" />
      </div>
    </div>
  )
}

export default UserSkeleton