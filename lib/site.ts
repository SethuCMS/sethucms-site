/**
 * The public address of the site. Set SITE_URL (or NEXT_PUBLIC_SITE_URL) to the
 * real domain. On Vercel the production address is used when neither is set.
 */
function fromEnv(): string {
  const set = process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL;
  if (set) {
    return set;
  }
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : 'http://localhost:3000';
}

export const SITE_URL = fromEnv().replace(/\/+$/, '');
