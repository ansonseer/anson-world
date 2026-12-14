// One place for the site's public address: metadata, JSON-LD, sitemap and robots all read it.
// After buying a domain, set SITE_URL in the Vercel project and redeploy; no code change needed.
export const SITE_URL = (process.env.SITE_URL || "https://anson-world.vercel.app").replace(/\/+$/, "");
