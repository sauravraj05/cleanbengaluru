import {
  FilePlus2,
  LayoutDashboard,
  LogOut,
  Map,
  ShieldCheck,
  UsersRound
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { buildAvatarUrl } from "../utils/format";

const baseItems = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Report Issue", to: "/report", icon: FilePlus2 },
  { label: "Public Map", to: "/map", icon: Map }
];

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
    isActive
      ? "bg-civic-green text-white"
      : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
  }`;

export default function Sidebar() {
  const { user, isAdmin, logout } = useAuth();
  const items = isAdmin
    ? [...baseItems, { label: "Admin Panel", to: "/admin", icon: ShieldCheck }]
    : baseItems;

  return (
    <aside className="soft-card sticky top-24 hidden h-[calc(100vh-7rem)] w-72 shrink-0 p-4 lg:block">
      <div className="mb-5 flex items-center gap-3 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/70">
        <img
          src={buildAvatarUrl(user?.name)}
          alt={user?.name || "User avatar"}
          className="h-11 w-11 rounded-lg"
        />
        <div className="min-w-0">
          <p className="truncate font-bold text-slate-950 dark:text-white">
            {user?.name}
          </p>
          <p className="flex items-center gap-1 text-xs font-semibold text-civic-blue">
            <UsersRound size={13} /> {user?.role}
          </p>
        </div>
      </div>

      <nav className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <button
        type="button"
        className="secondary-button absolute bottom-4 left-4 right-4"
        onClick={logout}
      >
        <LogOut size={17} />
        Logout
      </button>
    </aside>
  );
}
