import { FileImage, LocateFixed, MapPin, Send } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import MapPanel from "../components/MapPanel";
import { useGeolocation } from "../hooks/useGeolocation";
import { getApiError } from "../services/api";
import { reportService } from "../services/reportService";
import { CATEGORY_OPTIONS, DEFAULT_CENTER } from "../utils/constants";

export default function ReportIssuePage() {
  const navigate = useNavigate();
  const geo = useGeolocation();
  const [submitting, setSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "WASTE",
    latitude: DEFAULT_CENTER.lat,
    longitude: DEFAULT_CENTER.lng,
    address: ""
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload a valid image file.");
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleLocate = async () => {
    const coordinates = await geo.getLocation();
    setForm((current) => ({
      ...current,
      latitude: coordinates.lat,
      longitude: coordinates.lng
    }));
    toast.success("Location selected");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    if (imageFile) formData.append("image", imageFile);

    try {
      const report = await reportService.createReport(formData);
      toast.success("Report submitted successfully");
      navigate(`/reports/${report.id}`);
    } catch (error) {
      toast.error(getApiError(error));
    } finally {
      setSubmitting(false);
    }
  };

  const previewReport = {
    id: "preview",
    title: form.title || "Selected issue location",
    description: form.description || "Preview marker",
    category: form.category,
    status: "PENDING",
    latitude: Number(form.latitude),
    longitude: Number(form.longitude),
    address: form.address || "Bengaluru",
    createdAt: new Date().toISOString()
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-bold uppercase text-civic-green">
          Report issue
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-950 dark:text-white">
          Add a civic complaint with photo and location
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          The report becomes visible on the public feed and map once submitted.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <form className="soft-card grid gap-5 p-6" onSubmit={handleSubmit}>
          <div>
            <label className="label" htmlFor="title">
              Title
            </label>
            <input
              className="field mt-1"
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Overflowing garbage bin near bus stop"
              required
            />
          </div>

          <div>
            <label className="label" htmlFor="description">
              Description
            </label>
            <textarea
              className="field mt-1 min-h-32 resize-y"
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Share what happened, visible risks, and nearby landmarks."
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="category">
                Category
              </label>
              <select
                className="field mt-1"
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                {CATEGORY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label" htmlFor="image">
                Photo
              </label>
              <label className="mt-1 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-civic-green hover:text-civic-green dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                <FileImage size={18} />
                Upload image
                <input
                  id="image"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  className="sr-only"
                  onChange={handleImage}
                />
              </label>
            </div>
          </div>

          {imagePreview ? (
            <img
              src={imagePreview}
              alt="Issue preview"
              className="h-56 w-full rounded-lg object-cover"
            />
          ) : null}

          <div>
            <label className="label" htmlFor="address">
              Address or landmark
            </label>
            <textarea
              className="field mt-1 min-h-24 resize-y"
              id="address"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Example: Near Indiranagar Metro Gate B, Bengaluru"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="latitude">
                Latitude
              </label>
              <input
                className="field mt-1"
                id="latitude"
                name="latitude"
                type="number"
                step="any"
                value={form.latitude}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="label" htmlFor="longitude">
                Longitude
              </label>
              <input
                className="field mt-1"
                id="longitude"
                name="longitude"
                type="number"
                step="any"
                value={form.longitude}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {geo.error ? (
            <p className="rounded-lg bg-amber-50 p-3 text-sm font-medium text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
              {geo.error}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="secondary-button"
              onClick={handleLocate}
              disabled={geo.loading}
            >
              <LocateFixed size={18} />
              {geo.loading ? "Locating..." : "Use my location"}
            </button>
            <button className="primary-button flex-1" disabled={submitting}>
              <Send size={18} />
              {submitting ? "Submitting..." : "Submit report"}
            </button>
          </div>
        </form>

        <div className="space-y-5">
          <div className="soft-card p-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-blue-50 text-civic-blue dark:bg-blue-950/50">
                <MapPin size={22} />
              </div>
              <div>
                <h2 className="font-bold text-slate-950 dark:text-white">
                  Location preview
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Marker color follows the selected category.
                </p>
              </div>
            </div>
            <MapPanel
              key={`${form.latitude}-${form.longitude}`}
              reports={[previewReport]}
              heightClass="h-[430px]"
              center={{ lat: Number(form.latitude), lng: Number(form.longitude) }}
              zoom={14}
              showLinks={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
