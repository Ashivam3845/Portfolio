import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import { createSlugger, type Heading } from "@/lib/blog-utils";

export type { Heading };

const BLOG_DIR = path.resolve(process.cwd(), "src/content/blog");
const SAFE_SLUG_RE = /^[a-z0-9-]+$/i;

const sanitizeSchema = {
  ...defaultSchema,
  protocols: {
    ...defaultSchema.protocols,
    href: ["http", "https", "mailto"],
    src: ["http", "https"],
  },
};

// Sanitize user markdown/links before rehypeSlug & rehypePrettyCode inject
// deterministic heading IDs and Shiki syntax-highlighting spans/attributes.
const markdownProcessor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSanitize, sanitizeSchema)
  .use(rehypeSlug)
  .use(rehypePrettyCode, {
    theme: { light: "github-light", dark: "github-dark" },
    keepBackground: false,
  })
  .use(rehypeStringify);

export async function renderMarkdown(content: string): Promise<string> {
  const file = await markdownProcessor.process(content);
  return String(file);
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readingTime: string;
  content: string;
  headings: Heading[];
  /** Path or URL to a cover image (e.g. "/blog/post-slug.jpg"). Optional. */
  image?: string;
  /** Accessible description for the cover image. Defaults to the title. */
  imageAlt?: string;
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_~]/g, "")
    .trim();
}

// Extract level-2 and level-3 headings from markdown, skipping code blocks.
// Uses a single GithubSlugger per post so duplicate headings match rehype-slug.
export function extractHeadings(content: string): Heading[] {
  const lines = content.split("\n");
  const headings: Heading[] = [];
  const slugger = createSlugger();
  let inCodeBlock = false;
  for (const line of lines) {
    if (line.startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;
    const match = line.match(/^(#{2,3})\s+(.*)$/);
    if (!match) continue;
    const level = match[1].length;
    const text = stripInlineMarkdown(match[2]);
    headings.push({ level, text, slug: slugger.slug(text) });
  }
  return headings;
}

function normalizeTags(raw: unknown): string[] {
  return Array.isArray(raw) ? raw.map(String) : [];
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));

  const posts = files.map((file) => {
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
    const { data, content } = matter(raw);
    const stats = readingTime(content);

    return {
      slug: file.replace(/\.(md|mdx)$/, ""),
      title: String(data.title ?? "Untitled"),
      description: String(data.description ?? ""),
      date: String(data.date ?? ""),
      tags: normalizeTags(data.tags),
      readingTime: stats.text,
      content,
      headings: extractHeadings(content),
      image: typeof data.image === "string" ? data.image : undefined,
      imageAlt: typeof data.imageAlt === "string" ? data.imageAlt : undefined,
    };
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function getPostBySlug(slug: string): BlogPost | null {
  if (!SAFE_SLUG_RE.test(slug)) return null;

  const mdPath = path.resolve(BLOG_DIR, `${slug}.md`);
  const mdxPath = path.resolve(BLOG_DIR, `${slug}.mdx`);
  const dirPrefix = BLOG_DIR + path.sep;

  let filePath: string | null = null;
  if (mdPath.startsWith(dirPrefix) && fs.existsSync(mdPath)) {
    filePath = mdPath;
  } else if (mdxPath.startsWith(dirPrefix) && fs.existsSync(mdxPath)) {
    filePath = mdxPath;
  }
  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const stats = readingTime(content);

  return {
    slug,
    title: String(data.title ?? "Untitled"),
    description: String(data.description ?? ""),
    date: String(data.date ?? ""),
    tags: normalizeTags(data.tags),
    readingTime: stats.text,
    content,
    headings: extractHeadings(content),
    image: typeof data.image === "string" ? data.image : undefined,
    imageAlt: typeof data.imageAlt === "string" ? data.imageAlt : undefined,
  };
}
