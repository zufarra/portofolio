// SITE_URL wins, for a future custom domain. Vercel builds otherwise use the public address.
export const siteUrl = (
  process.env.SITE_URL || (process.env.VERCEL ? "https://zufarromli.vercel.app" : "http://localhost:3000")
).replace(/\/$/, "");
export const absoluteUrl = (path = "/") => new URL(path, siteUrl).toString();

/** The picture shown when a link is shared. A page with its own openGraph must name it again. */
export const socialImage = {
  url: absoluteUrl("/social-preview.png"),
  width: 1200,
  height: 630,
  alt: "Zufar Romli Amri",
};
