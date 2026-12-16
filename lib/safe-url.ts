/**
 * URL guards for externally sourced links.
 *
 * Listing URLs come from the Discogs marketplace/HTML scrape, so they are not
 * trusted input: rendering a `javascript:` or `data:` URI straight into an
 * <a href> would give a hostile listing a script-execution primitive on click.
 * Only absolute http(s) URLs are allowed through.
 */

const ALLOWED_PROTOCOLS = new Set(["http:", "https:"]);

export function safeHttpUrl(raw: string | null | undefined): string | null {
  if (typeof raw !== "string") {
    return null;
  }

  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
    return null;
  }

  return parsed.toString();
}
