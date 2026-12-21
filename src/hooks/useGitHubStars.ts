import { useEffect, useState } from "react";

export interface GitHubStarsData {
  stars: number;
  forks: number;
  url: string;
  repo: string;
}

interface UseGitHubStarsReturn {
  data: GitHubStarsData | null;
  isLoading: boolean;
  error: string | null;
}

export function useGitHubStars(): UseGitHubStarsReturn {
  const [data, setData] = useState<GitHubStarsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchStars() {
      try {
        const response = await fetch("/api/github-stars", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch GitHub stars");
        }

        const result = await response.json();

        if (result && !result.error) {
          setData(result);
          setError(null);
        } else {
          setError(result.error || "Unknown error");
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(
          err instanceof Error ? err.message : "Failed to fetch GitHub stars",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchStars();
    return () => controller.abort();
  }, []);

  return { data, isLoading, error };
}
