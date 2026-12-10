/** Public base path for GitHub Pages (`/aui`) or empty in local/dev. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix absolute site paths so assets resolve under `basePath`. */
export function withBasePath(path: string) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  return `${BASE_PATH}${path}`;
}
