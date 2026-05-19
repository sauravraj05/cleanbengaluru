import { CATEGORY_META } from "../utils/constants";

export default function CategoryBadge({ category }) {
  const meta = CATEGORY_META[category] || CATEGORY_META.OTHER;

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold ${meta.className}`}
    >
      {meta.label}
    </span>
  );
}
