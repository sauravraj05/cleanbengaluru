import { CheckCircle2, Clock3, Loader2 } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { formatDateTime } from "../utils/format";

const statusIcon = {
  PENDING: Clock3,
  IN_PROGRESS: Loader2,
  RESOLVED: CheckCircle2
};

export default function Timeline({ reports = [] }) {
  if (!reports.length) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400">
        No recent activity yet.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {reports.slice(0, 5).map((report) => {
        const Icon = statusIcon[report.status] || Clock3;
        return (
          <div key={report.id} className="flex gap-3">
            <div className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-50 text-civic-green dark:bg-emerald-950/50">
              <Icon size={17} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="truncate font-semibold text-slate-900 dark:text-white">
                  {report.title}
                </p>
                <StatusBadge status={report.status} />
              </div>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {formatDateTime(report.updatedAt || report.createdAt)}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
