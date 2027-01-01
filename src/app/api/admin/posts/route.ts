import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/admin-auth";
import { PORTFOLIO_CACHE_TAG, getStaticBlogRecords } from "@/lib/content";

const SLUG_RE = /^[a-z0-9-]+$/;

function normalizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function revalidateBlogPaths(slug?: string) {
  revalidateTag(PORTFOLIO_CACHE_TAG);
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/blog");
  if (slug) revalidatePath(`/blog/${slug}`);
  revalidatePath("/feed.xml");
  revalidatePath("/sitemap.xml");
}

export async function GET() {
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

  const { data: rows, error } = await session.supabase
    .from("blog_posts")
    .select("*")
    .order("date", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch posts" },
      { status: 500 },
    );
  }

  if (!rows || rows.length === 0) {
    return NextResponse.json({
      posts: getStaticBlogRecords(),
      seeded: false,
    });
  }

  const posts = rows.map((row) => ({
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    description: String(row.description ?? ""),
    date: String(row.date),
    tags: Array.isArray(row.tags) ? row.tags.map(String) : [],
    image: String(row.image ?? ""),
    imageAlt: String(row.image_alt ?? ""),
    content: String(row.content ?? ""),
    published: Boolean(row.published),
    updatedAt: row.updated_at ? String(row.updated_at) : undefined,
  }));

  return NextResponse.json({ posts, seeded: true });
}

export async function POST(request: Request) {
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

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const title = String(body.title ?? "").trim();
  const slug = normalizeSlug(String(body.slug ?? title));
  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }
  if (!slug || !SLUG_RE.test(slug)) {
    return NextResponse.json(
      { error: "Slug must contain only lowercase letters, numbers, and hyphens" },
      { status: 400 },
    );
  }

  const payload = {
    slug,
    title,
    description: String(body.description ?? "").trim(),
    date: String(body.date ?? new Date().toISOString().slice(0, 10)).trim(),
    tags: Array.isArray(body.tags)
      ? body.tags.map((t) => String(t).trim()).filter(Boolean)
      : [],
    image: String(body.image ?? "").trim(),
    image_alt: String(body.imageAlt ?? "").trim(),
    content: String(body.content ?? ""),
    published: body.published !== false,
  };

  const { data: created, error } = await session.supabase
    .from("blog_posts")
    .insert(payload)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json(
      { error: error.message || "Failed to create post" },
      { status: error.code === "23505" ? 409 : 500 },
    );
  }

  revalidateBlogPaths(slug);
  return NextResponse.json({
    post: {
      id: String(created.id),
      slug: String(created.slug),
      title: String(created.title),
      description: String(created.description ?? ""),
      date: String(created.date),
      tags: Array.isArray(created.tags) ? created.tags.map(String) : [],
      image: String(created.image ?? ""),
      imageAlt: String(created.image_alt ?? ""),
      content: String(created.content ?? ""),
      published: Boolean(created.published),
      updatedAt: created.updated_at ? String(created.updated_at) : undefined,
    },
  });
}
