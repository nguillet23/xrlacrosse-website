/**
 * Builds the URL for a file in `public/` from a content path like "images/ZipTie.jpeg".
 * Uses Vite's base URL, so links keep working if the site ever moves under a sub-path.
 */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}
