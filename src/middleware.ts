import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only run Supabase session refresh on admin and auth routes so public pages stay fast & cacheable.
  if (!pathname.startsWith("/admin") && !pathname.startsWith("/auth")) {
    return NextResponse.next();
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
      return NextResponse.redirect(
        new URL("/admin/login?error=not_configured", request.url),
      );
    }
    return NextResponse.next();
  }

  let response = NextResponse.next({
    request: { headers: request.headers },
  });

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    if (!user) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    const allowed = (process.env.ADMIN_GITHUB_USERNAME ?? "Ashivam3845")
      .trim()
      .toLowerCase();
    const allowedId = process.env.ADMIN_GITHUB_USER_ID?.trim();
    const githubIdentity = user.identities?.find(
      (id) => id.provider === "github",
    );
    const identityData = (githubIdentity?.identity_data ?? {}) as Record<
      string,
      unknown
    >;
    const username =
      typeof identityData.user_name === "string"
        ? identityData.user_name
        : typeof identityData.preferred_username === "string"
          ? identityData.preferred_username
          : "";

    const authorized = githubIdentity
      ? allowedId
        ? String(githubIdentity.id) === allowedId
        : username.trim().toLowerCase() === allowed
      : false;

    if (!authorized) {
      return NextResponse.redirect(
        new URL("/admin/login?error=unauthorized", request.url),
      );
    }
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/auth/:path*"],
};
