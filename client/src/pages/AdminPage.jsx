import {
  BarChart3,
  CheckCircle2,
  Clock3,
  ShieldAlert,
  Trash2
} from "lucide-react";
import toast from "react-hot-toast";
import AnalyticsCharts from "../components/AnalyticsCharts";
import CategoryBadge from "../components/CategoryBadge";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { useAnalytics } from "../hooks/useAnalytics";
import { useReports } from "../hooks/useReports";
import { getApiError } from "../services/api";
import { reportService } from "../services/reportService";
import { STATUS_OPTIONS } from "../utils/constants";
import { formatDate } from "../utils/format";

export default function AdminPage() {
  const { analytics } = useAnalytics();
  const { reports, setReports, error, isDemo } = useReports({ limit: 50 });

  const updateStatus = async (id, status) => {
    try {
      const updated = await reportService.updateReport(id, { status });
      setReports((current) =>
        current.map((report) => (report.id === id ? updated : report))
      );
      toast.success("Status updated");
    } catch (requestError) {
      toast.error(getApiError(requestError));
    }
  };

  const deleteReport = async (id) => {
    const confirmed = window.confirm("Delete this report permanently?");
    if (!confirmed) return;

    try {
      await reportService.deleteReport(id);
      setReports((current) => current.filter((report) => report.id !== id));
      toast.success("Report deleted");
    } catch (requestError) {
      toast.error(getApiError(requestError));
    }
  };

  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm font-bold uppercase text-civic-green">
          Admin panel
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-950 dark:text-white">
          Manage complaints and resolution status
        </h1>
      </div>

      {error || isDemo ? (
        <p className="rounded-lg bg-blue-50 px-4 py-3 text-sm font-semibold text-civic-blue dark:bg-blue-950/50 dark:text-blue-200">
          {error || "Showing seeded demo reports"}
        </p>
      ) : null}

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={BarChart3}
          label="Total complaints"
          value={analytics.total}
          helper="All citizen reports."
          tone="blue"
        />
        <StatCard
          icon={Clock3}
          label="Pending"
          value={analytics.pending}
          helper="Needs assignment."
          tone="rose"
        />
        <StatCard
          icon={ShieldAlert}
          label="In progress"
          value={analytics.inProgress}
          helper="Field teams responding."
          tone="amber"
        />
        <StatCard
          icon={CheckCircle2}
          label="Resolved"
          value={analytics.resolved}
          helper="Closed issues."
          tone="emerald"
        />
      </div>

      <AnalyticsCharts analytics={analytics} />

      <div className="soft-card overflow-hidden">
        <div className="border-b border-slate-200 p-5 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">
            Complaint queue
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Update status as municipal work moves forward.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
            <thead className="bg-slate-50 text-left dark:bg-slate-900">
              <tr>
                <th className="px-5 py-3 font-bold text-slate-700 dark:text-slate-200">
                  Issue
                </th>
                <th className="px-5 py-3 font-bold text-slate-700 dark:text-slate-200">
                  Category
                </th>
                <th className="px-5 py-3 font-bold text-slate-700 dark:text-slate-200">
                  Status
                </th>
                <th className="px-5 py-3 font-bold text-slate-700 dark:text-slate-200">
                  Date
                </th>
                <th className="px-5 py-3 font-bold text-slate-700 dark:text-slate-200">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {reports.map((report) => (
                <tr key={report.id} className="bg-white dark:bg-slate-950">
                  <td className="max-w-xs px-5 py-4">
                    <p className="font-semibold text-slate-950 dark:text-white">
                      {report.title}
                    </p>
                    <p className="mt-1 line-clamp-1 text-slate-500 dark:text-slate-400">
                      {report.address}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <CategoryBadge category={report.category} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-2">
                      <StatusBadge status={report.status} />
                      <select
                        className="field min-w-40"
                        value={report.status}
                        onChange={(event) =>
                          updateStatus(report.id, event.target.value)
                        }
                      >
                        {STATUS_OPTIONS.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600 dark:text-slate-300">
                    {formatDate(report.createdAt)}
                  </td>
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-700 transition hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
                      onClick={() => deleteReport(report.id)}
                      title="Delete report"
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
