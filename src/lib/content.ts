import { unstable_cache } from "next/cache";
import readingTime from "reading-time";
import {
  DEFAULT_PORTFOLIO_DATA,
  SECTION_KEY_TO_FIELD,
  type BlogPostRecord,
  type PortfolioData,
  type PortfolioSectionKey,
} from "@/lib/content-types";
import {
  extractHeadings,
  getAllPosts as getStaticPosts,
  getPostBySlug as getStaticPostBySlug,
  type BlogPost,
} from "@/lib/blog";
import {
  createSupabasePublicClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";

export const PORTFOLIO_CACHE_TAG = "portfolio-content";

async function fetchPortfolioDataUncached(): Promise<PortfolioData> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return DEFAULT_PORTFOLIO_DATA;

  try {
    const { data: rows, error } = await supabase
      .from("portfolio_content")
      .select("key, value");

    if (error || !rows || rows.length === 0) {
      return DEFAULT_PORTFOLIO_DATA;
    }

    const merged: PortfolioData = {
      ...DEFAULT_PORTFOLIO_DATA,
      site: { ...DEFAULT_PORTFOLIO_DATA.site },
      education: { ...DEFAULT_PORTFOLIO_DATA.education },
      favoriteLanguage: { ...DEFAULT_PORTFOLIO_DATA.favoriteLanguage },
    };

    for (const row of rows) {
      const key = row.key as PortfolioSectionKey;
      const field = SECTION_KEY_TO_FIELD[key];
      if (!field || row.value == null) continue;

      if (key === "site" && typeof row.value === "object") {
        merged.site = {
          ...DEFAULT_PORTFOLIO_DATA.site,
          ...(row.value as Record<string, unknown>),
        };
      } else if (key === "education" && typeof row.value === "object") {
        merged.education = {
          ...DEFAULT_PORTFOLIO_DATA.education,
          ...(row.value as Record<string, unknown>),
        };
      } else {
        (merged as unknown as Record<string, unknown>)[field] = row.value;
      }
    }

    return merged;
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

const getCachedPortfolioData = unstable_cache(
  fetchPortfolioDataUncached,
  ["portfolio-data-v1"],
  { tags: [PORTFOLIO_CACHE_TAG], revalidate: 300 },
);

export async function getPortfolioData(): Promise<PortfolioData> {
  if (!isSupabaseConfigured()) return DEFAULT_PORTFOLIO_DATA;
  return getCachedPortfolioData();
}

function dbRowToBlogPost(row: Record<string, unknown>): BlogPost {
  const content = String(row.content ?? "");
  return {
    slug: String(row.slug ?? ""),
    title: String(row.title ?? "Untitled"),
    description: String(row.description ?? ""),
    date: String(row.date ?? ""),
    tags: Array.isArray(row.tags) ? row.tags.map(String) : [],
    readingTime: readingTime(content).text,
    content,
    headings: extractHeadings(content),
    image: typeof row.image === "string" && row.image ? row.image : undefined,
    imageAlt:
      typeof row.image_alt === "string" && row.image_alt
        ? row.image_alt
        : undefined,
  };
}

async function fetchPublishedPostsUncached(): Promise<BlogPost[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return getStaticPosts();

  try {
    const { data: rows, error } = await supabase
      .from("blog_posts")
      .select("slug, title, description, date, tags, image, image_alt, content, published")
      .eq("published", true)
      .order("date", { ascending: false });

    if (error || !rows || rows.length === 0) {
      return getStaticPosts();
    }

    return rows.map((row) => dbRowToBlogPost(row as Record<string, unknown>));
  } catch {
    return getStaticPosts();
  }
}

const getCachedPublishedPosts = unstable_cache(
  fetchPublishedPostsUncached,
  ["portfolio-posts-v1"],
  { tags: [PORTFOLIO_CACHE_TAG], revalidate: 300 },
);

export async function getAllPostsAsync(): Promise<BlogPost[]> {
  if (!isSupabaseConfigured()) return getStaticPosts();
  return getCachedPublishedPosts();
}

export async function getPostBySlugAsync(
  slug: string,
): Promise<BlogPost | null> {
  if (!isSupabaseConfigured()) return getStaticPostBySlug(slug);
  const posts = await getAllPostsAsync();
  return posts.find((p) => p.slug === slug) ?? getStaticPostBySlug(slug);
}

export function getStaticBlogRecords(): BlogPostRecord[] {
  return getStaticPosts().map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    date: p.date,
    tags: p.tags,
    image: p.image ?? "",
    imageAlt: p.imageAlt ?? "",
    content: p.content,
    published: true,
  }));
}
