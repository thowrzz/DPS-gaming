const fs = require("fs");
const path = require("path");

const BASE_URL = "https://gaming.digitalproductsolutions.in";
const LASTMOD = new Date().toISOString().split("T")[0];

const staticRoutes = [
  "",
  "/rentals",
  "/tv-rental",
  "/about",
  "/gaming",
  "/pricing",
  "/membership",
  "/tournaments",
  "/gallery",
  "/reviews",
  "/faq",
  "/contact",
  "/book",
  "/blog",
];

function extractSlugs(filePath, regex) {
  const content = fs.readFileSync(filePath, "utf8");
  return [...content.matchAll(regex)].map((m) => m[1]);
}

function main() {
  const rootDir = path.join(__dirname, "..");

  const localSlugs = extractSlugs(
    path.join(rootDir, "constants", "locations.ts"),
    /slug:\s*"([^"]+)"/g
  );
  const tvSlugs = extractSlugs(
    path.join(rootDir, "constants", "tv-locations.ts"),
    /slug:\s*"([^"]+)"/g
  );
  const blogSlugs = extractSlugs(
    path.join(rootDir, "constants", "blog.ts"),
    /slug:\s*"([^"]+)"/g
  );

  const entries = [
    ...staticRoutes.map((route) => ({
      url: `${BASE_URL}${route}`,
      changefreq: "weekly",
      priority: route === "" || route === "/rentals" || route === "/tv-rental" ? "1.0" : "0.8",
    })),
    ...localSlugs.map((slug) => ({
      url: `${BASE_URL}/location/${slug}`,
      changefreq: "weekly",
      priority: "0.9",
    })),
    ...tvSlugs.map((slug) => ({
      url: `${BASE_URL}/tv-rental/${slug}`,
      changefreq: "weekly",
      priority: "0.9",
    })),
    ...blogSlugs.map((slug) => ({
      url: `${BASE_URL}/blog/${slug}`,
      changefreq: "monthly",
      priority: "0.7",
    })),
  ];

  const xmlItems = entries
    .map(
      (e) =>
        `  <url>\n    <loc>${e.url}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xmlItems}\n</urlset>\n`;

  const outPath = path.join(rootDir, "public", "sitemap.xml");
  fs.writeFileSync(outPath, xml, "utf8");
  console.log(`Generated ${outPath} with ${entries.length} URLs.`);
}

main();
