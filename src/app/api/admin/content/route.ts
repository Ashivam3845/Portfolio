import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/admin-auth";
import { PORTFOLIO_CACHE_TAG, getPortfolioData } from "@/lib/content";
import {
  PORTFOLIO_SECTION_KEYS,
  type PortfolioSectionKey,
} from "@/lib/content-types";

const VALID_KEYS = new Set<string>(PORTFOLIO_SECTION_KEYS);

function revalidateAllPortfolioPaths() {
  revalidateTag(PORTFOLIO_CACHE_TAG);
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/achievements");
  revalidatePath("/certifications");
  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");
  revalidatePath("/feed.xml");
}

export async function GET() {
  const session = await verifyAdminSession();
  if (!session.configured) {
    return NextResponse.json(
      { error: "Supabase is not configured" },
      { status: 503 },
    );
  }
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await getPortfolioData();
  return NextResponse.json({ data, username: session.username });
}

export async function PUT(request: Request) {
  const session = await verifyAdminSession();
  if (!session.configured || !session.supabase) {
    return NextResponse.json(
      { error: "Supabase is not configured" },
      { status: 503 },
    );
  }
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { key, value } = (body ?? {}) as {
    key?: string;
    value?: unknown;
  };

  if (!key || !VALID_KEYS.has(key)) {
    return NextResponse.json(
      { error: "Invalid section key" },
      { status: 400 },
    );
  }

  if (value === undefined || value === null) {
    return NextResponse.json(
      { error: "Section value is required" },
      { status: 400 },
    );
  }

  // Basic shape validation per section
  const sectionKey = key as PortfolioSectionKey;
  if (
    sectionKey === "experience" ||
    sectionKey === "projects" ||
    sectionKey === "patents" ||
    sectionKey === "achievements" ||
    sectionKey === "certifications" ||
    sectionKey === "skills" ||
    sectionKey === "contacts" ||
    sectionKey === "tools" ||
    sectionKey === "scratch_gifs"
  ) {
    if (!Array.isArray(value)) {
      return NextResponse.json(
        { error: `${sectionKey} must be an array` },
        { status: 400 },
      );
    }
  } else if (typeof value !== "object" || Array.isArray(value)) {
    return NextResponse.json(
      { error: `${sectionKey} must be an object` },
      { status: 400 },
    );
  }

  const { error } = await session.supabase
    .from("portfolio_content")
    .upsert({ key: sectionKey, value }, { onConflict: "key" });

  if (error) {
    return NextResponse.json(
      { error: error.message || "Failed to save section" },
      { status: 500 },
    );
  }

  revalidateAllPortfolioPaths();
  return NextResponse.json({ ok: true, key: sectionKey });
}
