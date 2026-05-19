import { Home, SearchX } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="grid min-h-screen place-items-center px-4 py-12">
      <div className="soft-card max-w-md p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-lg bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-200">
          <SearchX size={28} />
        </div>
        <h1 className="mt-5 text-3xl font-extrabold text-slate-950 dark:text-white">
          Page not found
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          The route you opened does not exist in CleanBengaluru.
        </p>
        <Link className="primary-button mt-6" to="/">
          <Home size={18} />
          Go home
        </Link>
      </div>
    </section>
  );
}
