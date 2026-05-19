import {
  ArrowLeft,
  ArrowUp,
  CalendarClock,
  CheckCircle2,
  Clock3,
  MapPin,
  UserRound
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";
import CategoryBadge from "../components/CategoryBadge";
import EmptyState from "../components/EmptyState";
import LoadingSpinner from "../components/LoadingSpinner";
import MapPanel from "../components/MapPanel";
import StatusBadge from "../components/StatusBadge";
import { useAuth } from "../context/AuthContext";
import { getApiError } from "../services/api";
import { reportService } from "../services/reportService";
import { STATUS_META } from "../utils/constants";
import { formatDateTime } from "../utils/format";
import { demoReports } from "../utils/mockData";

const progress = ["PENDING", "IN_PROGRESS", "RESOLVED"];

export default function ReportDetailsPage() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    reportService
      .getReport(id)
      .then((data) => {
        if (active) setReport(data);
      })
      .catch(() => {
        if (!active) return;
        setReport(demoReports.find((item) => item.id === id) || null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const activeStep = useMemo(
    () => Math.max(progress.indexOf(report?.status), 0),
    [report?.status]
  );

  const handleUpvote = async () => {
    if (!isAuthenticated) {
      toast.error("Login to upvote a report.");
      return;
    }

    try {
      const updated = await reportService.upvoteReport(report.id);
      setReport((current) => ({ ...current, upvotes: updated.upvotes }));
      toast.success("Priority upvote added");
    } catch (error) {
      toast.error(getApiError(error));
    }
  };

  if (loading) {
    return <LoadingSpinner label="Opening report" />;
  }

  if (!report) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <EmptyState
          title="Report not found"
          message="The report may have been removed or the link is invalid."
          action={
            <Link className="primary-button" to="/reports">
              Back to reports
            </Link>
          }
        />
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link className="secondary-button mb-6" to="/reports">
        <ArrowLeft size={17} />
        Back to feed
      </Link>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <article className="soft-card overflow-hidden">
          {report.imageUrl ? (
            <img
              src={report.imageUrl}
              alt={report.title}
              className="h-72 w-full object-cover"
            />
          ) : null}
          <div className="p-6">
            <div className="mb-4 flex flex-wrap gap-2">
              <CategoryBadge category={report.category} />
              <StatusBadge status={report.status} />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-950 dark:text-white">
              {report.title}
            </h1>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
              {report.description}
            </p>

            <div className="mt-6 grid gap-4 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-2">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 text-civic-green" size={18} />
                {report.address}
              </p>
              <p className="flex items-center gap-2">
                <UserRound className="text-civic-blue" size={18} />
                {report.reportedBy?.name || "Citizen"}
              </p>
              <p className="flex items-center gap-2">
                <CalendarClock className="text-amber-600" size={18} />
                {formatDateTime(report.createdAt)}
              </p>
              <button
                type="button"
                className="secondary-button w-fit"
                onClick={handleUpvote}
              >
                <ArrowUp size={17} />
                {report.upvotes || 0} upvotes
              </button>
            </div>
          </div>
        </article>

        <div className="space-y-6">
          <div className="soft-card p-5">
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              Status progress
            </h2>
            <div className="mt-5 space-y-4">
              {progress.map((status, index) => {
                const complete = index <= activeStep;
                const Icon = complete ? CheckCircle2 : Clock3;
                return (
                  <div key={status} className="flex items-center gap-3">
                    <div
                      className={`grid h-10 w-10 place-items-center rounded-lg ${
                        complete
                          ? "bg-emerald-50 text-civic-green dark:bg-emerald-950/50"
                          : "bg-slate-100 text-slate-400 dark:bg-slate-800"
                      }`}
                    >
                      <Icon size={19} />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-white">
                        {STATUS_META[status].label}
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {complete ? "Completed or active" : "Waiting"}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <MapPanel
            reports={[report]}
            heightClass="h-[380px]"
            center={{ lat: report.latitude, lng: report.longitude }}
            zoom={15}
            showLinks={false}
          />
        </div>
      </div>
    </section>
  );
}
