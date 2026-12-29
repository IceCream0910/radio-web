// OpenNext 1.20.2 omits Next.js 16.4's preview props from inlined manifests.
const fs = require("node:fs");
const path = require("node:path").join(__dirname, "../node_modules/@opennextjs/cloudflare/dist/cli/build/patches/plugins/load-manifest.js");
const source = fs.readFileSync(path, "utf8");
const before = "{*-manifest,required-server-files,prefetch-hints}.json";
const after = "{*-manifest,required-server-files,prefetch-hints,preview-props}.json";
if (!source.includes(after)) {
  if (!source.includes(before)) throw new Error("OpenNext manifest patch no longer applies");
  fs.writeFileSync(path, source.replace(before, after));
}
