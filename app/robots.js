export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: "https://orlando-roofrepair.com/sitemap.xml",
  };
}
