import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";

const origin = "https://denyschavez.github.io";
const read = (path) => readFileSync("out" + path, "utf8");
const home = read("/index.html");
const paths = [
  "/",
  ...readdirSync("out/projects")
    .filter((name) => name.endsWith(".html"))
    .map((name) => "/projects/" + name),
];

test("sitemap and homepage cover every exported project", () => {
  const urls = Array.from(
    read("/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g),
    (m) => m[1],
  );
  assert.deepEqual(urls.sort(), paths.map((path) => origin + path).sort());
  assert.ok(read("/robots.txt").includes(origin + "/sitemap.xml"));
  const links = Array.from(
    home.matchAll(/href="(\/projects\/[^"]+\.html)"/g),
    (m) => m[1],
  );
  assert.ok(links.length > 0);
  assert.deepEqual(links.sort(), paths.slice(1).sort());
  const labels = Array.from(
    home.matchAll(/<summary[^>]*aria-label="([^"]+)"/g),
    (m) => m[1],
  );
  assert.equal(new Set(labels).size, links.length);
});
test("profile and resume are present", () => {
  const json = home.match(
    /<script type="application\/ld\+json">(.+?)<\/script>/,
  );
  assert.equal(JSON.parse(json[1])["@type"], "Person");
  const resume = home.match(/href="(\/[^"]+\.pdf)"/)[1];
  assert.deepEqual(
    readFileSync("out" + resume),
    readFileSync("public" + resume),
  );
});
for (const path of paths) {
  test(path + " has matching metadata and working local paths", () => {
    const html = path === "/" ? home : read(path);
    assert.equal(html.match(/rel="canonical"/g)?.length, 1);
    assert.ok(html.includes('rel="canonical" href="' + origin + path + '"'));
    assert.ok(
      html.includes('property="og:url" content="' + origin + path + '"'),
    );
    assert.ok(
      html.includes('name="twitter:card" content="summary_large_image"'),
    );
    const image = new URL(
      html.match(/property="og:image" content="([^"]+)"/)[1],
    );
    assert.equal(image.origin, origin);
    assert.ok(existsSync("out" + image.pathname));
    for (const [, link] of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
      const url = new URL(link, origin + path);
      assert.equal(url.origin, origin);
      assert.ok(existsSync("out" + url.pathname), link);
      if (url.hash)
        assert.ok(
          (url.pathname === "/" ? home : html).includes(
            'id="' + url.hash.slice(1) + '"',
          ),
          link,
        );
    }
  });
}

test("Pages artifact contains static files without links or private build inputs", () => {
  const entries = readdirSync("out", { recursive: true, withFileTypes: true });
  for (const entry of entries) {
    const file = entry.parentPath + "/" + entry.name;
    assert.ok(entry.isFile() || entry.isDirectory(), file);
    assert.doesNotMatch(
      entry.name,
      /^(?:\.env(?:\..*)?|\.git|\.local-reference|\.next|node_modules|\.npmrc|.*\.(?:pem|key|p12|pfx))$/i,
      file,
    );
    if (entry.isFile()) {
      assert.equal(statSync(file).nlink, 1, file);
    }
  }
});
