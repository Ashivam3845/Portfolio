import { useState, useEffect } from "react";

interface WakaTimeData {
  totalHours: number;
  isLoading: boolean;
  error: string | null;
}

const BASE_HOURS = 5223;

export function useWakaTime(): WakaTimeData {
  const [totalHours, setTotalHours] = useState(BASE_HOURS);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchWakaTimeData() {
      try {
        const response = await fetch("/api/wakatime", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch WakaTime data");
        }

        const data = await response.json();

        if (data?.configured === false) {
          setTotalHours(BASE_HOURS);
          setError(null);
          return;
        }

        const combinedHours = BASE_HOURS + (data.totalHours || 0);
        setTotalHours(combinedHours);
        setError(null);
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Unknown error");
        setTotalHours(BASE_HOURS);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchWakaTimeData();
    return () => controller.abort();
  }, []);

  return { totalHours, isLoading, error };
}
