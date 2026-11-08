export const siteUrl = (process.env.SITE_URL || "https://zufar-romli-portfolio.tawnyoak2.chatgpt.site").replace(/\/$/, "");
export const absoluteUrl = (path = "/") => new URL(path, siteUrl).toString();
