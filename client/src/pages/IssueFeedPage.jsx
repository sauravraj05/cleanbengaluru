import { Filter, Search } from "lucide-react";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import EmptyState from "../components/EmptyState";
import IssueCard from "../components/IssueCard";
import SkeletonCard from "../components/SkeletonCard";
import { useAuth } from "../context/AuthContext";
import { useReports } from "../hooks/useReports";
import { getApiError } from "../services/api";
import { reportService } from "../services/reportService";
import { CATEGORY_OPTIONS, STATUS_OPTIONS } from "../utils/constants";

export default function IssueFeedPage() {
  const { isAuthenticated } = useAuth();
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    search: "",
    category: "ALL",
    status: "ALL",
    sort: "newest"
  });

  const params = useMemo(
    () => ({
      ...filters,
      page,
      limit: 9
    }),
    [filters, page]
  );

  const { reports, setReports, pagination, loading, error, isDemo } =
    useReports(params);

  const handleFilter = (event) => {
    const { name, value } = event.target;
    setPage(1);
    setFilters((current) => ({ ...current, [name]: value }));
  };

  const handleUpvote = async (id) => {
    if (!isAuthenticated) {
      toast.error("Login to upvote a report.");
      return;
    }

    try {
      const updated = await reportService.upvoteReport(id);
      setReports((current) =>
        current.map((report) =>
          report.id === id ? { ...report, upvotes: updated.upvotes } : report
        )
      );
      toast.success("Priority upvote added");
    } catch (requestError) {
      toast.error(getApiError(requestError));
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-civic-green">
            Public issue feed
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-950 dark:text-white">
            Track civic complaints across Bengaluru
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
            Filter by category, status, or locality and open any report for full
            details.
          </p>
        </div>
        {isDemo || error ? (
          <p className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-civic-blue dark:bg-blue-950/50 dark:text-blue-200">
            {error || "Showing seeded demo reports"}
          </p>
        ) : null}
      </div>

      <div className="soft-card mb-7 grid gap-3 p-4 md:grid-cols-[1.4fr_0.8fr_0.8fr_0.7fr]">
        <label className="relative block">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            className="field pl-10"
            name="search"
            value={filters.search}
            onChange={handleFilter}
            placeholder="Search title, location, or description"
          />
        </label>
        <select
          className="field"
          name="category"
          value={filters.category}
          onChange={handleFilter}
          aria-label="Filter by category"
        >
          <option value="ALL">All categories</option>
          {CATEGORY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select
          className="field"
          name="status"
          value={filters.status}
          onChange={handleFilter}
          aria-label="Filter by status"
        >
          <option value="ALL">All statuses</option>
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select
          className="field"
          name="sort"
          value={filters.sort}
          onChange={handleFilter}
          aria-label="Sort reports"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>
      </div>

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : reports.length ? (
        <>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reports.map((report) => (
              <IssueCard
                key={report.id}
                report={report}
                onUpvote={handleUpvote}
              />
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white/80 p-4 dark:border-slate-800 dark:bg-slate-900/70 sm:flex-row">
            <p className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <Filter size={16} />
              Page {pagination.page} of {Math.max(pagination.totalPages, 1)} ·{" "}
              {pagination.total} reports
            </p>
            <div className="flex gap-2">
              <button
                className="secondary-button"
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((current) => Math.max(current - 1, 1))}
              >
                Previous
              </button>
              <button
                className="primary-button"
                type="button"
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((current) => current + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </>
      ) : (
        <EmptyState
          title="No matching reports"
          message="Try another category, status, or location keyword."
        />
      )}
    </section>
  );
}
