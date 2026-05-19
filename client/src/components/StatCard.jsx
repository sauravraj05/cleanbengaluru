import { ArrowUpRight } from "lucide-react";

export default function StatCard({
  icon: Icon = ArrowUpRight,
  label,
  value,
  helper,
  tone = "emerald"
}) {
  const tones = {
    emerald: "bg-emerald-50 text-civic-green dark:bg-emerald-950/50 dark:text-emerald-200",
    blue: "bg-blue-50 text-civic-blue dark:bg-blue-950/50 dark:text-blue-200",
    amber: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-200",
    rose: "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-200"
  };

  return (
    <div className="soft-card p-5 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {label}
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">
            {value}
          </p>
        </div>
        <div className={`grid h-11 w-11 place-items-center rounded-lg ${tones[tone]}`}>
          <Icon size={21} />
        </div>
      </div>
      {helper ? (
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
          {helper}
        </p>
      ) : null}
    </div>
  );
}
