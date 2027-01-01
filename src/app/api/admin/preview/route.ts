import { NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/admin-auth";
import { renderMarkdown } from "@/lib/blog";

export async function POST(request: Request) {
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

  let body: { content?: unknown };
  try {
    body = (await request.json()) as { content?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const content = typeof body.content === "string" ? body.content : "";
  const html = await renderMarkdown(content);
  return NextResponse.json({ html });
}
