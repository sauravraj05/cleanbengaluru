import { useEffect, useMemo, useState } from "react";
import { reportService } from "../services/reportService";
import { demoReports } from "../utils/mockData";

export function useReports(params = {}) {
  const [reports, setReports] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 9,
    total: 0,
    totalPages: 1
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isDemo, setIsDemo] = useState(false);

  const stableParams = useMemo(() => JSON.stringify(params), [params]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    reportService
      .getReports(params)
      .then((data) => {
        if (!active) return;
        setReports(data.reports);
        setPagination(data.pagination);
        setIsDemo(false);
      })
      .catch(() => {
        if (!active) return;
        const limit = Number(params.limit || 9);
        setReports(demoReports.slice(0, limit));
        setPagination({
          page: Number(params.page || 1),
          limit,
          total: demoReports.length,
          totalPages: Math.ceil(demoReports.length / limit)
        });
        setIsDemo(true);
        setError("Live API is not connected. Showing seeded demo data.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [stableParams]);

  return {
    reports,
    setReports,
    pagination,
    loading,
    error,
    isDemo
  };
}
