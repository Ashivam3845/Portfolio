import { useState, useEffect } from "react";

interface SpotifyTrack {
  title: string;
  artist: string;
  album: string;
  albumImageUrl: string;
  songUrl: string;
}

interface SpotifyData {
  track: SpotifyTrack | null;
  isLoading: boolean;
  error: string | null;
}

export function useSpotify(): SpotifyData {
  const [track, setTrack] = useState<SpotifyTrack | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchSpotifyData() {
      try {
        const response = await fetch("/api/spotify", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch Spotify data");
        }

        const data = await response.json();

        if (data?.configured === false) {
          setError(null);
          return;
        }

        if (data && !data.error) {
          setTrack(data);
          setError(null);
        } else {
          throw new Error(data.error || "Invalid data received");
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchSpotifyData();
    return () => controller.abort();
  }, []);

  return { track, isLoading, error };
}
