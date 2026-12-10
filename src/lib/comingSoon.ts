// Set to false to open the full website to the public again.
export const COMING_SOON_ENABLED = true;

const PREVIEW_LABEL = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;
const LIVE_LABEL = /^live--[0-9a-f-]{36}(?:-thr[_-][a-z0-9]+)?$/;
const SUFFIXES = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"];

export function isPreviewHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (host === "localhost" || host === "127.0.0.1") return true;
  if (host.endsWith(".lovableproject.com") || host.endsWith(".lovableproject-dev.com")) return true;
  if (/^project--[0-9a-f-]{36}-dev\./.test(host)) return true;
  const suffix = SUFFIXES.find(s => host.endsWith(s));
  if (!suffix) return false;
  const labels = host.slice(0, -suffix.length).split(".");
  if (PREVIEW_LABEL.test(labels[0])) return true;
  return labels.length === 2 && LIVE_LABEL.test(labels[0]);
}

const OPEN_PATHS = ["/auth", "/admin", "/dashboard", "/unsubscribe"];

export function shouldShowComingSoon(hostname: string, pathname: string): boolean {
  if (!COMING_SOON_ENABLED || isPreviewHost(hostname)) return false;
  return !OPEN_PATHS.some(p => pathname === p || pathname.startsWith(p + "/"));
}
