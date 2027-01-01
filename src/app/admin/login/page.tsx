import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowLeft, IconLock, IconShieldCheck } from "@tabler/icons-react";
import { GitHubLoginButton } from "@/components/admin/github-login-button";
import { getAllowedAdminGithubUsername } from "@/lib/admin-auth";
import { isSupabaseConfigured } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Admin Login — Shivam Aggarwal",
  robots: { index: false, follow: false },
};

const ERROR_MESSAGES: Record<string, string> = {
  unauthorized:
    "Access denied. Only the authorized GitHub owner account can access /admin.",
  oauth_failed: "GitHub sign-in failed or was cancelled. Please try again.",
  not_configured:
    "Supabase environment variables are not configured yet. Follow the setup steps below.",
};

interface Props {
  searchParams: Promise<{ error?: string }>;
}

export default async function AdminLoginPage({ searchParams }: Props) {
  const { error } = await searchParams;
  const configured = isSupabaseConfigured();
  const allowedUser = getAllowedAdminGithubUsername();
  const message = error ? ERROR_MESSAGES[error] : null;

  return (
    <div className="relative z-10 flex min-h-[100dvh] items-center justify-center px-4 py-28">
      <div className="w-full max-w-md space-y-6 rounded-2xl border border-zinc-200/90 bg-white p-7 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.12)] dark:border-white/10 dark:bg-zinc-950/85 dark:backdrop-blur-xl">
        <div className="space-y-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-amber-300/25 dark:bg-amber-300/10 dark:text-amber-300">
            <IconLock className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Portfolio Admin
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage every section, project, credential, and blog post live via
            Supabase Postgres.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-border/70 bg-secondary/40 px-3 py-2 text-xs text-muted-foreground">
          <IconShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span>
            Restricted strictly to GitHub user{" "}
            <strong className="font-mono text-foreground">@{allowedUser}</strong>
          </span>
        </div>

        {message && (
          <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
            {message}
          </p>
        )}

        <GitHubLoginButton />

        {!configured && (
          <div className="space-y-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-900 dark:text-amber-200">
            <p className="font-semibold">Quick setup required:</p>
            <ol className="list-decimal space-y-1 pl-4">
              <li>Create a Supabase project and run <code className="font-mono">supabase/schema.sql</code>.</li>
              <li>Enable the GitHub provider in Supabase Auth.</li>
              <li>
                Add <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
                <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{" "}
                <code className="font-mono">ADMIN_GITHUB_USERNAME={allowedUser}</code> to{" "}
                <code className="font-mono">.env.local</code> &amp; Vercel.
              </li>
            </ol>
          </div>
        )}

        <div className="border-t border-border/60 pt-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <IconArrowLeft className="h-3.5 w-3.5" />
            Back to portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
