/**
 * Full SEO Automation Suite for DPS Gaming Hub (https://gaming.digitalproductsolutions.in)
 * 1. Authenticates with Google Search Console & Indexing API using service account
 * 2. Submits sitemap to Google Search Console API
 * 3. Publishes all sitemap URLs to Google Indexing API (URL_UPDATED)
 * 4. Submits all URLs to IndexNow (Bing, Yandex, Seznam, Naver)
 * 5. Submits batch URLs & sitemap feed to Bing Webmaster Tools API
 */
const fs = require("fs");
const https = require("https");
const crypto = require("crypto");
const path = require("path");

const SITE_URL = "https://gaming.digitalproductsolutions.in";
const GSC_SITE_URLS = [
  "https://gaming.digitalproductsolutions.in/",
  "sc-domain:gaming.digitalproductsolutions.in",
  "sc-domain:digitalproductsolutions.in",
];
const INDEXNOW_KEY = "a7c4e9f21b6d4c08a35e91f0c2b7d846";
const BING_API_KEY = process.env.BING_API_KEY || "0227f1ee3d5049a7a1c3b41243e15290";

function getAccessToken(creds, scopes) {
  return new Promise((resolve, reject) => {
    const header = { alg: "RS256", typ: "JWT" };
    const now = Math.floor(Date.now() / 1000);
    const claim = {
      iss: creds.client_email,
      scope: scopes.join(" "),
      aud: creds.token_uri || "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    };
    const sHeader = Buffer.from(JSON.stringify(header)).toString("base64url");
    const sClaim = Buffer.from(JSON.stringify(claim)).toString("base64url");
    const sign = crypto.createSign("RSA-SHA256");
    sign.update(sHeader + "." + sClaim);
    const signature = sign.sign(creds.private_key, "base64url");
    const jwt = sHeader + "." + sClaim + "." + signature;

    const postData =
      "grant_type=" +
      encodeURIComponent("urn:ietf:params:oauth:grant-type:jwt-bearer") +
      "&assertion=" +
      encodeURIComponent(jwt);

    const req = https.request(
      creds.token_uri || "https://oauth2.googleapis.com/token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "Content-Length": Buffer.byteLength(postData),
        },
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          try {
            const parsed = JSON.parse(data);
            if (parsed.access_token) resolve(parsed.access_token);
            else reject(new Error(JSON.stringify(parsed)));
          } catch (e) {
            reject(e);
          }
        });
      }
    );
    req.on("error", reject);
    req.write(postData);
    req.end();
  });
}

function httpsJsonRequest(options, payload = null) {
  return new Promise((resolve) => {
    const bodyStr = payload ? (typeof payload === "string" ? payload : JSON.stringify(payload)) : null;
    const headers = { ...(options.headers || {}) };
    if (bodyStr) {
      headers["Content-Length"] = Buffer.byteLength(bodyStr);
    }
    const req = https.request({ ...options, headers }, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        resolve({ status: res.statusCode, data });
      });
    });
    req.on("error", (err) => {
      resolve({ status: "ERROR", error: err.message });
    });
    if (bodyStr) req.write(bodyStr);
    req.end();
  });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function submitGscSitemap(token) {
  console.log("\n=== 1. GOOGLE SEARCH CONSOLE SITEMAP SUBMISSION ===");
  const feedpath = `${SITE_URL}/sitemap.xml`;

  // List verified sites for this service account first
  const sitesRes = await httpsJsonRequest({
    hostname: "www.googleapis.com",
    path: "/webmasters/v3/sites",
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
  console.log("GSC Verified Sites:", sitesRes.data);

  for (const prop of GSC_SITE_URLS) {
    const submitRes = await httpsJsonRequest({
      hostname: "www.googleapis.com",
      path: `/webmasters/v3/sites/${encodeURIComponent(prop)}/sitemaps/${encodeURIComponent(feedpath)}`,
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log(`GSC Sitemap PUT [${prop}] -> Status: ${submitRes.status} ${submitRes.data || "OK"}`);
  }
}

async function submitGoogleIndexing(token, urls) {
  console.log(`\n=== 2. GOOGLE INDEXING API SUBMISSION (${urls.length} URLs) ===`);
  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    const res = await httpsJsonRequest(
      {
        hostname: "indexing.googleapis.com",
        path: "/v3/urlNotifications:publish",
        method: "POST",
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
        },
      },
      { url, type: "URL_UPDATED" }
    );

    if (res.status === 200) {
      successCount++;
      console.log(`[${i + 1}/${urls.length}] 200 OK: ${url}`);
    } else if (res.status === 429 || (res.data && res.data.includes("RESOURCE_EXHAUSTED"))) {
      console.log(`[${i + 1}/${urls.length}] 429 Quota reached for today.`);
      break;
    } else {
      failCount++;
      let msg = res.data;
      try {
        const parsed = JSON.parse(res.data);
        if (parsed.error) msg = parsed.error.message;
      } catch (e) {}
      console.log(`[${i + 1}/${urls.length}] ${res.status}: ${url} -> ${msg}`);
    }
    await sleep(80);
  }

  console.log(`Google Indexing Summary: ${successCount} succeeded, ${failCount} failed out of ${urls.length} URLs.`);
}

async function submitIndexNow(urls) {
  console.log(`\n=== 3. INDEXNOW BULK SUBMISSION (${urls.length} URLs) ===`);
  const payload = {
    host: "gaming.digitalproductsolutions.in",
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList: urls,
  };
  const res = await httpsJsonRequest(
    {
      hostname: "api.indexnow.org",
      path: "/indexnow",
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
    },
    payload
  );
  console.log(`IndexNow Status: ${res.status} ${res.data || "(Accepted)"}`);
}

async function submitBingWebmaster(urls) {
  console.log(`\n=== 4. BING WEBMASTER TOOLS API SUBMISSION ===`);
  const res = await httpsJsonRequest(
    {
      hostname: "ssl.bing.com",
      path: `/webmaster/api.svc/json/SubmitUrlbatch?apikey=${BING_API_KEY}`,
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
    },
    {
      siteUrl: SITE_URL,
      urlList: urls,
    }
  );
  console.log(`Bing SubmitUrlbatch Status: ${res.status} ${res.data || ""}`);
}

async function main() {
  const rootDir = path.join(__dirname, "..");
  const credsPath = path.join(rootDir, "gsc-credentials.json");
  const sitemapPath = path.join(rootDir, ".next", "server", "app", "sitemap.xml.body");

  if (!fs.existsSync(credsPath)) {
    console.error("Credentials file not found at", credsPath);
    process.exit(1);
  }

  const creds = JSON.parse(fs.readFileSync(credsPath, "utf8"));
  console.log("Authenticating service account:", creds.client_email);

  const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
  const urls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  console.log(`Loaded ${urls.length} URLs from the built app sitemap`);

  const gscToken = await getAccessToken(creds, [
    "https://www.googleapis.com/auth/webmasters",
    "https://www.googleapis.com/auth/indexing",
  ]);
  console.log("✓ Google OAuth2 token acquired.");

  await submitGscSitemap(gscToken);
  await submitGoogleIndexing(gscToken, urls);
  await submitIndexNow(urls);
  await submitBingWebmaster(urls);

  console.log("\n=== ALL SEO & INDEXING SUBMISSIONS COMPLETE ===");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
