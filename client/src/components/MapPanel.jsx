import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { Link } from "react-router-dom";
import CategoryBadge from "./CategoryBadge";
import StatusBadge from "./StatusBadge";
import { CATEGORY_META, DEFAULT_CENTER, STATUS_META } from "../utils/constants";
import { formatDate } from "../utils/format";

const createMarkerIcon = (report) =>
  L.divIcon({
    className: "clean-marker",
    html: `<span class="marker-pin" style="--fill: ${
      CATEGORY_META[report.category]?.marker || "#11936a"
    }; --ring: ${STATUS_META[report.status]?.ring || "#22c55e"}"></span>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -14]
  });

export default function MapPanel({
  reports = [],
  heightClass = "h-[520px]",
  center = DEFAULT_CENTER,
  zoom = 12,
  showLinks = true
}) {
  const validReports = reports.filter(
    (report) =>
      Number.isFinite(Number(report.latitude)) &&
      Number.isFinite(Number(report.longitude))
  );

  const mapCenter = validReports.length
    ? [validReports[0].latitude, validReports[0].longitude]
    : [center.lat, center.lng];

  return (
    <div className={`soft-card overflow-hidden p-2 ${heightClass}`}>
      <MapContainer center={mapCenter} zoom={zoom} scrollWheelZoom>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {validReports.map((report) => (
          <Marker
            key={report.id}
            position={[report.latitude, report.longitude]}
            icon={createMarkerIcon(report)}
          >
            <Popup minWidth={240}>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <CategoryBadge category={report.category} />
                  <StatusBadge status={report.status} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-950">
                    {report.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {report.address}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Reported {formatDate(report.createdAt)}
                  </p>
                </div>
                {showLinks ? (
                  <Link
                    to={`/reports/${report.id}`}
                    className="inline-flex rounded-lg bg-civic-green px-3 py-2 text-sm font-semibold text-white"
                  >
                    Open report
                  </Link>
                ) : null}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
