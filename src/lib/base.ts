/**
 * The site is served from a sub-path of mithinsagar.github.io, as a GitHub
 * Pages *project* site. The path must match the GitHub repository name:
 * a repo called `creative` is served at https://mithinsagar.github.io/creative/.
 *
 * Rename the repo? Change this one line and rebuild.
 */
export const BASE_PATH = "/creative";

export const SITE_ORIGIN = "https://mithinsagar.github.io";
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;

/**
 * Next adds the base path to <Link> automatically, but not to image sources,
 * downloads or plain <a> tags pointing at files in /public. Route every
 * public-folder path through this.
 */
export function asset(path: string) {
  if (!path || /^(https?:|mailto:|tel:|data:|#)/.test(path)) return path;
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
