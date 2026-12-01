const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const page = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
const script = page.match(/<script id="shared-learning-entry">([\s\S]*?)<\/script>/)[1];
const base = "https://juri-halveth.github.io/mein-lernportal/";
const landing = "https://juri-halveth.github.io/lernstudio/gratis-lernen/";
for (const [incoming, expected] of [
  ["", landing], ["index.html", landing], ["?lang=ar", landing + "?lang=ar"],
  ["?lang=xx", null], ["?lang=en#lesson/math-0-1", null], ["#map", null],
  ["?code=example", null], ["#access_token=example", null]
]) {
  const calls = [];
  const url = new URL(incoming, base);
  const scope = {URL, URLSearchParams, window:{}, location:{href:url.href, hash:url.hash, search:url.search, replace:value=>calls.push(value)}};
  vm.runInNewContext(script, scope);
  assert.deepEqual(calls,expected ? [expected] : [], incoming);
  assert.equal(Boolean(scope.window.halvethOpeningAtlas), Boolean(expected));
}
