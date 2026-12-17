/**
 * Validates that an external URL uses an allowed protocol (https: by default)
 * and, when specified, an exact or subdomain match in `allowedHosts`.
 */
export function safeExternalUrl(
  rawUrl: string | null | undefined,
  allowedHosts?: readonly string[],
  fallback = "#",
): string {
  if (!rawUrl || typeof rawUrl !== "string") return fallback;
  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  if (trimmed.startsWith("#")) return trimmed;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "mailto:" && !allowedHosts) {
      return parsed.toString();
    }
    if (parsed.protocol !== "https:") return fallback;

    if (allowedHosts && allowedHosts.length > 0) {
      const host = parsed.hostname.toLowerCase();
      const matched = allowedHosts.some(
        (allowed) => host === allowed || host.endsWith(`.${allowed}`),
      );
      if (!matched) return fallback;
    }

    return parsed.toString();
  } catch {
    return fallback;
  }
}
