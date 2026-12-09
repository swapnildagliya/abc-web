// Build the Fable 5 Motion Concept site into the folder root.
import { writeFileSync, mkdirSync, existsSync, readdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));

const pageModules = ["home", "book", "productions", "learn", "whatson", "sangam", "festival", "about", "contact", "privacy", "course", "links", "redirects"];
let written = 0;

// Cache-busting: every local CSS/JS link gets ?v=<content fingerprint>, so a
// changed stylesheet or script reaches returning visitors at once (GitHub Pages
// sends no version of its own). Deterministic, so rebuilds stay byte-identical.
const fingerprints = new Map();
function fingerprint(html) {
  return html.replace(/((?:href|src)=")((?:\.\.\/)*|\/)assets\/(css|js)\/([\w.-]+\.(?:css|js))(?:\?v=[^"]*)?"/g, (m, attr, up, kind, file) => {
    const key = `${kind}/${file}`;
    if (!fingerprints.has(key)) {
      const f = join(ROOT, "assets", kind, file);
      fingerprints.set(key, existsSync(f) ? createHash("sha1").update(readFileSync(f)).digest("hex").slice(0, 10) : null);
    }
    const v = fingerprints.get(key);
    return v ? `${attr}${up}assets/${kind}/${file}?v=${v}"` : m;
  });
}

for (const name of pageModules) {
  const file = fileURLToPath(new URL(`./pages/${name}.mjs`, import.meta.url));
  if (!existsSync(file)) { console.log(`(skip ${name} — not written yet)`); continue; }
  const mod = await import(`./pages/${name}.mjs`);
  const outputs = mod.outputs ? mod.outputs() : [{ path: mod.default.def.path ?? pathFor(mod.default.def), html: mod.default.body() }];
  for (const out of outputs) {
    const target = join(ROOT, out.path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, fingerprint(out.html).replace(/^[ \t]+$/gm, "")); // no whitespace-only lines
    written++;
  }
}

function pathFor(def) {
  return def.route ? join(def.route, "index.html") : "index.html";
}

/* GitHub Pages is case-sensitive; macOS is not. Five routes carry capitals
   (/tag/Bhangra, /category/Gent+India+dans+festival and friends) and Squarespace
   served them case-insensitively, so bookmarked lowercase URLs exist in the
   wild. Two casings cannot both exist in a macOS checkout, so the rescue lives
   in 404.html instead: this manifest is what it matches against. */
const routes = [];
(function walk(dir, base = "") {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || ["node_modules", "src", "scripts", "assets", "checkpoints", "deploy"].includes(entry.name)) continue;
    if (entry.isDirectory()) walk(join(dir, entry.name), `${base}/${entry.name}`);
    else if (entry.name === "index.html") routes.push(`${base}/`);
  }
})(ROOT);
writeFileSync(join(ROOT, "routes.json"), JSON.stringify(routes.sort()));

// robots.txt follows the build mode, so a preview build can never ship
// crawl-allowing robots next to noindex pages (or the reverse).
const { PREVIEW } = await import("./shell.mjs");
writeFileSync(join(ROOT, "robots.txt"), PREVIEW
  ? `User-agent: *\nDisallow: /\n\n# Preview build (ABC_PREVIEW=1): every page is noindex.\n`
  : `User-agent: *\nAllow: /\n\nSitemap: https://abcdans.com/sitemap.xml\n`);
console.log(`built ${written} files · ${routes.length} routes in the manifest`);
