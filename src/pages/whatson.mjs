import { page, SITE } from "../shell.mjs";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { eventSets, currentEventSchemas, dateParts, longRange } from "../events.mjs";

const raw = JSON.parse(readFileSync(fileURLToPath(new URL("../data/events.json", import.meta.url)), "utf8"));
// status is DERIVED from end-date vs build date — never read from the file, or
// an event goes stale the morning after it happens. Same for the Event schemas:
// a finished event must not keep advertising itself to search engines.
const { upcoming, past } = eventSets(raw.events);
const schemas = currentEventSchemas(raw.schemas);

const def = {
  bare: true,
  depth: 1,
  nav: "whats-on/",
  title: "Indian dance events in Belgium and Europe — ABC",
  desc: "What is next for ABC a bollywood company, and the archive of past ABC performances, productions and Indian dance events in Belgium and Europe.",
  canonical: `${SITE}/whats-on/`,
  themeColor: "#10121A",
  ogImage: `${SITE}/assets/img/social/abc-whats-on-w2.jpg`,
  bodyClass: "page-agenda",
  cinematic: true,
  schemas,
};

function eventDetail(e) {
  const d = dateParts(e);
  return `<details class="event-detail" data-status="${e.status}" data-start="${e.start}" data-end="${e.end}" data-eyear="${e.year}" id="${e.id}">
  <summary>
    <span class="e-date"><b>${d.big}</b><small>${d.small}</small></span>
    <span class="e-title">${e.title}</span>
    <span class="e-city">${e.city}</span>
    <span class="e-toggle" aria-hidden="true">+</span>
  </summary>
  <div class="event-detail-body"><div class="prose complete-prose">${e.body.replace(/^<div class="complete-prose">/, "").replace(/<\/div>$/, "")}</div></div>
</details>`;
}

// past events grouped by year, newest first
const years = [...new Set(past.map(e => e.year))].sort((a, b) => b - a);
const pastGroups = years.map(y => {
  const list = past.filter(e => e.year === y);
  return `<div class="past-year"><h3>${y}</h3><span>${list.length} date${list.length > 1 ? "s" : ""}</span></div>\n${list.map(eventDetail).join("\n")}`;
}).join("\n");

// Redesign: What's on is the archive plus one line on what comes next. The
// upcoming agenda, hero, jump bar and closing band were retired. The line is
// date-dependent: it names the next public ABC performance once events.json
// has one, otherwise it says one will be announced. Upcoming events of other
// kinds (GIDF, Shoonya series) are not listed here; GIDF has its own site.
const upcomingPerformances = upcoming.filter(e => e.kind === "performance");
const nextPerformance = upcomingPerformances[0];
// The owner retired "will be announced" lines as useless: say what is coming
// (GIDF, organised by ABC, on its own site), or say nothing.
const gidfAhead = upcoming.find(e => e.id === "gent-india-dans-festival-2027");
const agendaLine = nextPerformance
  ? `Next on stage: <a href="#${nextPerformance.id}">${nextPerformance.title}</a>, ${longRange(nextPerformance)}.`
  : gidfAhead
    ? `Coming up: <a href="https://gidf.abcdans.com/" target="_blank" rel="noopener">Gent India Dans Festival, ${longRange(gidfAhead)}, organised by ABC ↗</a>`
    : "";

// Any upcoming public performance is listed in full, so the home strip and the
// line above can link to its entry. With none ahead this block is empty.
const upcomingBlock = upcomingPerformances.length ? `
    <section class="scene-pad t-night" id="upcoming" data-scene data-cue="upcoming">
      <p class="label fx" style="color:var(--yellow)">Next on stage</p>
      <div class="event-board" data-event-library>
        ${upcomingPerformances.map(eventDetail).join("\n        ")}
      </div>
    </section>
` : "";

const body = `<section class="abc-close t-night" id="top"><div><h1>What’s on</h1><p id="agenda">${agendaLine}</p><a href="#past-events">Browse past dates ↓</a></div></section>${upcomingBlock}<section class="scene-pad t-night" id="all-events" data-scene data-cue="the archive">
      <p class="label fx" style="color:var(--yellow)">Past dates</p>
      <div class="intro">
        <h2 class="fx">The road<br><em class="solo">behind us.</em></h2>
        <div class="intro-copy fx"><p>Every past date listed on this page: ABC performances alongside Shoonya Dance Centre classes, Swapnil’s workshops and GIDF editions, across Belgium and Europe. Only current and future dates appear above—everything else lives here.</p></div>
      </div>
      <figure class="fx" style="margin:0 0 1.4rem">
        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr)); gap:clamp(.65rem,1.3vw,1.1rem)">
          <div class="frame" style="aspect-ratio:3/2"><img src="../assets/img/sangam/premiere-089.jpg" alt="Dancers in bright costumes circle on a blue-lit stage, Swapnil in teal among them" loading="lazy" decoding="async" width="1200" height="800"></div>
          <div class="frame" style="aspect-ratio:3/2"><img src="../assets/img/sangam/premiere-259.jpg" alt="Dancers in white and a sequinned jacket raise their arms in a ring of shapes" loading="lazy" decoding="async" width="1200" height="800"></div>
          <div class="frame" style="aspect-ratio:3/2"><img src="../assets/img/sangam/premiere-269.jpg" alt="The white-costume ensemble reaches low across the stage in a wave" loading="lazy" decoding="async" width="1200" height="800"></div>
        </div>
        <figcaption style="margin-top:.65rem; opacity:.75">Sangam · November 2026 · Photos: Stijn Dejonckheere</figcaption>
      </figure>
      <details class="past-shell fx" id="past-events">
        <summary>
          <span><small>Past events</small><strong>The complete archive</strong></span>
          <em>${past.length} dates · ${(y => `${Math.min(...y)}–${Math.max(...y)}`)(years.map(Number).filter(Boolean))}</em>
        </summary>
        <div class="past-body">
          ${pastGroups}
        </div>
      </details>
    </section>`;

export const outputs = () => [{ path: "whats-on/index.html", html: page(def, body) }];
export default { def, body: () => page(def, body) };
