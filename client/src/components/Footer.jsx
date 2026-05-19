import { Github, MapPinned, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/80 py-10 dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-civic-green text-white">
              <ShieldCheck size={21} />
            </span>
            <span className="text-lg font-extrabold text-slate-950 dark:text-white">
              CleanBengaluru
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">
            A transparent civic reporting system for waste, roads, drainage,
            lighting, and urban safety issues across Indian cities.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-slate-950 dark:text-white">Explore</h3>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
            <Link to="/reports" className="hover:text-civic-green">
              Public reports
            </Link>
            <Link to="/map" className="hover:text-civic-green">
              Issue map
            </Link>
            <Link to="/report" className="hover:text-civic-green">
              Report issue
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-slate-950 dark:text-white">Project</h3>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-2">
              <MapPinned size={16} /> Bengaluru-first design
            </span>
            <span className="inline-flex items-center gap-2">
              <Github size={16} /> Portfolio ready
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
