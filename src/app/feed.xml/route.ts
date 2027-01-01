import { getAllPostsAsync, getPortfolioData } from "@/lib/content";
import { SITE_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

const SITE_DESCRIPTION =
  "Thoughts on AI, MLOps, scalable software systems, design, and projects.";

function escapeXml(s: string): string {
  return s
    // Strip ASCII control characters invalid in XML 1.0
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toSafeUtcDate(rawDate: string | undefined): string {
  if (!rawDate) return new Date().toUTCString();
  const parsed = new Date(rawDate);
  return Number.isNaN(parsed.getTime())
    ? new Date().toUTCString()
    : parsed.toUTCString();
}

export async function GET() {
  const [posts, { site }] = await Promise.all([
    getAllPostsAsync(),
    getPortfolioData(),
  ]);
  const siteUrl = site.siteUrl || SITE_URL;
  const siteName = site.name || SITE_NAME;
  const siteEmail = site.email || SITE_EMAIL;
  const lastBuild = toSafeUtcDate(posts[0]?.date);

  const items = posts
    .map((post) => {
      const url = `${siteUrl}/blog/${encodeURIComponent(post.slug)}`;
      const pubDate = toSafeUtcDate(post.date);
      const tags = Array.isArray(post.tags) ? post.tags : [];
      const categories = tags
        .map((t) => `    <category>${escapeXml(String(t))}</category>`)
        .join("\n");
      return `  <item>
    <title>${escapeXml(post.title)}</title>
    <link>${escapeXml(url)}</link>
    <guid isPermaLink="true">${escapeXml(url)}</guid>
    <pubDate>${pubDate}</pubDate>
    <description>${escapeXml(post.description)}</description>
${categories}
  </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${escapeXml(siteName)}</title>
  <link>${escapeXml(siteUrl)}</link>
  <description>${escapeXml(site.blogHeadingNote || SITE_DESCRIPTION)}</description>
  <language>en-us</language>
  <lastBuildDate>${lastBuild}</lastBuildDate>
  <managingEditor>${escapeXml(`${siteEmail} (${siteName})`)}</managingEditor>
  <atom:link href="${escapeXml(`${siteUrl}/feed.xml`)}" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
