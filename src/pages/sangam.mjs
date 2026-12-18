/* SANGAM — the production's own page on the ABC site.
   Every fact here traces to an approved source: the synopsis and practical
   details from the live performances.shoonyadance.com page, the characters and
   ensemble from the approved eight-slide character carousel, the artwork from
   FINAL-APPROVED/website (hero crops carry no text by design), and the dates,
   price and ticket link from src/data/events.json.
   English only — the Dutch synopsis has never been signed off. */
import { page, SITE, routeBar } from "../shell.mjs";

const TICKETS = "https://tickets.shoonyadance.com/register/ticket";

const EVENT_SCHEMA = JSON.stringify([
  {
    "@context": "https://schema.org", "@type": "TheaterEvent",
    name: "SANGAM — an Indian dance production",
    description: "A village without water, and a child who belongs to no one. An ABC a bollywood company production at Shoonya Dance Centre, Ghent.",
    image: `${SITE}/assets/img/sangam/premiere-037.jpg`,
    startDate: "2026-11-07T19:30:00+01:00",
    endDate: "2026-11-07T21:00:00+01:00",
    duration: "PT1H30M",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    performer: { "@type": "PerformingGroup", name: "ABC a bollywood company" },
    organizer: { "@type": "Organization", name: "ABC a bollywood company", url: `${SITE}/` },
    location: {
      "@type": "Place", name: "Shoonya Dance Centre · Shoonya Theatre · Ghent",
      address: { "@type": "PostalAddress", streetAddress: "Stapelplein 41", postalCode: "9000", addressLocality: "Ghent", addressCountry: "BE" },
    },
    offers: { "@type": "Offer", price: "20", priceCurrency: "EUR", url: TICKETS, availability: "https://schema.org/SoldOut", validFrom: "2026-08-17" },
    typicalAgeRange: "8-",
  },
  {
    "@context": "https://schema.org", "@type": "TheaterEvent",
    name: "SANGAM — an Indian dance production",
    description: "A village without water, and a child who belongs to no one. An ABC a bollywood company production at Shoonya Dance Centre, Ghent.",
    image: `${SITE}/assets/img/sangam/premiere-037.jpg`,
    startDate: "2026-11-08T15:00:00+01:00",
    endDate: "2026-11-08T16:30:00+01:00",
    duration: "PT1H30M",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    performer: { "@type": "PerformingGroup", name: "ABC a bollywood company" },
    organizer: { "@type": "Organization", name: "ABC a bollywood company", url: `${SITE}/` },
    location: {
      "@type": "Place", name: "Shoonya Dance Centre · Shoonya Theatre · Ghent",
      address: { "@type": "PostalAddress", streetAddress: "Stapelplein 41", postalCode: "9000", addressLocality: "Ghent", addressCountry: "BE" },
    },
    offers: { "@type": "Offer", price: "20", priceCurrency: "EUR", url: TICKETS, availability: "https://schema.org/SoldOut", validFrom: "2026-08-17" },
    typicalAgeRange: "8-",
  },
  {
    "@context": "https://schema.org", "@type": "TheaterEvent",
    name: "SANGAM — an Indian dance production (extra show)",
    description: "A village without water, and a child who belongs to no one. An ABC a bollywood company production at Shoonya Dance Centre, Ghent.",
    image: `${SITE}/assets/img/sangam/premiere-037.jpg`,
    startDate: "2027-03-13T19:30:00+01:00",
    endDate: "2027-03-13T21:00:00+01:00",
    duration: "PT1H30M",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    performer: { "@type": "PerformingGroup", name: "ABC a bollywood company" },
    organizer: { "@type": "Organization", name: "ABC a bollywood company", url: `${SITE}/` },
    location: {
      "@type": "Place", name: "Shoonya Dance Centre · Shoonya Theatre · Ghent",
      address: { "@type": "PostalAddress", streetAddress: "Stapelplein 41", postalCode: "9000", addressLocality: "Ghent", addressCountry: "BE" },
    },
    offers: { "@type": "Offer", price: "20", priceCurrency: "EUR", url: "https://performances.shoonyadance.com/sangam/", availability: "https://schema.org/InStock", validFrom: "2026-12-11T10:00:00+01:00" },
    typicalAgeRange: "8-",
  },
  {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "What’s on", item: `${SITE}/whats-on/` },
      { "@type": "ListItem", position: 3, name: "SANGAM" },
    ],
  },
]);

/* The five characters, exactly as approved on the character carousel. */
const CHARACTERS = [
  ["Rani Kanō", "The Queen", "One hidden child unsettles the world she controls.", "Svetlana Bubnova"],
  ["Manu", "The Hidden Boy", "Raised by sun, moon and forest, he watches a world he longs to enter.", "Swapnil Dagliya"],
  ["Prabha &amp; Chaaya", "The Sun &amp; The Moon", "Two guardians who shelter without possessing, always orbiting the same heart.", "Shreya Vaidya &amp; Laurien De Ridder"],
  ["Vayu", "The Messenger", "The wind belongs to no village. It carries every unanswered plea.", "Narcisse Merlier"],
  ["Uma", "The River Goddess · The Mother", "Before the river had a name, it began in a mother’s heart.", "Srimahavalli Thiyagarajan"],
];

const ENSEMBLE = [
  "Swapnil Dagliya", "Narcisse Merlier", "Sara Van Holm", "Svetlana Bubnova",
  "Chiara Bisinelli", "Kaushika Kumar", "Laurien De Ridder", "Khushboo Agarwal",
  "Shreya Vaidya", "Roshni Tela", "Haike Bourgeois", "Srimahavalli Thiyagarajan",
];

const CREDITS = [
  ["Concept, direction &amp; choreography", "Swapnil Dagliya, in collaboration with the ABC dancers"],
  ["Production", "Wim Boussery &amp; Swapnil Dagliya"],
  ["Lighting", "Leander Leeman"],
  ["Costumes", "ABC a bollywood company"],
];

const def = {
  depth: 1,
  nav: null,
  title: "SANGAM — an Indian dance production, extra show 13 March 2027 | ABC",
  desc: "A village without water, and a child who belongs to no one. Seventy minutes of dance plus a 20-minute interval. Extra show Saturday 13 March 2027, 19:30, at Shoonya Theatre, Ghent. Tickets €20.",
  canonical: `${SITE}/sangam/`,
  themeColor: "#10121A",
  ogImage: `${SITE}/assets/img/sangam/og-037.jpg`,
  bodyClass: "page-sangam",
  schemas: [EVENT_SCHEMA],
};

const character = ([name, role, line, played], i) => `
        <li class="sangam-character fx">
          <small style="color:#665E59;opacity:1">0${i + 1}</small>
          <h3>${name}<em>${role}</em></h3>
          <p>${line}</p>
          <span>Played by ${played}</span>
        </li>`;

const fact = (term, value) => `<div><b>${term}</b><span>${value}</span></div>`;

const body = `
    <section class="sangam-hero" id="top" aria-labelledby="page-title" data-scene data-cue="the river">
      <div class="sangam-art" aria-hidden="true">
        <img src="../assets/img/sangam/hero-poster-157.jpg" width="1600" height="900" alt="" fetchpriority="high">
      </div>
      <div class="sangam-hero-copy">
        <p class="inner-kicker fx">ABC a bollywood company · at Shoonya Dance Centre</p>
        <h1 id="page-title"><span class="mask-line"><span>SANGAM</span></span><span class="mask-line"><span lang="hi" class="sangam-deva">संगम</span></span></h1>
        <p class="sangam-tagline fx">A village without water,<br><em class="solo">and a child who belongs to no one.</em></p>
        <p class="sangam-when fx">Extra show · Sat 13 Mar 2027 · 19:30<i>/</i>€20</p>
        <div class="button-row fx">
          <a class="button button-yellow" href="https://performances.shoonyadance.com/sangam/">Tickets <span>→</span></a>
          <a class="button button-outline" href="#story">Read the story <span>↓</span></a>
        </div>
      </div>
    </section>
    ${routeBar("../", "whats-on/")}

    <section class="scene-pad t-night sangam-open" id="open" data-scene data-cue="imagine">
      <div class="intro">
        <div class="intro-copy fx sangam-open-copy">
          <p>Imagine a village that has never seen water. Not a river, not rain. Never.</p>
          <p>And then a child arrives. A child who belongs to no one.</p>
          <p>The village has to choose: keep him, or give him away. A queen who has to make that call. A wind that carries every plea nobody answers. And somewhere out there, a mother who is a river.</p>
        </div>
      </div>
    </section>

    <section class="scene-pad t-night" id="trailer" aria-labelledby="trailer-title">
      <div class="intro">
        <h2 id="trailer-title">Official <em class="solo">trailer.</em></h2>
        <div class="intro-copy"><p>See Sangam on stage in Ghent.</p></div>
      </div>
      <div class="frame" style="aspect-ratio:16/9; width:100%; max-width:860px; background:#0b0b0b">
        <iframe src="https://www.youtube-nocookie.com/embed/FagAiXBgyds" title="Sangam official trailer" loading="lazy" style="border:0; width:100%; height:100%; display:block" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>
      </div>
      <p style="margin-top:1rem"><a class="button button-outline" href="https://www.youtube.com/watch?v=FagAiXBgyds" target="_blank" rel="noopener">Watch on YouTube <span>↗</span></a></p>
    </section>

    <section class="scene-pad t-paper" id="story" data-scene data-cue="the story">
      <div class="intro">
        <h2 class="fx">Where souls<br><em class="solo">meet.</em></h2>
        <div class="intro-copy fx">
          <p>SANGAM means a meeting point: the place where two souls meet and become one.</p>
          <p>Set in a village of women shaped by ritual, rhythm and inheritance, in a land that has never held water, SANGAM gives voice to a child who arrives belonging to no one, and to the community that must decide what to do with him.</p>
          <p>Danced in Indian folk, Bollywood and semi-classical forms, the work holds drought against abundance, the human against the divine, and what a village keeps against what it is willing to give away.</p>
          <p>It asks what a community owes to the one it does not recognise.</p>
        </div>
      </div>
    </section>

    <section class="scene-pad t-night" id="poem" data-scene data-cue="sangam">
      <h2 class="fx" style="margin-bottom:1.6rem">SANGAM</h2>
      <div class="sangam-poem">
          <div class="sangam-poem-col"><p class="fx"><span class="l">We were a village of women.</span><span class="l">We wore the drought like a second skin,</span><span class="l">learned to pray through dance,</span><span class="l">learned to make a song out of nothing.</span></p>
          <p class="fx"><span class="l">You came to us in the hour before light,</span><span class="l">a small bundle of heat.</span><span class="l">Before we could name you,</span><span class="l">we had to let you go.</span></p>
          <p class="fx"><span class="l">Your mother wept into a field</span><span class="l">that had never tasted rain.</span><span class="l"><em class="river">Her tears became a river,</em></span><span class="l">and the river carried you.</span></p>
          <p class="fx"><span class="l">Two lights took you in.</span><span class="l">One warmed you. One watched.</span><span class="l">Between them you learned</span><span class="l">that love can shelter</span><span class="l">without holding on.</span></p></div>
          <div class="sangam-poem-col"><p class="fx"><span class="l">You walked back barefoot,</span><span class="l">and we opened every door.</span><span class="l">One heart stayed closed,</span><span class="l">clenched like a fist,</span><span class="l">and the whole sky held its breath.</span></p>
          <p class="fx"><span class="l">So we danced together for the Queen.</span><span class="l">We stamped until the earth answered,</span><span class="l">we sang, we lit the old fires,</span><span class="l">we poured out every rhythm we had,</span><span class="l">until the fist uncurled.</span></p>
          <p class="sangam-poem-end fx"><strong class="sangam-poem-title">Sangam, where souls meet.</strong><span class="l">She gave you hers,</span><span class="l">and you became one.</span><span class="l">When she was gone,</span><span class="l">you carried her.</span><span class="l">Then the rain came at last,</span><span class="l">and the whole village danced.</span></p></div>
      </div>
    </section>

    <section class="scene-pad t-bone" id="characters" data-scene data-cue="the characters">
      <p class="label fx">Five who carry it</p>
      <h2 class="fx" style="margin-bottom:1.4rem">Meet the<br><em class="solo">characters.</em></h2>
      <ol class="sangam-characters">${CHARACTERS.map(character).join("")}
      </ol>
    </section>

    <section class="scene-pad t-paper" id="practical" data-scene data-cue="practical">
      <p class="label fx">Before you come</p>
      <h2 class="fx" style="margin-bottom:1.4rem">Everything<br><em class="solo">you need to know.</em></h2>
      <div class="sangam-facts fx">
        ${fact("Saturday 13 March 2027", "19:30 · extra show")}
        ${fact("Ticket sales", "On sale now")}
        ${fact("Shoonya Dance Centre · Shoonya Theatre · Ghent", "Stapelplein 41, 9000 Gent")}
        ${fact("Running time", "70 minutes plus a 20-minute interval")}
        ${fact("Tickets", "€20")}
        ${fact("Ages", "No children under 8")}
        ${fact("Getting there", "10-minute walk from Gent-Dampoort station · paid street parking nearby")}
        ${fact("The bar", "Opens 30 minutes before each performance — come early, have a drink, find your seat")}
      </div>
      <p class="fx" style="margin-top:1.2rem"><a class="button button-yellow" href="https://performances.shoonyadance.com/sangam/">Tickets for 13 March <span>→</span></a></p>
      <details style="margin-top:1.5rem">
        <summary style="cursor:pointer;padding:.8rem 0">Premiere archive · November 2026 · Both shows sold out</summary>
        <div class="sangam-facts">
        ${fact("Saturday 7 November 2026", "19:30 · premiere · sold out")}
        ${fact("Sunday 8 November 2026", "15:00 · matinee · sold out")}
        </div>
      </details>
    </section>

    <section class="scene-pad t-night sangam-photos" id="premiere" aria-label="Photos from the premiere">
      <div class="sangam-photo-grid fx">
        <figure class="frame"><img src="../assets/img/sangam/premiere-001.jpg" alt="A lone figure in a red-gold costume stands in a pool of light on a dark stage" loading="lazy" decoding="async" width="1200" height="800"></figure>
        <figure class="frame"><img src="../assets/img/sangam/premiere-037.jpg" alt="Dancers in orange and red join hands in a circle on the dark stage" loading="lazy" decoding="async" width="1200" height="800"></figure>
        <figure class="frame"><img src="../assets/img/sangam/premiere-040.jpg" alt="Dancers in orange throw brass pots high into the air" loading="lazy" decoding="async" width="1200" height="800"></figure>
        <figure class="frame"><img src="../assets/img/sangam/premiere-089.jpg" alt="Dancers in bright costumes circle on a blue-lit stage, Swapnil in teal among them" loading="lazy" decoding="async" width="1200" height="800"></figure>
        <figure class="frame"><img src="../assets/img/sangam/premiere-134.jpg" alt="A line of dancers in turquoise and red skirts, arms wide, under green light" loading="lazy" decoding="async" width="1200" height="800"></figure>
        <figure class="frame"><img src="../assets/img/sangam/premiere-157.jpg" alt="Swapnil spins with a long veil, the fabric streaking through the dark" loading="lazy" decoding="async" width="1200" height="800"></figure>
        <figure class="frame"><img src="../assets/img/sangam/premiere-259.jpg" alt="Dancers in white and a sequinned jacket raise their arms in a ring of shapes" loading="lazy" decoding="async" width="1200" height="800"></figure>
        <figure class="frame"><img src="../assets/img/sangam/premiere-269.jpg" alt="The white-costume ensemble reaches low across the stage in a wave" loading="lazy" decoding="async" width="1200" height="800"></figure>
      </div>
      <p class="sangam-credit fx">From the November 2026 premiere · Photos © Stijn Dejonckheere</p>
    </section>

    <section class="scene-pad t-bone" id="company" data-scene data-cue="the company">
      <figure class="frame fx" style="aspect-ratio: 3/2; max-width: 760px; margin-bottom:1.8rem">
        <img src="../assets/img/sangam/sangam-company.jpg" alt="The ABC ensemble in white costumes moving together under blue stage light" loading="lazy" decoding="async" width="960" height="640">
        <figcaption><span>ABC company · Sangam 2026 · Photo: Stijn Dejonckheere</span></figcaption>
      </figure>
      <div class="intro">
        <h2 class="fx">Danced by<br><em class="solo">the company.</em></h2>
        <div class="intro-copy fx">
          <p>SANGAM is danced by ABC a bollywood company, the Belgian Indian dance company founded and led by Swapnil Dagliya — along with Bollyfolk, Bollywood and Bhangra students at Shoonya Dance Centre.</p>
        </div>
      </div>
      <ul class="sangam-ensemble fx">${ENSEMBLE.map(n => `<li>${n}</li>`).join("")}</ul>
      <blockquote class="sangam-why fx">
        <p class="label">Why I made it</p>
        <p>“Every dancer on that stage came to Indian dance from somewhere else. Different countries, different mother tongues, different reasons for walking into a studio in Ghent. None of them grew up with this. All of them chose it.</p>
        <p>So a story about what a village does with someone who doesn’t fit, I had to make it with them. They are the village. They were also, once, the stranger.”</p>
        <cite>Swapnil Dagliya</cite>
      </blockquote>
      <dl class="sangam-credits fx">
        <div><dt>Presented by</dt><dd>An ABC a bollywood company production at Shoonya Dance Centre — ABC's home.</dd></div>
        ${CREDITS.map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join("\n        ")}
      </dl>
    </section>

    <section class="closing t-night" data-scene data-cue="book">
      <div>
        <p class="label fx" style="color:var(--yellow)">Saturday 13 March 2027 · Ghent</p>
        <h2 class="fx">Two worlds,<br><em class="solo">one evening.</em></h2>
        <p class="fx">Seventy minutes of Indian folk, Bollywood and semi-classical dance, plus a 20-minute interval, at Shoonya Theatre. Tickets €20. Bring someone who has never seen Indian dance.</p>
      </div>
      <p class="fx"><a class="button button-yellow" href="https://performances.shoonyadance.com/sangam/">Tickets <span>→</span></a></p>
    </section>
    <script>(function(){var v=document.querySelector(".sangam-art video");if(v&&window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){v.removeAttribute("autoplay");v.pause();v.preload="none";}})();</script>`;

export const outputs = () => [{ path: "sangam/index.html", html: page(def, body) }];
export default { def, body: () => page(def, body) };
