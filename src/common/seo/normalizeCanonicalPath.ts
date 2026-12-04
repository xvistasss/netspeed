/** Normalize internal page paths to the site's canonical trailing-slash form. */
export function normalizeCanonicalPath(pathname: string): string {
  const path = pathname.split(/[?#]/, 1)[0] || "/";
  if (path === "/") return path;
  return `${path.replace(/\/+$/, "")}/`;
}
