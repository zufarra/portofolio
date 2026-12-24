// SITE_URL wins; on Vercel the project's production domain is used until it is set.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
  process.env.SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");
export const absoluteUrl = (path = "/") => new URL(path, siteUrl).toString();
