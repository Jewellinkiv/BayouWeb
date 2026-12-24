// Bayou is a single public page. Render the production bundle at build time
// so Pages only serves HTML and assets, with no server or account bindings.
import { access, appendFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import worker from "../dist/server/index.js";

const output = "dist/client";
const response = await worker.fetch(
  new Request("https://bayoubartholomew.com/", { headers: { accept: "text/html" } }),
  { ASSETS: { fetch: async () => new Response(null, { status: 404 }) } },
  { waitUntil() {}, passThroughOnException() {} },
);
if (response.status !== 200 || !response.headers.get("content-type")?.startsWith("text/html")) {
  throw new Error(`Unexpected homepage response: ${response.status}`);
}
const html = await response.text();
if (!html.includes("</html>") || html.includes('name="codex-preview"')) {
  throw new Error("The homepage render is incomplete or still a preview");
}
const assets = new Set();
for (const [, url] of html.matchAll(/\s(?:src|href|poster)="(\/[^/"][^"]*)"/g)) {
  const path = new URL(url, "https://bayoubartholomew.com").pathname;
  if (path !== "/") assets.add(path);
}
for (const path of assets) await access(join(output, decodeURIComponent(path)));
await writeFile(join(output, "index.html"), html);
await writeFile(join(output, "404.html"), '<!doctype html><html lang="en"><meta charset="utf-8"><title>Page not found</title><h1>Page not found</h1><a href="/">Return to Bayou Bartholomew</a></html>');
console.log(`Exported Bayou homepage and verified ${assets.size} local assets.`);

// Expose the public repository revision for cutover and rollback checks.
const revision = process.env.CF_PAGES_COMMIT_SHA;
if (revision) {
  if (!/^[a-f0-9]{40}$/.test(revision)) throw new Error("Invalid Pages commit SHA");
  await appendFile(join(output, "_headers"), `\n/\n  X-Bayou-Revision: ${revision}\n`);
}
