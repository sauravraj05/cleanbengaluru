export default function LoadingSpinner({ label = "Loading" }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-slate-600 dark:text-slate-300">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-100 border-t-civic-green dark:border-slate-700 dark:border-t-emerald-400" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}
