export default function SkeletonCard() {
  return (
    <div className="soft-card overflow-hidden">
      <div className="h-44 animate-pulse bg-slate-200 dark:bg-slate-800" />
      <div className="space-y-4 p-5">
        <div className="h-4 w-3/5 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-3 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-3 w-4/5 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        <div className="flex gap-2">
          <div className="h-7 w-24 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-7 w-24 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </div>
  );
}
