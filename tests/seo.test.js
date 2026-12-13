import { access, readFile } from "node:fs/promises";
import test from "node:test";
import assert from "node:assert/strict";
import { divineHarvestLegacy as legacy, pageMeta, projectPageIds, projects, storeItems } from "../src/data.js";

const app = await readFile(new URL("../src/App.jsx", import.meta.url), "utf8");
const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const router = await readFile(new URL("../site-router/src/index.ts", import.meta.url), "utf8");
const data = await readFile(new URL("../src/data.js", import.meta.url), "utf8");

test("public navigation uses pathname history and crawlable links", () => {
  assert.match(app, /window\.history\.pushState/);
  assert.match(app, /window\.addEventListener\("popstate"/);
  assert.match(app, /href=\{pathForPage\(pageId\)\}/);
  assert.doesNotMatch(app, /href=\{`#\$\{item\.pageId\}`\}/);
});

test("static metadata uses real canonical paths", () => {
  assert.doesNotMatch(html, /https:\/\/ballai\.dev\/#/);
  assert.match(html, /https:\/\/ballai\.dev\/projects\/divine-harvest/);
  assert.match(html, /https:\/\/ballai\.dev\/projects\/countdown/);
  assert.match(html, /https:\/\/ballai\.dev\/projects\/ai-anticheat/);
  assert.match(html, /https:\/\/github\.com\/Ballaii\/predictive-maintenance-control-center/);
});

test("edge router protects publication visibility and generates SEO endpoints", () => {
  assert.match(router, /stage = 'published'/);
  assert.match(router, /visibility = 'visible'/);
  assert.match(router, /archived_at IS NULL/);
  assert.match(router, /sitemap\.xml/);
  assert.match(router, /robots\.txt/);
  assert.match(router, /Response\.redirect/);
  assert.match(router, /escapeHtml/);
  assert.match(router, /\/projects\/ai-anticheat/);
});

test("Legacy has a distinct demo page, published metadata and local gallery", async () => {
  const path = "/projects/divine-harvest-legacy";
  assert.ok(projectPageIds.includes(legacy.id));
  assert.equal(legacy.id, path.split("/").pop());
  const project = projects.find(({ id }) => id === legacy.id);
  assert.equal(project.badge, "Demo available");
  const listing = storeItems.find(({ pageId }) => pageId === legacy.id);
  assert.equal(listing.title, legacy.title);
  assert.equal(project.image, legacy.logo);
  assert.equal(listing.image, legacy.logo);
  assert.equal(pageMeta[legacy.id].image, `https://ballai.dev/${legacy.logo}`);
  assert.equal(legacy.actionUrl, "https://ballaii.itch.io/divine-harvest-legacy#download");
  assert.equal(legacy.trailer, "7wuYvIgRlzI");
  assert.equal(legacy.screenshots.length, 4);
  for (const asset of [legacy.logo, legacy.trailerPoster, ...legacy.screenshots.map(({ src }) => src)]) {
    await access(new URL(`../public/${asset}`, import.meta.url));
  }
  const profile = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const entry = profile.hasPart.find(({ name }) => name === legacy.title);
  assert.equal(entry.url, `https://ballai.dev${path}`);
  assert.equal(entry.image, pageMeta[legacy.id].image);
  assert.match(router, /const staticPaths = \[.*"\/projects\/divine-harvest-legacy"/);
  assert.ok(router.includes(pageMeta[legacy.id].title));
});

test("portfolio separates CountDown from the other games", () => {
  assert.match(data, /name: "CountDown"/);
  assert.match(data, /type: "4 day project"/);
  assert.match(data, /id: "divine-harvest-legacy"/);
  assert.match(data, /id: "seconds-thief-3d"/);
  assert.match(data, /name: "Second's Thief"/);
  assert.match(data, /upcoming: true/g);
  assert.match(router, /const staticPaths = \[.*"\/projects\/countdown"/);
  assert.doesNotMatch(router, /const staticPaths = \[.*"\/projects\/seconds-thief"/);
  assert.ok(router.includes('"/projects/seconds-thief") return Response.redirect(`${publicOrigin}/projects/countdown${url.search}`, 301)'));
  assert.match(app, /upcoming-project-art/);
});
