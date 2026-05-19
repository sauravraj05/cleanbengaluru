import {
  ArrowRight,
  BarChart3,
  Camera,
  CheckCircle2,
  MapPinned,
  Megaphone,
  Search,
  ShieldCheck,
  TimerReset
} from "lucide-react";
import { Link } from "react-router-dom";
import AnalyticsCharts from "../components/AnalyticsCharts";
import IssueCard from "../components/IssueCard";
import StatCard from "../components/StatCard";
import { useAnalytics } from "../hooks/useAnalytics";
import { useReports } from "../hooks/useReports";
import { formatCategory } from "../utils/format";

const heroImage =
  "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=1800&q=80";

const steps = [
  {
    title: "Capture the issue",
    text: "Add a photo, short description, category, and location from mobile or desktop.",
    icon: Camera
  },
  {
    title: "Track progress",
    text: "Citizens and admins can see status changes from pending to resolved.",
    icon: TimerReset
  },
  {
    title: "Fix with visibility",
    text: "Public maps and dashboards help teams prioritize repeated local issues.",
    icon: CheckCircle2
  }
];

const features = [
  {
    title: "Public issue feed",
    text: "Search, filter, and browse civic complaints by status, category, or locality.",
    icon: Search
  },
  {
    title: "Map-first reporting",
    text: "OpenStreetMap markers show exact issue locations across Bengaluru neighborhoods.",
    icon: MapPinned
  },
  {
    title: "Admin resolution tools",
    text: "Admins can update progress, delete fake reports, and monitor city analytics.",
    icon: ShieldCheck
  }
];

export default function LandingPage() {
  const { analytics } = useAnalytics();
  const { reports } = useReports({ limit: 3 });

  return (
    <>
      <section className="relative isolate min-h-[76vh] overflow-hidden bg-slate-950 text-white">
        <img
          src={heroImage}
          alt="Clean civic street with healthcare and city workers"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-slate-950/70" />
        <div className="mx-auto flex max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-3 py-1.5 text-sm font-semibold backdrop-blur">
              <Megaphone size={16} />
              Bengaluru civic reporting, made transparent
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              CleanBengaluru
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-100">
              Report garbage overflow, potholes, waterlogging, streetlight
              failures, drainage issues, and illegal dumping with location,
              photos, public tracking, and admin resolution tools.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="primary-button" to="/report">
                Report an issue <ArrowRight size={18} />
              </Link>
              <Link className="secondary-button border-white/40 bg-white/10 text-white hover:border-white hover:text-white" to="/map">
                View public map <MapPinned size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-10 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <StatCard
          icon={BarChart3}
          label="Total complaints"
          value={analytics.total}
          helper="Reports visible to citizens and city teams."
          tone="blue"
        />
        <StatCard
          icon={TimerReset}
          label="Pending"
          value={analytics.pending}
          helper="Needs triage or municipal action."
          tone="rose"
        />
        <StatCard
          icon={CheckCircle2}
          label="Resolved"
          value={analytics.resolved}
          helper="Issues marked fixed by admins."
          tone="emerald"
        />
        <StatCard
          icon={Megaphone}
          label="Top category"
          value={formatCategory(analytics.mostAffectedCategory)}
          helper="Highest current complaint volume."
          tone="amber"
        />
      </section>

      <section className="bg-white/70 py-14 dark:bg-slate-950/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase text-civic-green">
              How it works
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-950 dark:text-white">
              Civic action in three clear steps
            </h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="soft-card p-6">
                  <div className="grid h-12 w-12 place-items-center rounded-lg bg-emerald-50 text-civic-green dark:bg-emerald-950/60">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-950 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase text-civic-blue">
            Platform features
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-950 dark:text-white">
            Practical tools for citizens and admins
          </h2>
          <div className="mt-7 space-y-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="flex gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-blue-50 text-civic-blue dark:bg-blue-950/60">
                    <Icon size={21} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-950 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {feature.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <AnalyticsCharts analytics={analytics} />
      </section>

      <section className="bg-civic-mist py-14 dark:bg-slate-900/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase text-civic-green">
                Recent reports
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-slate-950 dark:text-white">
                What citizens are reporting now
              </h2>
            </div>
            <Link className="secondary-button" to="/reports">
              Browse all reports <ArrowRight size={17} />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {reports.slice(0, 3).map((report) => (
              <IssueCard key={report.id} report={report} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
