import { page, SITE } from "../shell.mjs";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { eventSets, longRange } from "../events.mjs";

const read = rel => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");
const raw = JSON.parse(read("../data/events.json"));
// status is derived from end date vs build date, so this page is DATE-DEPENDENT:
// the "next on stage" strip below changes with the day the build runs.
const { upcoming } = eventSets(raw.events);

/* Next-on-stage strip. Only a PUBLIC ABC PERFORMANCE (kind "performance") may
   carry the label "Next on stage". With none upcoming the strip says
   "Coming up" and points at GIDF, which ABC organises, taken from events.json
   (it drops out once the festival has ended). The owner retired the line
   "No public ABC performance is announced yet." as useless; do not bring it back. */
const nextShow = upcoming.find(e => e.kind === "performance");
const gidf = upcoming.find(e => e.id === "gent-india-dans-festival-2027");
const shortTitle = e => e.title.split(/\s+[·—]\s+/)[0].replace(/\s*\d{4}\s*$/, "").trim();
let stripLabel, stripLine;
if (nextShow) {
  const href = nextShow.id.startsWith("sangam-") ? "sangam/" : `whats-on/#${nextShow.id}`;
  stripLabel = "Next on stage";
  stripLine = `<a href="${href}"><strong>${shortTitle(nextShow)}</strong>, ${longRange(nextShow)}</a>.`;
} else if (gidf) {
  stripLabel = "Coming up";
  stripLine = `<a href="https://gidf.abcdans.com/" target="_blank" rel="noopener">${shortTitle(gidf)}, ${longRange(gidf)}, organised by ABC ↗</a>`;
}
// Nothing ahead: no strip at all, rather than a line that says nothing.
const nextStrip = !stripLabel ? "" : `<section class="next-strip t-night" id="events" aria-labelledby="next"><p class="label" id="next">${stripLabel}</p><p class="next-line">${stripLine}</p><a class="next-news" href="https://www.shoonyadance.com/abc-news" target="_blank" rel="noopener">Get ABC news ↗</a></section>`;

const def = {
  bare: true,
  depth: 0,
  nav: null,
  title: "ABC a bollywood company — Indian dance in Belgium",
  desc: "ABC is a Ghent-based Indian dance company creating performances and productions for stages, festivals and events across Belgium and Europe.",
  canonical: `${SITE}/`,
  themeColor: "#10121A",
  ogImage: `${SITE}/assets/img/social/abc-home-h1.jpg`,
  bodyClass: "page-home",
  cinematic: true,
  noFooterTag: true,
  preHeader: "\n", // keeps the blank line the retired intro curtain left, so output stays identical
  headExtra: `<style>\n${read("./home.css")}</style>`,
};

// Swapnil opens as founder; the company follows in documented joining order.
// Keep this order identical to the About page.
const dancers = [
  ["swapnil-dagliya", "Swapnil Dagliya"], ["narcisse-merlier", "Narcisse Merlier"],
  ["svetlana-bubnova", "Svetlana Bubnova"], ["sara-van-holm", "Sara Van Holm"],
  ["chiara-bisinelli", "Chiara Bisinelli"], ["kaushika-kumar", "Kaushika Kumar"],
  ["laurien-de-ridder", "Laurien De Ridder"], ["haike-bourgeois", "Haike Bourgeois"],
  ["shreya-vaidya", "Shreya Vaidya"], ["khushboo-agarwal", "Khushboo Agarwal"],
  ["roshni-tela", "Roshni Tela"], ["siddhy-ganesh-shetty", "Siddhy Ganesh Shetty"],
  ["srimahavalli-thiyagarajan", "Srimahavalli Thiyagarajan"],
];
const dancerStrip = `<ul class="dancer-strip" aria-label="The dancers">${dancers.map(([file, name]) => `<li><a href="about/#ensemble"><img src="assets/img/dancers/thumbs/${file}.jpg" alt="" width="180" height="225" loading="lazy" decoding="async"><span>${name}</span></a></li>`).join("")}</ul>`;

// Opening film toggle, inlined after </main> as in the approved redesign.
def.afterMain = `<script>
  const openingFilm = document.querySelector(".abc-opening-film");
  const toggle = document.querySelector(".opening-toggle");
  const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
  toggle.hidden = false;
  function playFilm() { openingFilm.play().catch(() => {}); }
  toggle.addEventListener("click", () => openingFilm.paused ? playFilm() : openingFilm.pause());
  openingFilm.addEventListener("play", () => { toggle.setAttribute("aria-label", "Pause opening film"); toggle.dataset.state = "playing"; });
  openingFilm.addEventListener("pause", () => { toggle.setAttribute("aria-label", "Play opening film"); toggle.dataset.state = "paused"; });
  if (!motionPreference.matches) playFilm();
  motionPreference.addEventListener("change", () => {
    if (motionPreference.matches) openingFilm.pause();
  });
</script>`;

// Performance-led redesign (Dec 2026): film opening, next-on-stage strip,
// recent stages, what ABC offers, the company, one closing call to action.
const body = `<section class="abc-opening t-night" id="top">
  <div class="abc-opening-copy">
    <p class="label">ABC a bollywood company · Ghent, Belgium</p>
    <h1>Indian dance<br><em>from Ghent.</em></h1>
    <p>We create performances and full-length productions for theatres, festivals and celebrations across Belgium and Europe.</p>
    <p class="abc-signature">Indian dance with roots, context and joy.</p>
    <div class="button-row"><a class="button button-yellow" href="contact/#book">Book a performance</a><a class="button button-outline" href="whats-on/">What’s on</a></div>
  </div>
  <video class="abc-opening-film" aria-hidden="true" disablepictureinpicture muted loop playsinline preload="metadata" poster="assets/img/abc-hero-poster.jpg?v=20261209f">
    <source src="assets/media/abc-hero-phone.mp4?v=20261209f" media="(max-width: 720px)" type="video/mp4">
    <source src="assets/media/abc-hero-desktop.mp4?v=20261209f" type="video/mp4">
  </video>
  <button type="button" class="opening-toggle" aria-label="Play opening film" data-state="paused" hidden><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="icon-pause" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/><path class="icon-play" d="M8 5l11 7-11 7z"/></svg></button>
</section>
${nextStrip}
<section class="company-section t-bone" aria-labelledby="recent"><h2 id="recent">Recently <em>on stage.</em></h2>
<div class="company-pair">
<article><figure class="photo-credit"><a href="sangam/"><img src="assets/img/sangam/premiere-269.jpg" alt="The Sangam ensemble in white reaching low across the stage" width="1200" height="800" loading="lazy"></a><figcaption>Photo: Stijn Dejonckheere</figcaption></figure><p class="label">7–8 November 2026 · Ghent</p><h3>Sangam</h3><p>Two sold-out performances brought a village, a child and a river to the stage in ABC’s 70-minute production.</p><a href="sangam/#trailer">Watch the Sangam trailer →</a></article>
<article><figure class="photo-credit"><img src="assets/img/events/benenwerk-2026-andy-mcsweeney.jpg" alt="Dancers and audience members join hands in a circle in a brick courtyard at Benenwerk in Bruges" width="1600" height="1066" loading="lazy"><figcaption>Photo: Andy McSweeney</figcaption></figure><p class="label">8 August 2026 · Bruges</p><h3>Benenwerk</h3><p>ABC took its ensemble outdoors for Benenwerk in Bruges.</p><a href="whats-on/#past-events">Explore past appearances →</a></article>
</div></section>
<section class="company-section t-night" aria-labelledby="work"><h2 id="work">On <em>your stage.</em></h2>
<div class="proof-stats" aria-label="ABC in numbers"><span><b>40+</b>Stages and events</span><span><b>5</b>Dance languages</span><span><b>2017</b>On stage since</span></div>
<div class="vgrid vgrid-single home-lead"><article class="vcard"><a class="vcard-link" href="https://www.youtube.com/watch?v=aYaGl17ZXrQ" target="_blank" rel="noopener" data-yt="aYaGl17ZXrQ" data-yt-title="Ghar More Pardesiya"><span class="vcard-thumb"><img src="assets/img/booking/yt-aYaGl17ZXrQ.jpg" alt="" width="960" height="540" loading="lazy" decoding="async"><span class="vcard-play" aria-hidden="true"></span></span><span class="vcard-meta"><strong>Ghar More Pardesiya</strong><small>2:21</small></span></a></article></div>
<script src="assets/js/video-cards.js" defer></script>
<div class="company-pair">
<article><video controls playsinline preload="none" poster="assets/media/booking/highlights-poster.jpg" aria-label="ABC performance highlights"><source src="assets/media/booking/highlights.mp4?v=20261209" type="video/mp4"></video><h3>Performances for events</h3><p>See how Bollywood, Garba and Ghoomar work in a live set. We shape the programme around your audience and occasion.</p><a class="button button-outline" href="book/">Explore performance formats</a></article>
<article><img src="assets/img/sangam/premiere-259-portrait.jpg" alt="Sangam dancers in white raise their arms in a ring of shapes" width="1000" height="1167" loading="lazy"><h3>Full-length productions</h3><p>In Sangam, a village waits for water. The Four Loves follows devotion, family, romance and connection through dance.</p><a class="button button-outline" href="productions/">Explore both productions</a></article>
</div></section>
<section class="company-section t-yellow" id="company" aria-labelledby="ensemble"><div class="company-pair company-ensemble"><figure class="photo-credit"><div class="ensemble-photo"><img src="assets/img/abc/abc-lavani-group-gidf2026-stijn.jpg" alt="ABC dancers in red, yellow and blue mirrored costumes performing together on a blue-lit stage" width="1800" height="1200" loading="lazy"></div><figcaption>Photo: Stijn Dejonckheere</figcaption></figure><div><p class="label">Ghent · Founded in 2017</p><h2 id="ensemble">Meet the <em>company.</em></h2><p>Thirteen dancers rehearse together each week in Ghent. Under artistic director Swapnil Dagliya, the ensemble brings Bollywood, Indian folk and semi-classical dance to stages across Belgium and Europe.</p><a class="button button-dark" href="about/#ensemble">Meet the dancers</a></div></div>
${dancerStrip}</section>
<section class="abc-close t-blue"><h2>Bring ABC to your stage.</h2><a class="button button-yellow" href="contact/#book">Book a performance</a></section>`;

export default { def, body: () => page(def, body) };
