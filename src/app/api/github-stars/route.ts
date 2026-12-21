import { NextResponse } from "next/server";
import { safeExternalUrl } from "@/lib/safe-url";
import { GITHUB_REPO as DEFAULT_GITHUB_REPO, GITHUB_REPO_URL } from "@/lib/site";

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const RAW_REPO = process.env.GITHUB_REPO ?? DEFAULT_GITHUB_REPO;
const REPO_PATTERN = /^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/;
const UPSTREAM_TIMEOUT_MS = 5000;

interface RepoResponse {
  stargazers_count?: unknown;
  forks_count?: unknown;
  html_url?: unknown;
}

export async function GET() {
  if (!REPO_PATTERN.test(RAW_REPO)) {
    return NextResponse.json(
      { error: "Invalid repository configuration" },
      { status: 500 },
    );
  }

  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
    };

    if (GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
    }

    const response = await fetch(
      `https://api.github.com/repos/${RAW_REPO}`,
      {
        headers,
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "GitHub upstream error" },
        { status: 502 },
      );
    }

    const data = (await response.json()) as RepoResponse;
    const stars =
      typeof data.stargazers_count === "number" ? data.stargazers_count : 0;
    const forks = typeof data.forks_count === "number" ? data.forks_count : 0;
    const url = safeExternalUrl(
      typeof data.html_url === "string" ? data.html_url : null,
      ["github.com"],
      GITHUB_REPO_URL,
    );

    return NextResponse.json(
      {
        stars,
        forks,
        url,
        repo: RAW_REPO,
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
      { error: "Failed to fetch GitHub stars" },
      { status: 502 },
    );
  }
}
