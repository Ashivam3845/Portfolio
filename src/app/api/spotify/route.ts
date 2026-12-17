import { NextResponse } from "next/server";
import { safeExternalUrl } from "@/lib/safe-url";

export const revalidate = 60;

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const RECENTLY_PLAYED_ENDPOINT =
  "https://api.spotify.com/v1/me/player/recently-played?limit=1";
const UPSTREAM_TIMEOUT_MS = 5000;

let cachedAccessToken: string | null = null;
let cachedTokenExpiresAt = 0;

async function getAccessToken(
  clientId: string,
  clientSecret: string,
  refreshToken: string,
): Promise<string | null> {
  if (cachedAccessToken && Date.now() < cachedTokenExpiresAt) {
    return cachedAccessToken;
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    cache: "no-store",
  });

  if (!response.ok) return null;

  const data = (await response.json()) as {
    access_token?: unknown;
    expires_in?: unknown;
  };
  if (typeof data?.access_token !== "string" || !data.access_token) {
    return null;
  }

  const expiresInSec =
    typeof data.expires_in === "number" && data.expires_in > 60
      ? data.expires_in
      : 3600;
  cachedAccessToken = data.access_token;
  cachedTokenExpiresAt = Date.now() + (expiresInSec - 60) * 1000;
  return cachedAccessToken;
}

export async function GET() {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    return NextResponse.json({ configured: false });
  }

  try {
    const accessToken = await getAccessToken(
      clientId,
      clientSecret,
      refreshToken,
    );
    if (!accessToken) {
      return NextResponse.json(
        { error: "Spotify upstream unavailable" },
        { status: 502 },
      );
    }

    const response = await fetch(RECENTLY_PLAYED_ENDPOINT, {
      headers: { Authorization: `Bearer ${accessToken}` },
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      next: { revalidate: 60 },
    });

    if (response.status === 401) {
      cachedAccessToken = null;
      cachedTokenExpiresAt = 0;
    }

    if (!response.ok) {
      return NextResponse.json(
        { error: "Spotify upstream error" },
        { status: 502 },
      );
    }

    const data = (await response.json()) as {
      items?: Array<{
        track?: {
          name?: unknown;
          artists?: Array<{ name?: unknown }>;
          album?: {
            name?: unknown;
            images?: Array<{ url?: unknown }>;
          };
          external_urls?: { spotify?: unknown };
        };
      }>;
    };

    const track = Array.isArray(data?.items) ? data.items[0]?.track : undefined;
    if (!track || typeof track.name !== "string") {
      return NextResponse.json(
        { error: "No recently played tracks found" },
        { status: 404 },
      );
    }

    const artist = Array.isArray(track.artists)
      ? track.artists
          .map((a) => (typeof a?.name === "string" ? a.name : ""))
          .filter(Boolean)
          .join(", ")
      : "";

    const album = typeof track.album?.name === "string" ? track.album.name : "";
    const rawImage = Array.isArray(track.album?.images)
      ? track.album?.images[0]?.url
      : undefined;
    const albumImageUrl = safeExternalUrl(
      typeof rawImage === "string" ? rawImage : null,
      ["i.scdn.co"],
      "/album-cover.jpeg",
    );
    const songUrl = safeExternalUrl(
      typeof track.external_urls?.spotify === "string"
        ? track.external_urls.spotify
        : null,
      ["open.spotify.com"],
      "#",
    );

    return NextResponse.json(
      {
        title: track.name,
        artist,
        album,
        albumImageUrl,
        songUrl,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch Spotify data" },
      { status: 502 },
    );
  }
}
