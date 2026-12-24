import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const html = await readFile(new URL("../dist/client/index.html", import.meta.url), "utf8");

test("the exported homepage includes the plan and captioned canoe video", () => {
  assert.match(html, /<title>[^<]*Bayou Bartholomew/);
  assert.match(html, /The Recreation Enhancement Plan/);
  assert.match(html, /src="\/media\/canoe-family\.mp4"/);
  assert.match(html, /src="\/media\/canoe-family\.en\.vtt"/);
});

test("the donation links lead to the live campaign", () => {
  assert.match(html, /href="#donation-form"/);
  assert.match(html, /id="donation-form"/);
  assert.match(html, /<iframe[^>]*src="https:\/\/donorbox\.org\/embed\/bayou-bartholomew-waterways-website-donors"/);
});
