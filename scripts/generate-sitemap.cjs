// The app metadata route is the only sitemap source. Build first, then inspect the generated XML.
const fs = require("fs");
const path = require("path");
const builtPath = path.join(__dirname, "..", ".next", "server", "app", "sitemap.xml.body");
if (!fs.existsSync(builtPath)) {
  console.error("Build the site first to generate the sitemap.");
  process.exit(1);
}
const xml = fs.readFileSync(builtPath, "utf8");
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!urls.length || new Set(urls).size !== urls.length) {
  console.error("Invalid sitemap: empty or duplicate URLs.");
  process.exit(1);
}
console.log(`Validated ${urls.length} URLs from the built app metadata route. No public sitemap copy generated.`);
