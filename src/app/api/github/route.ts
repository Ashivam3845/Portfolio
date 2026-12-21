import { NextResponse } from "next/server";

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_USERNAME = process.env.GITHUB_USERNAME;
const UPSTREAM_TIMEOUT_MS = 5000;

interface ContributionDay {
  date: string;
  contributionCount: number;
  contributionLevel:
    | "NONE"
    | "FIRST_QUARTILE"
    | "SECOND_QUARTILE"
    | "THIRD_QUARTILE"
    | "FOURTH_QUARTILE";
}

interface GitHubResponse {
  errors?: unknown[];
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions?: number;
          weeks?: Array<{
            contributionDays?: ContributionDay[];
          }>;
        };
      };
    };
  };
}

export async function GET() {
  if (!GITHUB_TOKEN || !GITHUB_USERNAME) {
    return NextResponse.json({
      configured: false,
      contributions: [],
      totalContributions: 0,
    });
  }

  try {
    const to = new Date();
    to.setUTCHours(23, 59, 59, 999);

    const from = new Date(to);
    from.setDate(from.getDate() - 48);

    const query = `
      query($username: String!, $from: DateTime!, $to: DateTime!) {
        user(login: $username) {
          contributionsCollection(from: $from, to: $to) {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                  contributionLevel
                }
              }
            }
          }
        }
      }
    `;

    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: {
          username: GITHUB_USERNAME,
          from: from.toISOString(),
          to: to.toISOString(),
        },
      }),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      next: { revalidate: 600 },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "GitHub upstream error" },
        { status: 502 },
      );
    }

    const payload = (await response.json()) as GitHubResponse;
    const calendar = payload?.data?.user?.contributionsCollection?.contributionCalendar;

    if (
      (Array.isArray(payload?.errors) && payload.errors.length > 0) ||
      !calendar ||
      !Array.isArray(calendar.weeks)
    ) {
      return NextResponse.json(
        { error: "Invalid GitHub response" },
        { status: 502 },
      );
    }

    const contributions = calendar.weeks
      .flatMap((week) => (Array.isArray(week.contributionDays) ? week.contributionDays : []))
      .map((day) => ({
        date: String(day.date ?? ""),
        count: typeof day.contributionCount === "number" ? day.contributionCount : 0,
        level: day.contributionLevel ?? "NONE",
      }));

    const totalContributions =
      typeof calendar.totalContributions === "number"
        ? calendar.totalContributions
        : 0;

    return NextResponse.json(
      {
        contributions,
        totalContributions,
        period: "6 weeks",
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=600, stale-while-revalidate=1200",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch GitHub contributions" },
      { status: 502 },
    );
  }
}
