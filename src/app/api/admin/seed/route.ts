import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/admin-auth";
import { PORTFOLIO_CACHE_TAG, getStaticBlogRecords } from "@/lib/content";
import {
  DEFAULT_PORTFOLIO_DATA,
  PORTFOLIO_SECTION_KEYS,
  SECTION_KEY_TO_FIELD,
} from "@/lib/content-types";

export async function POST() {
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

  const contentRows = PORTFOLIO_SECTION_KEYS.map((key) => ({
    key,
    value: DEFAULT_PORTFOLIO_DATA[SECTION_KEY_TO_FIELD[key]],
  }));

  const { error: contentError } = await session.supabase
    .from("portfolio_content")
    .upsert(contentRows, { onConflict: "key" });

  if (contentError) {
    return NextResponse.json(
      { error: contentError.message || "Failed to seed portfolio content" },
      { status: 500 },
    );
  }

  const staticPosts = getStaticBlogRecords();
  if (staticPosts.length > 0) {
    const postRows = staticPosts.map((p) => ({
      slug: p.slug,
      title: p.title,
      description: p.description,
      date: p.date,
      tags: p.tags,
      image: p.image,
      image_alt: p.imageAlt,
      content: p.content,
      published: p.published,
    }));

    const { error: postError } = await session.supabase
      .from("blog_posts")
      .upsert(postRows, { onConflict: "slug" });

    if (postError) {
      return NextResponse.json(
        { error: postError.message || "Failed to seed blog posts" },
        { status: 500 },
      );
    }
  }

  revalidateTag(PORTFOLIO_CACHE_TAG);
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/achievements");
  revalidatePath("/certifications");
  revalidatePath("/blog");
  revalidatePath("/feed.xml");
  revalidatePath("/sitemap.xml");

  return NextResponse.json({
    ok: true,
    sectionsSeeded: contentRows.length,
    postsSeeded: staticPosts.length,
  });
}
