import assert from "node:assert/strict";
const origin = (process.argv[2] || "http://127.0.0.1:4174").replace(/\/$/, "");
const experienceIds = ["bni-ai-researcher-intern","ui-teaching-assistant","ristek-netsos-member","toska-socialization-coordinator","siwak-ng-project-officer","compfest-sponsorship-expert","ddp0-mentor","betis-quantitative-tutor","toska-socialization-staff"];
const routes = ["/", "/experience", "/projects", "/projects/excel-generator", "/projects/raise", "/projects/udehnih", "/projects/sobat-tani", "/projects/si-kecil", "/projects/sovita-mobile", ...experienceIds.map(id=>`/experience/${id}`)];
const absent = ["/notes", "/notes/", "/notes/unknown", "/projects/unknown", "/projects/sovita-web", "/experience/unknown", "/unknown-route"];
const pages = new Map();
const fetchPage = async (path, redirect = "manual") => {
  const response = await fetch(origin + path, {redirect, signal:AbortSignal.timeout(15000)});
  return {status:response.status, body:await response.text(), headers:response.headers};
};
for (const path of routes) {
  const result = await fetchPage(path);
  assert.equal(result.status, 200, `${path}: expected HTTP 200`);
  assert.equal((result.body.match(/<h1[ >]/g) || []).length, 1, `${path}: exactly one H1`);
  assert.match(result.body, /<main[^>]*id="main"/);
  assert.doesNotMatch(result.body, /\[Your Name\]|lorem ipsum|Coming soon/);
  assert.doesNotMatch(result.body, /href="(?:[^"?#]*\/notes(?:[/?#"]))/);
  assert.doesNotMatch(result.body, />View CV</);
  assert.match(result.body, /mailto:zufarromli@gmail\.com/);
  assert.match(result.body, /https:\/\/www\.linkedin\.com\/in\/zufar-romli-amri\//);
  assert.match(result.body, /name="robots" content="noindex/);
  pages.set(path,result.body);
  console.log(`PASS ${path}: HTTP 200, semantic content, real contacts, no empty actions`);
}
for (const path of absent) {
  const result = await fetchPage(path, "follow"); // Next.js first drops the trailing slash
  assert.equal(result.status, 404, `${path}: expected HTTP 404`);
  assert.match(result.body, /This path doesn(?:'|&#x27;)t go anywhere/);
}
console.log(`PASS ${absent.length} missing routes: branded HTTP 404`);
const titles = [...pages.values()].map(body => body.match(/<title>(.*?)<\/title>/s)?.[1]);
assert.equal(new Set(titles).size, routes.length, "Page titles must be unique");
const checkedAssets = new Set();
for (const [path,html] of pages) {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
  for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const href = match[1].replaceAll("&amp;","&");
    if (href.startsWith("#")) assert(ids.has(href.slice(1)), `${path}: missing anchor ${href}`);
    else if (href.startsWith("/")) {
      const target = new URL(href,origin);
      assert(pages.has(target.pathname), `${path}: link to unavailable page ${href}`);
      if (target.hash) assert(pages.get(target.pathname).includes(`id="${target.hash.slice(1)}"`), `${path}: unavailable home anchor ${href}`);
    }
  }
  for (const match of html.matchAll(/(?:src|href)="(\/[^" ]+\.(?:js|css|png|svg)(?:\?[^" ]*)?)"/g)) checkedAssets.add(match[1]);
}
for (const asset of checkedAssets) assert.equal((await fetchPage(asset)).status,200,`Missing asset: ${asset}`);
const sitemap = await fetchPage("/sitemap.xml");
assert.equal(sitemap.status,200);
assert.equal((sitemap.body.match(/<loc>/g)||[]).length,routes.length);
assert.doesNotMatch(sitemap.body,/\/notes/);
assert.equal((await fetchPage("/social-preview.png")).status,200);
const robots = await fetchPage("/robots.txt");
assert.match(robots.body,/Disallow: \//);
console.log(`PASS internal links, anchors, ${checkedAssets.size} assets, unique metadata, sitemap, social image, private indexing policy`);
console.log("HTTP checks complete. Browser interaction and performance require separate verification.");
