// Static parity + fact QA for the Fable 5 Motion Concept.
// Run: node scripts/qa-static.mjs
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { eventSets, currentEventSchemas, BUILD_TODAY } from "../src/events.mjs";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
let pass = 0, fail = 0;
const failures = [];
function check(name, ok, detail = "") {
  if (ok) { pass++; }
  else { fail++; failures.push(`${name}${detail ? " — " + detail : ""}`); }
}

/* ---------- route inventory ---------- */
function walkRoutes(dir = ROOT, base = "") {
  let out = [];
  for (const d of readdirSync(dir, { withFileTypes: true })) {
    if (!d.isDirectory()) continue;
    if (["assets", "checkpoints", "scripts", "src", "node_modules", ".claude", "exports"].includes(d.name)) continue;
    const rel = base ? `${base}/${d.name}` : d.name;
    if (existsSync(join(dir, d.name, "index.html"))) out.push(rel);
    out = out.concat(walkRoutes(join(dir, d.name), rel));
  }
  return out;
}
const routes = walkRoutes();
const fullPages = routes.filter(r => !readFileSync(join(ROOT, r, "index.html"), "utf8").includes('http-equiv="refresh"'));
const stubs = routes.filter(r => readFileSync(join(ROOT, r, "index.html"), "utf8").includes('http-equiv="refresh"'));
// 20 route dirs since 2026-09-08: privacy/ is the GDPR notice.
// 19 route dirs since 2026-09-07: sangam/ is the production's own page.
// 18 route dirs since 2026-09-06: contact/thank-you/ is where a no-JS form POST
// lands. It is noindex and deliberately absent from sitemap.xml.
// 21 route dirs since 2026-09-28: links/ is ABC's Instagram link-in-bio (kept
// out of sitemap.xml like thank-you/: a hub, not a destination).
// 22 route dirs since 2026-11-10: productions/ is ABC's own stage work (was a redirect to /book/).
check("22 full pages (21 route dirs + homepage)", fullPages.length === 21, `got ${fullPages.length}: ${fullPages.join(", ")}`);
check("thank-you page is noindex", readFileSync(join(ROOT, "contact/thank-you/index.html"), "utf8").includes('name="robots" content="noindex'));
check("thank-you page stays out of the sitemap", !readFileSync(join(ROOT, "sitemap.xml"), "utf8").includes("thank-you"));
check("83 redirect stubs", stubs.length === 83, `got ${stubs.length}`);
check("homepage exists", existsSync(join(ROOT, "index.html")));
check("404.html exists", existsSync(join(ROOT, "404.html")));
check("404 uses root-absolute assets", readFileSync(join(ROOT, "404.html"), "utf8").includes('href="/assets/'));
const redirectsFile = readFileSync(join(ROOT, "_redirects"), "utf8");
const rules = redirectsFile.split("\n").filter(l => l.trim() && !l.startsWith("#"));
check("_redirects has 82 rules", rules.length === 82, String(rules.length));
// Unforced rules lose to the HTML stubs on Netlify. All of them must be forced.
check("every redirect rule is forced", rules.every(l => l.trim().endsWith("301!")),
  rules.find(l => !l.trim().endsWith("301!")));
// While the site is a preview host it must disallow crawling and carry no
// sitemap line; a launch build restores the sitemap reference.
const robots = readFileSync(join(ROOT, "robots.txt"), "utf8");
const previewBuild = readFileSync(join(ROOT, "index.html"), "utf8").includes('name="robots" content="noindex');
check("robots.txt matches the build mode",
  previewBuild ? robots.includes("Disallow: /") : robots.includes("sitemap.xml"));
check("every page is noindex in a preview build, or none is",
  ["index.html","contact/index.html","about/index.html"]
    .every(f => readFileSync(join(ROOT, f), "utf8").includes('content="noindex') === previewBuild));
// 20 since 2026-09-08: /sangam/ and /privacy/ were added after the sitemap was
// last written by hand, and a page missing from the sitemap on launch day is a
// page Google has no reason to look for.
const sitemapUrls = (readFileSync(join(ROOT, "sitemap.xml"), "utf8").match(/<loc>/g) || []).length;
check("sitemap has 20 URLs", sitemapUrls === 20, String(sitemapUrls));
for (const route of ["sangam", "privacy"]) {
  check(`sitemap lists /${route}/`, readFileSync(join(ROOT, "sitemap.xml"), "utf8").includes(`/${route}/`));
}
check("43 calendar files", readdirSync(join(ROOT, "abc-calendar")).filter(f => f.endsWith(".ics")).length === 43);

/* ---------- page-level checks ---------- */
const pages = ["index.html", ...fullPages.map(r => `${r}/index.html`)];
const bannedImages = ["dansen-in-t-park-2026.jpg", "dokfeesten-2026.jpg", "dance-yoga-summer-retreat-2026.jpg", "opening-party.jpg"];
for (const p of pages) {
  const html = readFileSync(join(ROOT, p), "utf8");
  const name = p.replace("/index.html", "") || "home";
  check(`${name}: canonical`, /rel="canonical" href="https:\/\/abcdans\.com\//.test(html));
  check(`${name}: og + twitter meta`, html.includes('property="og:image"') && html.includes('name="twitter:card"'));
  check(`${name}: Organization schema`, html.includes('"@type":"Organization"'));
  check(`${name}: founding year 2017`, html.includes('"foundingDate":"2017"'));
  check(`${name}: no mailto`, !html.includes("mailto:"));
  check(`${name}: no raw email`, !/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(html.replace(/[a-z]+@keyframes/g, "").replace(/@media|@font-face|@import/g, "")));
  check(`${name}: no absolute local paths`, !html.includes("/Users/"));
  check(`${name}: no misleading 2016 founding`, !/since 2016|founded.*2016/i.test(html));
  for (const banned of bannedImages) check(`${name}: excluded image ${banned} not used`, !html.includes(banned));
  // intrinsic dimensions on local imgs
  const imgs = [...html.matchAll(/<img [^>]*>/g)].map(m => m[0]).filter(t => !t.includes("http"));
  for (const tag of imgs) check(`${name}: img has width/height`, /width="\d+"/.test(tag) && /height="\d+"/.test(tag), tag.slice(0, 80));
  // link resolution (internal)
  const dir = dirname(join(ROOT, p));
  const hrefs = [...html.matchAll(/(?:href|src)="([^"#]+?)(?:#[^"]*)?"/g)].map(m => m[1])
    .filter(h => !h.startsWith("http") && !h.startsWith("data:") && !h.startsWith("mailto"));
  for (const h of hrefs) {
    const assetPath = h.split("?")[0];
    const target = assetPath.startsWith("/") ? join(ROOT, assetPath) : resolve(dir, assetPath);
    const okTarget = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, "index.html")));
    check(`${name}: link resolves ${h}`, okTarget);
  }
}

/* ---------- whats-on specifics ---------- */
const whatsOn = readFileSync(join(ROOT, "whats-on/index.html"), "utf8");
const codexEvents = JSON.parse(readFileSync(join(ROOT, "src/data/events.json"), "utf8"));
// Redesign: /whats-on/ is the past archive plus any upcoming PUBLIC ABC PERFORMANCE; other upcoming events (GIDF, Shoonya series) are not listed there.
const listedOnWhatsOn = ev => ev.status === "past" || ev.kind === "performance";
check("every listed event has a detail", (whatsOn.match(/class="event-detail"/g) || []).length === eventSets(codexEvents.events).events.filter(listedOnWhatsOn).length);
// Counts are DERIVED, not frozen: a hardcoded "7 upcoming" silently becomes a
// lie the morning after an event ends, which is exactly how three finished
// events stayed on the agenda. Compare the page against the same date logic
// the build uses instead.
const sets = eventSets(codexEvents.events);
// Redesign: only upcoming performances are listed on /whats-on/ (none ahead as of 2026-12-08).
const upcomingPerformances = sets.upcoming.filter(e => e.kind === "performance");
check(`${upcomingPerformances.length} upcoming performances listed (as of ${BUILD_TODAY})`, (whatsOn.match(/data-status="upcoming"/g) || []).length === upcomingPerformances.length);
check(`${sets.past.length} past (as of ${BUILD_TODAY})`, (whatsOn.match(/data-status="past"/g) || []).length === sets.past.length);
check("no finished event is still labelled upcoming", sets.upcoming.every(e => e.end >= BUILD_TODAY));
// Redesign: anchors exist for every listed event (past archive + upcoming performances).
for (const e of sets.events.filter(listedOnWhatsOn)) check(`event anchor #${e.id}`, whatsOn.includes(`id="${e.id}"`));
check("Event schemas match the upcoming set", (whatsOn.match(/"@type":"Event"/g) || []).length === currentEventSchemas(codexEvents.schemas).length);
check("ics links present", (whatsOn.match(/abc-calendar\/[a-z0-9-]+\.ics/g) || []).length >= 40);
check("Kathak stays North Indian", !/South India.?s Kathak/i.test(whatsOn));
// No past event may supply a picture to the agenda, and no event may borrow
// another event's photo — one shared fallback image is how every ABC date
// ended up illustrated by the same July crowd shot.
// Scoped to the agenda itself: the page hero legitimately carries a credited
// archive shot ("Benenwerk · Bruges"), which is mood, not a listing.
const agenda = whatsOn.slice(whatsOn.indexOf('id="agenda"'), whatsOn.indexOf('id="past-events"') + 1 || whatsOn.length);
const pastImages = sets.past.filter(e => e.image).map(e => e.image.src);
check("no past event's photo is shown in the agenda", pastImages.every(src => !agenda.includes(src)));
const usedEventPhotos = [...agenda.matchAll(/assets\/img\/events\/[a-z0-9._-]+/g)].map(m => m[0].split("/").pop());
check("every agenda photo belongs to an upcoming event",
  usedEventPhotos.every(f => sets.upcoming.some(e => e.image && e.image.src.endsWith(f))));
check("past never labelled upcoming", !/data-status="past"[^>]*data-status="upcoming"/.test(whatsOn));
const homeDated = readFileSync(join(ROOT, "index.html"), "utf8");
// Redesign: the dated block on the homepage is the next-strip (was the poster-card agenda).
const homeAgenda = homeDated.slice(homeDated.indexOf('class="next-strip'), homeDated.indexOf('aria-labelledby="recent"'));
const expectedSpotlight = sets.upcoming.find(event => event.id.startsWith("sangam-"))
  || sets.upcoming.find(event => event.kind === "performance")
  || sets.upcoming[0];
// SANGAM's card links to its own page; other cards link to their agenda entry.
const firstHomeLink = homeAgenda.match(/href="(?:whats-on\/#([a-z0-9-]+)|(sangam)\/)"/);
const firstHomeEvent = firstHomeLink?.[1] || (firstHomeLink?.[2] && expectedSpotlight?.id);
check("homepage promotes a current ABC date", firstHomeEvent === expectedSpotlight?.id ||
  (!sets.upcoming.some(event => event.kind === "performance") &&
    !!sets.upcoming.find(event => event.id === "gent-india-dans-festival-2027") &&
    homeAgenda.includes('href="https://gidf.abcdans.com/"')), firstHomeEvent);
if (sets.upcoming.some(event => event.id.startsWith("sangam-"))) {
  // Redesign: no hero "Discover SANGAM" button or agenda spotlight; the strip links to /sangam/ and /whats-on/ lists the entry.
  check("homepage next-strip links directly to SANGAM", homeAgenda.includes('href="sangam/"'));
  check("What's On lists SANGAM", whatsOn.includes('id="sangam-2027-03"'));
}

// Redesign: the "Next on stage" list left /book/; the homepage strip carries it.
// Label "Next on stage" is only allowed while a public ABC performance is ahead;
// otherwise the strip says "Coming up" and points at GIDF (organised by ABC).
// The retired sentence "No public ABC performance is announced yet." must not return.
const strip = homeDated.slice(homeDated.indexOf('class="next-strip'), homeDated.indexOf('id="company"'));
const nextPerformance = sets.upcoming.find(e => e.kind === "performance");
if (nextPerformance) {
  check("home strip is labelled Next on stage and names the performance", />Next on stage<\/p>/.test(strip) && strip.includes(nextPerformance.title.split(/\s+[·—]\s+/)[0].replace(/\s*\d{4}\s*$/, "").trim()));
} else if (sets.upcoming.find(e => e.id === "gent-india-dans-festival-2027")) {
  check("home strip says Coming up and names GIDF", />Coming up<\/p>/.test(strip) && !/Next on stage/.test(strip) && strip.includes('href="https://gidf.abcdans.com/" target="_blank" rel="noopener">Gent India Dans Festival, 7–9 May 2027, organised by ABC'));
} else {
  // Nothing ahead: the strip is left out rather than saying nothing.
  check("home strip is absent when nothing is ahead", !homeDated.includes('class="next-strip'));
}
const stripShown = homeDated.includes('class="next-strip');
check("home strip keeps the news link and drops the retired sentence", (!stripShown || strip.includes("Get ABC news")) && !/No public ABC performance/.test(homeDated));
check("no page says a date 'will be announced'", !/will be announced here|announced here as soon/.test(homeDated + readFileSync(join(ROOT, "whats-on/index.html"), "utf8")));
check("no page uses the GIDF Grand Finale student photo (finale-hero.jpg)", routes.every(r => !readFileSync(join(ROOT, r, "index.html"), "utf8").includes("finale-hero")));
check("no page uses a Michael Backaert photo (owner decision 2026-12-09)", routes.every(r => !/backaert|tera-taali-gidf-2023/i.test(readFileSync(join(ROOT, r, "index.html"), "utf8"))));
check("every local CSS/JS link carries a content fingerprint (?v=)", routes.every(r => !/(?:href|src)="(?:\.\.\/)*\/?assets\/(?:css|js)\/[\w.-]+\.(?:css|js)(?!\?v=[0-9a-f]{10}")/.test(readFileSync(join(ROOT, r, "index.html"), "utf8"))));
check("/book/ no longer carries a Next on stage list", !/Next on stage/.test(readFileSync(join(ROOT, "book/index.html"), "utf8")));

/* Redesign: weekly classes belong to Shoonya Dance Centre and workshops to
   Swapnil, so /learn/ no longer lists a timetable. It used to claim a grid of
   nine weekly classes (authority: Event Submission docs/sep-2026-canonical.md);
   that grid now lives with Shoonya, and these checks pin the signpost instead. */
const learnPage = readFileSync(join(ROOT, "learn/index.html"), "utf8");
check("/learn/ lists no weekly timetable (Shoonya owns it)", !/class="class-cell"/.test(learnPage) && !/\bweekly classes\b[^<]*\bnine\b/i.test(learnPage));
check("/learn/ sends weekly classes to Shoonya registration", learnPage.includes('href="https://schedule.shoonyadance.com/register/"') && /Weekly classes and registration are at Shoonya Dance Centre/.test(learnPage));
check("/learn/ links the free Bollywood video course", learnPage.includes('href="../learn-to-dance-bollywood/"'));
// Level names must match sep-2026-canonical.md and the personal site. ABC used
// to say Foundation/Advanced/Progressive for what everyone else calls Level 2
// and Level 3, and a beginner cannot tell those are the same thing.
const OLD_LEVELS = /<small>(Foundation|Advanced|Progressive|All levels)<\/small>/;
/* Jekyll turned the repo's own working notes into public pages: AUDIT.html,
   ASSET_MAP.html, MOTION_SYSTEM.html and CODEX-HANDOFF.html all returned 200 on
   the preview host, outside the sitemap and outside every indexing control.
   .nojekyll stops that. Without it they come back silently. */
check(".nojekyll present, so working docs are not rendered into pages", existsSync(join(ROOT, ".nojekyll")));
check("route manifest exists for the 404 rescue", existsSync(join(ROOT, "routes.json")));
/* 404.html is GENERATED by src/pages/redirects.mjs. The rescue was first written
   straight into 404.html and the next build silently erased it — the whole
   point of fixing generators rather than outputs. This checks the built file,
   so an edit that lives only in the output cannot survive a rebuild unnoticed. */
const notFound = readFileSync(join(ROOT, "404.html"), "utf8");
check("404 carries the case-insensitive rescue", notFound.includes("routes.json") && notFound.includes("location.replace"));
check("the rescue is in the generator, not just the output",
  readFileSync(join(ROOT, "src/pages/redirects.mjs"), "utf8").includes("routes.json"));
check("/learn/ uses the shared level names", !OLD_LEVELS.test(learnPage), (learnPage.match(OLD_LEVELS) || [])[1]);

// The filter above drops anything unclassified, so a new performance added
// without a "kind" would vanish from /book/ silently rather than loudly.
for (const e of sets.upcoming) {
  check(`upcoming event "${e.id}" is classified`, ["performance", "class", "open-day", "festival"].includes(e.kind), e.kind || "missing kind");
}

// The archive legitimately carries the marketing voice each event was sold
// with at the time — 22 of the 40 past bodies say "dive into", "immerse
// yourself", "unforgettable". That is a record and it is collapsed behind
// <details>. What must not happen is a NEW event importing that language into
// the live agenda, where it is the first thing a programmer reads.
const SLOP = /\b(dive into|immerse yourself|unforgettable|vibrant world|essence of|whether you(?:'re| are)|get ready to|thrilled to|exhilarating|mesmeriz\w+|embark|unlock your|elevat\w+|seamless\w*)\b/i;
for (const e of sets.upcoming) {
  const prose = (e.body || "").replace(/<[^>]+>/g, " ");
  const found = prose.match(SLOP);
  check(`upcoming event "${e.id}" is free of marketing filler`, !found, found && found[0]);
}

// Every upcoming event must offer a way to act on it. The agenda template
// carries no ticket link of its own — the button lives inside each event's
// body HTML in events.json. An event added without one renders as a date the
// visitor can read and cannot book, and nothing else in the build notices.
for (const e of sets.upcoming) {
  const body = e.body || "";
  // Any outbound destination counts — a ticket shop, a Shoonya class page, the
  // booking form. The .ics download does not: adding a date to a calendar is
  // not the same as being able to attend it.
  const actionable = [...body.matchAll(/href="([^"]+)"/g)]
    .map(m => m[1])
    .some(h => !/\.ics$/i.test(h) && (/^https?:/i.test(h) || /\/(book|contact)\//.test(h)));
  // A sold-out event has no ticket link on purpose; its body says so.
  const soldOut = /aria-disabled="true">Sold out</.test(body);
  check(`upcoming event "${e.id}" offers a booking or ticket link (or says sold out)`, actionable || soldOut);
}

/* ---------- enquiry forms ---------- */
const contact = readFileSync(join(ROOT, "contact/index.html"), "utf8");
// ABC = performances only since 2026-09-19: the private-coaching enquiry form was
// removed from Contact; only the performance-booking form remains. Coaching,
// workshops and choreography now route to https://swapnil.dance/workshops/.
check("contact carries the performance-booking enquiry form", (contact.match(/class="enquiry-form"/g) || []).length === 1);
check("booking form anchor #book", contact.includes('id="book-abc"') && contact.includes('id="book"'));
check("no leftover coaching form/anchor", !contact.includes('id="coaching"'));
check("contact points coaching/workshops to swapnil.dance", contact.includes("https://swapnil.dance/workshops/"));
check("forms post to Web3Forms", (contact.match(/action="https:\/\/api\.web3forms\.com\/submit"/g) || []).length === 1);
check("forms carry an access key", (contact.match(/name="access_key" value="[0-9a-f-]{36}"/g) || []).length === 1);
// Must be absolute: Web3Forms redirects server-side, so a relative path would
// resolve against api.web3forms.com.
check("forms have an absolute no-JS redirect to the thank-you page", (contact.match(/name="redirect" value="https:\/\/[^"]+\/contact\/thank-you\/"/g) || []).length === 1);
check("forms carry a honeypot", (contact.match(/name="botcheck"/g) || []).length === 1);
check("each form has a distinct subject", new Set(contact.match(/name="subject" value="([^"]+)"/g) || []).size === 1);
// D-074: no address may appear in markup we author, on any page.
for (const [route, html] of Object.entries({ "contact/": contact, "contact/thank-you/": readFileSync(join(ROOT, "contact/thank-you/index.html"), "utf8") })) {
  check(`no email address in ${route}`, !/mailto:|[a-z0-9._-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(html));
}

/* ---------- lessons ---------- */
const lessons = JSON.parse(readFileSync(join(ROOT, "src/data/lessons.json"), "utf8"));
check("10 lesson pages", lessons.length === 10);
for (const l of lessons) {
  const f = join(ROOT, "learn-to-dance-bollywood", l.slug, "index.html");
  check(`lesson ${l.slug} exists`, existsSync(f));
  if (!existsSync(f)) continue;
  const html = readFileSync(f, "utf8");
  check(`lesson ${l.slug}: nocookie embed`, html.includes("youtube-nocookie.com/embed/"));
  check(`lesson ${l.slug}: VideoObject`, html.includes('"@type":"VideoObject"'));
  check(`lesson ${l.slug}: BreadcrumbList`, html.includes('"@type":"BreadcrumbList"'));
}

/* ---------- redirects parity with Codex ---------- */
const dataRedirects = JSON.parse(readFileSync(join(ROOT, "src/data/redirects.json"), "utf8"));
check("82 redirect definitions", dataRedirects.length === 82);
for (const r of dataRedirects) {
  const f = join(ROOT, r.route, "index.html");
  check(`stub ${r.route}`, existsSync(f) && readFileSync(f, "utf8").includes(`url=${r.target}`));
}

/* ---------- brand guardrails ---------- */
const home = readFileSync(join(ROOT, "index.html"), "utf8");
// strip tags first — the statement is typeset as "This is <em>ABC.</em>",
// so a raw substring test would miss a statement that is plainly present
const homeText = home.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
// Redesign: the film opening states "Indian dance from Ghent." (was the "Not one dance / Not one stage" caption sequence).
check("central statement present", /Indian dance from Ghent\./i.test(homeText) && /Indian dance with roots, context and joy\./i.test(homeText));
check("hero statement preserves the plain/serif type pairing",
  home.includes('<h1>Indian dance<br><em>from Ghent.</em></h1>'));
// Redesign: the hero button reads "Book a performance" (was "Book ABC").
check("Book a performance opens the enquiry form while Performances remains its own route",
  home.includes('class="button button-yellow" href="contact/#book">Book a performance')
  && home.includes('href="book/">Performances</a>'));
// Redesign order: opening film, next strip, recent stages, offer, company, close (was events, company, performances, pathways, finale).
const homeOrder = ['class="abc-opening', ...(home.includes('id="events"') ? ['id="events"'] : []), 'aria-labelledby="recent"', 'aria-labelledby="work"', 'id="company"', 'class="abc-close'].map(m => home.indexOf(m));
check("homepage keeps the agreed concise section order", homeOrder.every((p, i) => p >= 0 && (i === 0 || p > homeOrder[i - 1])));
check("redundant homepage story, ownership marquee and archive strip are gone",
  !home.includes('id="story"') && !home.includes('Postcards from the road')
  && !home.includes('ABC performs') && !home.includes('yes, beginners too'));
check("performance proof retains the useful company numbers",
  // 40+ matches the published record on /book/ (40 entries); the unsourced
  // 44+ and "12+ cities" were retired on Swapnil's call, 26 Sep 2026.
  home.includes('class="proof-stats"') && /40\+/.test(home) && !/44\+|12\+/.test(home) && /2017/.test(home));
const joiningOrder = ["Swapnil Dagliya", "Narcisse Merlier", "Svetlana Bubnova", "Sara Van Holm",
  "Chiara Bisinelli", "Kaushika Kumar", "Laurien De Ridder", "Haike Bourgeois",
  "Shreya Vaidya", "Khushboo Agarwal", "Roshni Tela", "Siddhy Ganesh Shetty",
  "Srimahavalli Thiyagarajan"];
const aboutRoster = readFileSync(join(ROOT, "about/index.html"), "utf8");
for (const [label, html] of [["home", home], ["about", aboutRoster]]) {
  const positions = joiningOrder.map(name => html.indexOf(`>${name}<`));
  check(`${label}: dancers follow the documented joining order`,
    positions.every((position, i) => position >= 0 && (i === 0 || position > positions[i - 1])));
}
check("no room metaphor", !/room to move|kind of room/i.test(home));
// The homepage linked the 17.1 MiB edit master until 2026-09-08, so every
// desktop visitor downloaded it. Masters live in assets/media/_originals/ and
// must never be linked from a page.
check("hero uses the one-file desktop + phone films", home.includes("abc-hero-desktop.mp4") && home.includes("abc-hero-phone.mp4"));
check("hero loads no stream loader or YouTube player", !/iframe_api|\.m3u8|MediaSource/.test(home));
check("no page links an edit master", !home.includes("_originals/") && !home.includes("-master.mp4"));
// No autoplay attribute: script starts the film so reduced motion is respected.
check("hero muted looped playsinline", /<video[^>]*muted[^>]*loop[^>]*playsinline/.test(home));
const learn = readFileSync(join(ROOT, "learn/index.html"), "utf8");
// Redesign: /learn/ no longer carries the online-coaching copy or the three swapnil.dance CTAs;
// coaching and workshops are booked on swapnil.dance, so the page must not sell them itself.
check("learn no longer carries coaching/Garba sales copy", !/Zoom|Garba/.test(learn) && !/swapnil\.dance/.test(learn));
check("no learn coaching/workshop CTA routes to contact", !/href="\.\.\/contact\/"[^>]*>(Ask about (private )?coaching|Bring a Garba)/.test(learn));
const festival = readFileSync(join(ROOT, "festival/index.html"), "utf8");
check("festival redirects to the official GIDF site", festival.includes('rel="canonical" href="https://gidf.abcdans.com/"') && festival.includes('href="https://gidf.abcdans.com/"') && festival.includes('location.replace(target.href)'));
check("festival migration preserves useful deep links", festival.includes('"#edition-five":"#pass"') && festival.includes('"#expect":"#festival"') && festival.includes('"#archive":"#editions"'));
const about = readFileSync(join(ROOT, "about/index.html"), "utf8");
check("about keeps #story anchor", about.includes('id="story"'));
check("founded 2017 in about copy", about.includes("founded ABC in 2017") || about.includes("Since 2017"));

/* ---------- v4.4 (Codex F-06.2/3): copy lint + duplicate headings ---------- */
const FULL_PAGES = [
  "index.html", "book/index.html", "learn/index.html", "whats-on/index.html",
  "about/index.html", "contact/index.html",
  "learn-to-dance-bollywood/index.html",
  ...["lesson-1-step-touch","lesson-1-dip-variations","lesson-2-dip","lesson-2-swings",
      "lesson-3-around-the-world","lesson-3-sexy-girl","lesson-4-cross","lesson-4-flowers",
      "lesson-5-shoulder-step","lesson-5-touch-up-revision"].map(s => `learn-to-dance-bollywood/${s}/index.html`),
];
const BANNED = [
  [/(?<!green |dressing |changing )\broom\b/i, "room metaphor"], // literal backstage rooms are facts, not the banned metaphor (20 Nov 2026)
  [/barefoot[^.<]*\b(probably|you do you)\b/i, "hedged barefoot joke"],
  [/mailto:/i, "mailto link"],
  [/[\w.+-]+@[\w-]+\.[a-z]{2,}/i, "raw e-mail address"],
];
for (const p of FULL_PAGES) {
  const html = readFileSync(join(ROOT, p), "utf8");
  const text = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
  for (const [re, label] of BANNED) {
    const target = label === "mailto link" ? html : text;
    check(`copy lint ${p}: no ${label}`, !re.test(target), (target.match(re) || [""])[0].slice(0, 40));
  }
  // duplicate h2/h3 inside the same details/section block.
  // Scope: template-authored headings only — event bodies and fold prose are
  // carried verbatim from the authority build and are not ours to rewrite.
  // Class names legitimately repeat across levels (two Bollyfolk classes).
  // Swapnil teaches Yoga twice a week (Tue 19:35, Wed 17:20), the same way
// Bollyfolk and Bollywood run at two levels. A repeat here is the timetable
// being complete, not a duplicated heading.
const DUPE_OK = new Set(["bollyfolk", "bollywood", "yoga"]);
  const templated = html
    .replace(/<div class="event-detail-body">[\s\S]*?<\/details>/g, "</details>")
    .replace(/<div class="fold-body">[\s\S]*?<\/details>/g, "</details>");
  for (const block of templated.split(/<details|<\/details>|<section\b/)) {
    const heads = [...block.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/g)]
      .map(m => m[1].replace(/<[^>]+>/g, "").trim().toLowerCase())
      .filter(h => h && !DUPE_OK.has(h));
    const dupe = heads.find((h, i) => heads.indexOf(h) !== i);
    check(`no duplicate heading in block of ${p}`, !dupe, dupe);
    if (dupe) break;
  }
}
// governing docs stay clean too
for (const doc of ["ASSET_MAP.md", "MOTION_SYSTEM.md", "README.md"]) {
  const t = readFileSync(join(ROOT, doc), "utf8");
  check(`${doc}: no room metaphor`, !/\broom\b(?![- ]?(free|mate)|s\b)/i.test(t.replace(/shoe-free/g, "")), (t.match(/.{0,30}\broom\b.{0,30}/i) || [""])[0]);
}

/* ---------- 26 Sep 2026 guards (Codex review of the review fixes) ----------
   Each one would have caught a defect that stayed live under a green suite. */
// 1. SANGAM runtime: 70 minutes + a 20-minute interval (owner file:
//    Design System/events/performance/2026-11-07-sangam-copy.md). The old
//    "sixty / fifteen" copy survived in events.json and the .ics after the
//    page itself was fixed.
const icsFiles = readdirSync(join(ROOT, "abc-calendar")).filter(f => f.endsWith(".ics"));
const sangamSources = [
  ["events.json", readFileSync(join(ROOT, "src/data/events.json"), "utf8")],
  ...fullPages.map(r => [`/${r}/`, readFileSync(join(ROOT, r, "index.html"), "utf8")]),
  ["/", readFileSync(join(ROOT, "index.html"), "utf8")],
  ...icsFiles.map(f => [f, readFileSync(join(ROOT, "abc-calendar", f), "utf8")]),
];
for (const [where, text] of sangamSources) {
  check(`${where}: no retired SANGAM runtime`, !/sixty minutes|fifteen-minute interval/i.test(text));
}
check("SANGAM page states 70 + 20", readFileSync(join(ROOT, "sangam/index.html"), "utf8").includes("70 minutes plus a 20-minute interval"));

// 2. Event organiser follows ownership: Shoonya runs classes and open days.
//    Every schema used to default to ABC's @id.
const kindOf = Object.fromEntries(codexEvents.events.map(e => [e.id, e.kind]));
for (const s of codexEvents.schemas.map(x => JSON.parse(x))) {
  const id = s.url.split("#")[1];
  if (["class", "open-day"].includes(kindOf[id])) {
    check(`schema ${id}: organiser is Shoonya, not ABC`, s.organizer?.name === "Shoonya Dance Centre", JSON.stringify(s.organizer));
  }
}

// 3. No calendar file sends people to the retired domain.
for (const f of icsFiles) {
  const t = readFileSync(join(ROOT, "abc-calendar", f), "utf8");
  check(`${f}: URL on abcdans.com`, !/^URL:.*abcbollywoodbelgium/m.test(t) && /^URL:https:\/\/abcdans\.com\//m.test(t));
}

// 4. Fragment targets exist. The link check above strips #fragments, so a
//    removed id (e.g. book/#services, about/#company) would pass silently.
const idCache = new Map();
function idsOf(file) {
  if (!idCache.has(file)) idCache.set(file, new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map(m => m[1])));
  return idCache.get(file);
}
for (const r of ["", ...routes]) {
  const file = join(ROOT, r, "index.html");
  const html = readFileSync(file, "utf8");
  const dir = dirname(file);
  const links = [...html.matchAll(/(?:href="|url=)([^"#>]*)#([^"\s>]+)"/g)];
  for (const [, path, frag] of links) {
    if (/^https?:/.test(path) || path.endsWith(".ics")) continue;
    const target = path ? (existsSync(join(resolve(dir, path), "index.html")) ? join(resolve(dir, path), "index.html") : resolve(dir, path)) : file;
    if (!existsSync(target) || !target.endsWith(".html")) continue;
    check(`/${r}: #${frag} exists in ${path || "same page"}`, idsOf(target).has(frag));
  }
}

// 5. Experiments never reach Pages: exports/ and checkpoints/ stay gitignored.
const gitignore = readFileSync(join(ROOT, ".gitignore"), "utf8");
for (const dir of ["exports/", "checkpoints/"]) check(`.gitignore keeps ${dir} out of the deploy`, gitignore.split("\n").includes(dir));

console.log(`\nPASS ${pass} · FAIL ${fail}`);
if (fail) { console.log(failures.map(f => "  ✗ " + f).join("\n")); process.exit(1); }
