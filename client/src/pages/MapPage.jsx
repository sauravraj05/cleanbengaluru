import { LocateFixed, MapPinned } from "lucide-react";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import CategoryBadge from "../components/CategoryBadge";
import MapPanel from "../components/MapPanel";
import StatusBadge from "../components/StatusBadge";
import { useGeolocation } from "../hooks/useGeolocation";
import { useReports } from "../hooks/useReports";
import { DEFAULT_CENTER } from "../utils/constants";

export default function MapPage() {
  const [nearby, setNearby] = useState(false);
  const geo = useGeolocation();
  const params = useMemo(
    () =>
      nearby
        ? {
            limit: 100,
            lat: geo.coordinates.lat,
            lng: geo.coordinates.lng,
            radiusKm: 10
          }
        : { limit: 100 },
    [geo.coordinates.lat, geo.coordinates.lng, nearby]
  );
  const { reports, loading, error, isDemo } = useReports(params);

  const handleNearby = async () => {
    await geo.getLocation();
    setNearby(true);
    toast.success("Showing reports within 10 km");
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-civic-green">
            Issue map
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-950 dark:text-white">
            See every report on OpenStreetMap
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
            Marker fill shows category and ring color shows resolution status.
          </p>
        </div>
        <button
          type="button"
          className="primary-button w-full sm:w-auto"
          onClick={handleNearby}
          disabled={geo.loading}
        >
          <LocateFixed size={18} />
          {geo.loading ? "Locating..." : "Browse nearby issues"}
        </button>
      </div>

      {error || isDemo ? (
        <p className="mb-5 rounded-lg bg-blue-50 px-4 py-3 text-sm font-semibold text-civic-blue dark:bg-blue-950/50 dark:text-blue-200">
          {error || "Showing seeded demo reports"}
        </p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <MapPanel
          reports={reports}
          heightClass="h-[68vh] min-h-[520px]"
          center={nearby ? geo.coordinates : DEFAULT_CENTER}
          zoom={nearby ? 13 : 12}
        />

        <aside className="soft-card max-h-[68vh] overflow-auto p-4">
          <div className="mb-4 flex items-center gap-2">
            <MapPinned className="text-civic-green" size={20} />
            <h2 className="font-bold text-slate-950 dark:text-white">
              {loading ? "Loading reports" : `${reports.length} mapped reports`}
            </h2>
          </div>

          <div className="space-y-3">
            {reports.map((report) => (
              <div
                key={report.id}
                className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="mb-2 flex flex-wrap gap-2">
                  <CategoryBadge category={report.category} />
                  <StatusBadge status={report.status} />
                </div>
                <h3 className="font-semibold text-slate-950 dark:text-white">
                  {report.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {report.address}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
