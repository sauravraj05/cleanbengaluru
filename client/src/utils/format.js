import { CATEGORY_META, STATUS_META } from "./constants";

export const formatDate = (date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(date));

export const formatDateTime = (date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(date));

export const formatCategory = (category) =>
  CATEGORY_META[category]?.label || category || "Other";

export const formatStatus = (status) =>
  STATUS_META[status]?.label || status || "Pending";

export const getInitials = (name = "Citizen") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

export const buildAvatarUrl = (name = "Citizen") =>
  `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(
    name
  )}&backgroundColor=11936a,1d72b8,0f766e&fontFamily=Arial`;
