import type { User } from "@supabase/supabase-js";
import {
  createSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";

export function getAllowedAdminGithubUsername(): string {
  return (process.env.ADMIN_GITHUB_USERNAME ?? "Ashivam3845").trim();
}

export function getAllowedAdminGithubUserId(): string | null {
  const id = process.env.ADMIN_GITHUB_USER_ID?.trim();
  return id ? id : null;
}

/**
 * Reads the verified GitHub OAuth identity from `user.identities` (never from
 * editable `user.user_metadata`).
 */
export function getVerifiedGithubIdentity(user: User | null): {
  username: string | null;
  providerId: string | null;
} {
  if (!user) return { username: null, providerId: null };
  const identity = user.identities?.find((id) => id.provider === "github");
  if (!identity) return { username: null, providerId: null };

  const identityData = (identity.identity_data ?? {}) as Record<string, unknown>;
  const rawName =
    typeof identityData.user_name === "string"
      ? identityData.user_name
      : typeof identityData.preferred_username === "string"
        ? identityData.preferred_username
        : null;

  return {
    username: rawName ? rawName.trim() : null,
    providerId: identity.id ? String(identity.id).trim() : null,
  };
}

export function extractGithubUsername(user: User | null): string | null {
  return getVerifiedGithubIdentity(user).username;
}

export function isAuthorizedAdminUser(user: User | null): boolean {
  if (!user) return false;
  const { username, providerId } = getVerifiedGithubIdentity(user);
  const allowedId = getAllowedAdminGithubUserId();
  if (allowedId && providerId) {
    return providerId === allowedId;
  }
  if (!username) return false;
  return (
    username.toLowerCase() === getAllowedAdminGithubUsername().toLowerCase()
  );
}

export interface AdminSessionResult {
  configured: boolean;
  authorized: boolean;
  user: User | null;
  username: string | null;
  supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>;
}

export async function verifyAdminSession(): Promise<AdminSessionResult> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      authorized: false,
      user: null,
      username: null,
      supabase: null,
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      configured: false,
      authorized: false,
      user: null,
      username: null,
      supabase: null,
    };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return {
      configured: true,
      authorized: false,
      user: null,
      username: null,
      supabase,
    };
  }

  const username = extractGithubUsername(user);
  const authorized = isAuthorizedAdminUser(user);

  return {
    configured: true,
    authorized,
    user,
    username,
    supabase,
  };
}
