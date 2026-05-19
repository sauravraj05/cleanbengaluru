import { ClipboardList } from "lucide-react";

export default function EmptyState({
  title = "No records found",
  message = "Try adjusting your filters or create a new report.",
  action
}) {
  return (
    <div className="soft-card flex flex-col items-center justify-center px-6 py-12 text-center">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-lg bg-emerald-50 text-civic-green dark:bg-emerald-950/50">
        <ClipboardList size={28} />
      </div>
      <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
        {message}
      </p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
