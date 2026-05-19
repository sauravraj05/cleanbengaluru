import {
  ArrowUp,
  CalendarDays,
  Eye,
  MapPin,
  UserRound
} from "lucide-react";
import { Link } from "react-router-dom";
import CategoryBadge from "./CategoryBadge";
import StatusBadge from "./StatusBadge";
import { formatDate } from "../utils/format";

export default function IssueCard({ report, onUpvote }) {
  return (
    <article className="soft-card flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
        {report.imageUrl ? (
          <img
            src={report.imageUrl}
            alt={report.title}
            className="h-full w-full object-cover transition duration-300 hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="grid h-full place-items-center bg-gradient-to-br from-emerald-100 via-sky-100 to-white text-sm font-semibold text-civic-green dark:from-emerald-950 dark:via-blue-950 dark:to-slate-900">
            CleanBengaluru
          </div>
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <CategoryBadge category={report.category} />
          <StatusBadge status={report.status} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-lg font-bold text-slate-950 dark:text-white">
          {report.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
          {report.description}
        </p>

        <div className="mt-4 space-y-2 text-sm text-slate-500 dark:text-slate-400">
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 shrink-0 text-civic-green" size={16} />
            <span className="line-clamp-2">{report.address}</span>
          </p>
          <p className="flex items-center gap-2">
            <CalendarDays className="text-civic-blue" size={16} />
            {formatDate(report.createdAt)}
          </p>
          <p className="flex items-center gap-2">
            <UserRound className="text-slate-400" size={16} />
            {report.reportedBy?.name || "Citizen"}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            className="secondary-button px-3"
            onClick={() => onUpvote?.(report.id)}
            title="Upvote priority"
          >
            <ArrowUp size={16} />
            {report.upvotes || 0}
          </button>
          <Link className="primary-button px-3" to={`/reports/${report.id}`}>
            <Eye size={16} />
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
