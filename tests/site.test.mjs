import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import nextConfig from "../next.config.mjs";

const ROOT = process.cwd();

test("next.config.mjs enables trailingSlash, disables poweredByHeader, and sets 6 security headers", async () => {
  assert.equal(nextConfig.trailingSlash, true);
  assert.equal(nextConfig.poweredByHeader, false);

  const headerRules = await nextConfig.headers();
  assert.ok(Array.isArray(headerRules) && headerRules.length > 0);
  const keys = headerRules[0].headers.map((h) => h.key);
  for (const required of [
    "Strict-Transport-Security",
    "X-Frame-Options",
    "X-Content-Type-Options",
    "Referrer-Policy",
    "Permissions-Policy",
    "X-XSS-Protection",
  ]) {
    assert.ok(keys.includes(required), `Missing security header: ${required}`);
  }
});

test("next.config.mjs permanently redirects removed video-editing routes to /", async () => {
  const redirects = await nextConfig.redirects();
  for (const slug of [
    "video-trimmer",
    "video-compressor",
    "video-converter",
    "video-to-gif",
    "extract-audio-from-video",
    "thumbnail-tools",
  ]) {
    const match = redirects.find((r) => r.source === `/${slug}/` && r.destination === "/" && r.permanent === true);
    assert.ok(match, `Missing permanent redirect for /${slug}/`);
  }
});

test("required public SEO, ads, and branding files exist and are non-empty", () => {
  for (const relPath of [
    "public/ads.txt",
    "public/llms.txt",
    "public/freevid-indexnow-2026.txt",
    "public/logo.jpeg",
  ]) {
    const full = path.join(ROOT, relPath);
    assert.ok(fs.existsSync(full), `Missing file: ${relPath}`);
    assert.ok(fs.statSync(full).size > 0, `Empty file: ${relPath}`);
  }
});

test("routes.ts canonicalPaths have trailing slashes and exclude removed editing slugs", () => {
  const routesSrc = fs.readFileSync(path.join(ROOT, "src/config/routes.ts"), "utf8");
  const canonicals = [...routesSrc.matchAll(/canonicalPath:\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(canonicals.length >= 12, `Expected >= 12 tool routes, found ${canonicals.length}`);
  for (const c of canonicals) {
    assert.ok(c.startsWith("/") && c.endsWith("/"), `Invalid canonicalPath without trailing slash: ${c}`);
  }
  for (const removed of ["video-trimmer", "video-compressor", "video-converter"]) {
    assert.ok(!routesSrc.includes(`"${removed}":`), `Removed slug still in routes.ts: ${removed}`);
  }
});

test("merged tool slugs 301-redirect to a page that exists, and routes.ts TOOL_REDIRECTS matches next.config.mjs", async () => {
  const routesSrc = fs.readFileSync(path.join(ROOT, "src/config/routes.ts"), "utf8");
  const liveSlugs = new Set([...routesSrc.matchAll(/canonicalPath:\s*"\/([^"/]+)\/"/g)].map((m) => m[1]));
  const mapSrc = routesSrc.slice(routesSrc.indexOf("TOOL_REDIRECTS"));
  const pairs = [...mapSrc.matchAll(/"([a-z0-9-]+)":\s*"([a-z0-9-]+)"/g)].map((m) => [m[1], m[2]]);
  assert.ok(pairs.length > 0, "TOOL_REDIRECTS is empty");

  const redirects = await nextConfig.redirects();
  for (const [from, to] of pairs) {
    assert.ok(!liveSlugs.has(from), `Redirected slug still has a page: ${from}`);
    assert.ok(liveSlugs.has(to), `Redirect target has no page: ${from} -> ${to}`);
    const match = redirects.find((r) => r.source === `/${from}/` && r.destination === `/${to}/` && r.permanent === true);
    assert.ok(match, `next.config.mjs is missing the redirect /${from}/ -> /${to}/`);
  }
});
