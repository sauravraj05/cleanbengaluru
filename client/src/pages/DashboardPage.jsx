import {
  CheckCircle2,
  ClipboardList,
  Clock3,
  FilePlus2,
  ShieldCheck
} from "lucide-react";
import { Link } from "react-router-dom";
import AnalyticsCharts from "../components/AnalyticsCharts";
import IssueCard from "../components/IssueCard";
import StatCard from "../components/StatCard";
import Timeline from "../components/Timeline";
import { useAuth } from "../context/AuthContext";
import { useAnalytics } from "../hooks/useAnalytics";
import { useReports } from "../hooks/useReports";
import { buildAvatarUrl, formatCategory } from "../utils/format";

export default function DashboardPage() {
  const { user, isAdmin } = useAuth();
  const { analytics } = useAnalytics();
  const { reports, isDemo, error } = useReports({ limit: 50 });
  const myReports = isDemo
    ? reports
    : reports.filter((report) => report.reportedBy?.id === user?.id);

  const pending = myReports.filter((report) => report.status === "PENDING").length;
  const resolved = myReports.filter((report) => report.status === "RESOLVED").length;

  return (
    <div className="space-y-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-civic-green">
            Citizen dashboard
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-950 dark:text-white">
            Welcome, {user?.name}
          </h1>
        </div>
        <Link className="primary-button" to="/report">
          <FilePlus2 size={18} />
          New report
        </Link>
      </div>

      {error || isDemo ? (
        <p className="rounded-lg bg-blue-50 px-4 py-3 text-sm font-semibold text-civic-blue dark:bg-blue-950/50 dark:text-blue-200">
          {error || "Showing seeded demo reports"}
        </p>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="soft-card p-5">
          <div className="flex items-center gap-4">
            <img
              src={buildAvatarUrl(user?.name)}
              alt={user?.name || "Profile avatar"}
              className="h-16 w-16 rounded-lg"
            />
            <div>
              <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                {user?.name}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {user?.email}
              </p>
              <p className="mt-2 inline-flex items-center gap-2 rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-civic-green dark:bg-emerald-950/50">
                <ShieldCheck size={14} />
                {user?.role}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            icon={ClipboardList}
            label="Your reports"
            value={myReports.length}
            helper="Total reports submitted."
            tone="blue"
          />
          <StatCard
            icon={Clock3}
            label="Pending"
            value={pending}
            helper="Awaiting civic action."
            tone="rose"
          />
          <StatCard
            icon={CheckCircle2}
            label="Resolved"
            value={resolved}
            helper="Marked complete."
            tone="emerald"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={ClipboardList}
          label="City complaints"
          value={analytics.total}
          helper="All public reports."
          tone="blue"
        />
        <StatCard
          icon={Clock3}
          label="City pending"
          value={analytics.pending}
          helper="Needs follow-up."
          tone="rose"
        />
        <StatCard
          icon={CheckCircle2}
          label="City resolved"
          value={analytics.resolved}
          helper="Closed by admins."
          tone="emerald"
        />
        <StatCard
          icon={ShieldCheck}
          label="Most affected"
          value={formatCategory(analytics.mostAffectedCategory)}
          helper="Highest category volume."
          tone="amber"
        />
      </div>

      <AnalyticsCharts analytics={analytics} />

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="soft-card p-5">
          <h2 className="mb-5 text-lg font-bold text-slate-950 dark:text-white">
            Recent activity
          </h2>
          <Timeline reports={myReports} />
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              Recent reports
            </h2>
            {isAdmin ? (
              <Link className="text-sm font-bold text-civic-green" to="/admin">
                Open admin
              </Link>
            ) : null}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {myReports.slice(0, 2).map((report) => (
              <IssueCard key={report.id} report={report} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
