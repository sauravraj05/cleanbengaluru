export const APP_NAME = "CleanBengaluru";

export const DEFAULT_CENTER = {
  lat: 12.9716,
  lng: 77.5946
};

export const CATEGORY_META = {
  WASTE: {
    label: "Waste",
    tone: "emerald",
    marker: "#11936a",
    className:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-800"
  },
  POTHOLE: {
    label: "Pothole",
    tone: "amber",
    marker: "#d97706",
    className:
      "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-200 dark:border-amber-800"
  },
  WATERLOGGING: {
    label: "Waterlogging",
    tone: "sky",
    marker: "#0284c7",
    className:
      "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-200 dark:border-sky-800"
  },
  STREETLIGHT: {
    label: "Streetlight",
    tone: "yellow",
    marker: "#eab308",
    className:
      "bg-yellow-50 text-yellow-800 border-yellow-200 dark:bg-yellow-950/50 dark:text-yellow-200 dark:border-yellow-800"
  },
  DRAINAGE: {
    label: "Drainage",
    tone: "indigo",
    marker: "#4f46e5",
    className:
      "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-200 dark:border-indigo-800"
  },
  OTHER: {
    label: "Other",
    tone: "slate",
    marker: "#64748b",
    className:
      "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700"
  }
};

export const STATUS_META = {
  PENDING: {
    label: "Pending",
    ring: "#ef4444",
    className:
      "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-200 dark:border-rose-800"
  },
  IN_PROGRESS: {
    label: "In Progress",
    ring: "#f59e0b",
    className:
      "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-200 dark:border-amber-800"
  },
  RESOLVED: {
    label: "Resolved",
    ring: "#22c55e",
    className:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-800"
  }
};

export const CATEGORY_OPTIONS = Object.entries(CATEGORY_META).map(
  ([value, meta]) => ({
    value,
    label: meta.label
  })
);

export const STATUS_OPTIONS = Object.entries(STATUS_META).map(
  ([value, meta]) => ({
    value,
    label: meta.label
  })
);
