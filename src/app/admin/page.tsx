import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { verifyAdminSession } from "@/lib/admin-auth";
import { getPortfolioData, getStaticBlogRecords } from "@/lib/content";
import type { BlogPostRecord } from "@/lib/content-types";
import { AdminStudio } from "@/components/admin/admin-studio";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Studio — Shivam Aggarwal",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await verifyAdminSession();

  if (!session.configured) {
    redirect("/admin/login?error=not_configured");
  }
  if (!session.authorized || !session.supabase) {
    redirect("/admin/login?error=unauthorized");
  }

  const portfolioData = await getPortfolioData();

  const { data: postRows } = await session.supabase
    .from("blog_posts")
    .select("*")
    .order("date", { ascending: false });

  const postsSeeded = Boolean(postRows && postRows.length > 0);
  const initialPosts: BlogPostRecord[] = postsSeeded
    ? (postRows ?? []).map((row) => ({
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
      }))
    : getStaticBlogRecords();

  return (
    <AdminStudio
      username={session.username ?? "Ashivam3845"}
      initialData={portfolioData}
      initialPosts={initialPosts}
      postsSeeded={postsSeeded}
    />
  );
}
