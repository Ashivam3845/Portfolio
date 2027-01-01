import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/admin-auth";
import { PORTFOLIO_CACHE_TAG } from "@/lib/content";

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

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, context: RouteContext) {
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

  const { id } = await context.params;
  if (!id) {
    return NextResponse.json({ error: "Post ID is required" }, { status: 400 });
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

  const { data: updated, error } = await session.supabase
    .from("blog_posts")
    .update(payload)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json(
      { error: error.message || "Failed to update post" },
      { status: error.code === "23505" ? 409 : 500 },
    );
  }

  revalidateBlogPaths(slug);
  return NextResponse.json({
    post: {
      id: String(updated.id),
      slug: String(updated.slug),
      title: String(updated.title),
      description: String(updated.description ?? ""),
      date: String(updated.date),
      tags: Array.isArray(updated.tags) ? updated.tags.map(String) : [],
      image: String(updated.image ?? ""),
      imageAlt: String(updated.image_alt ?? ""),
      content: String(updated.content ?? ""),
      published: Boolean(updated.published),
      updatedAt: updated.updated_at ? String(updated.updated_at) : undefined,
    },
  });
}

export async function DELETE(_request: Request, context: RouteContext) {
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

  const { id } = await context.params;
  if (!id) {
    return NextResponse.json({ error: "Post ID is required" }, { status: 400 });
  }

  const { error } = await session.supabase
    .from("blog_posts")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json(
      { error: error.message || "Failed to delete post" },
      { status: 500 },
    );
  }

  revalidateBlogPaths();
  return NextResponse.json({ ok: true });
}
