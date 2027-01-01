// Allow only https external URLs before rendering anchor hrefs.
export function safeExternalUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === "https:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

// Allow https links or strict mailto addresses without header injection characters.
export function safeContactUrl(rawUrl: string): string | null {
  if (/^mailto:[^\s@?&#\r\n]+@[^\s@?&#\r\n]+\.[^\s@?&#\r\n]+$/i.test(rawUrl)) {
    return rawUrl;
  }
  return safeExternalUrl(rawUrl);
}
