import { useEffect, useState } from "react";
import { reportService } from "../services/reportService";
import { demoAnalytics } from "../utils/mockData";

export function useAnalytics() {
  const [analytics, setAnalytics] = useState(demoAnalytics);
  const [loading, setLoading] = useState(true);
  const [isDemo, setIsDemo] = useState(false);

  useEffect(() => {
    let active = true;

    reportService
      .getAnalytics()
      .then((data) => {
        if (!active) return;
        setAnalytics(data);
        setIsDemo(false);
      })
      .catch(() => {
        if (!active) return;
        setAnalytics(demoAnalytics);
        setIsDemo(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { analytics, loading, isDemo };
}
