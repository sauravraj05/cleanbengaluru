import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import { CATEGORY_META, STATUS_META } from "../utils/constants";
import { formatCategory, formatStatus } from "../utils/format";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function AnalyticsCharts({ analytics }) {
  const categoryItems = analytics?.byCategory || [];
  const statusItems = analytics?.byStatus || [];

  const categoryData = {
    labels: categoryItems.map((item) => formatCategory(item.label)),
    datasets: [
      {
        label: "Complaints",
        data: categoryItems.map((item) => item.count),
        backgroundColor: categoryItems.map(
          (item) => CATEGORY_META[item.label]?.marker || "#64748b"
        ),
        borderRadius: 8
      }
    ]
  };

  const statusData = {
    labels: statusItems.map((item) => formatStatus(item.label)),
    datasets: [
      {
        data: statusItems.map((item) => item.count),
        backgroundColor: statusItems.map(
          (item) => STATUS_META[item.label]?.ring || "#64748b"
        ),
        borderWidth: 0
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          boxWidth: 8
        }
      }
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.35fr_0.9fr]">
      <div className="soft-card p-5">
        <div className="mb-5">
          <h3 className="text-lg font-bold text-slate-950 dark:text-white">
            Complaints by category
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Helps civic teams identify repeated problem areas.
          </p>
        </div>
        <div className="h-72">
          <Bar data={categoryData} options={chartOptions} />
        </div>
      </div>

      <div className="soft-card p-5">
        <div className="mb-5">
          <h3 className="text-lg font-bold text-slate-950 dark:text-white">
            Complaint status
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Live view of resolution progress.
          </p>
        </div>
        <div className="h-72">
          <Doughnut data={statusData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
}
