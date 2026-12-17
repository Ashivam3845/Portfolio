import { NextResponse } from "next/server";

const UPSTREAM_TIMEOUT_MS = 5000;

export async function GET() {
  const apiKey = process.env.WAKATIME_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ configured: false, totalHours: 0 });
  }

  try {
    const response = await fetch(
      "https://wakatime.com/api/v1/users/current/all_time_since_today",
      {
        headers: {
          Authorization: `Basic ${Buffer.from(apiKey).toString("base64")}`,
        },
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "WakaTime upstream error", totalHours: 0 },
        { status: 502 },
      );
    }

    const payload = (await response.json()) as {
      data?: { total_seconds?: unknown; text?: unknown };
    };
    const totalSeconds =
      typeof payload?.data?.total_seconds === "number" &&
      Number.isFinite(payload.data.total_seconds)
        ? payload.data.total_seconds
        : 0;
    const totalHours = Math.floor(totalSeconds / 3600);
    const text =
      typeof payload?.data?.text === "string" ? payload.data.text : "";

    return NextResponse.json(
      {
        totalHours,
        totalSeconds,
        text,
      },
      {
        headers: {
          "Cache-Control":
            "public, s-maxage=3600, stale-while-revalidate=7200",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch WakaTime data", totalHours: 0 },
      { status: 502 },
    );
  }
}
