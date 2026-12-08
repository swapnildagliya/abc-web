import { page, SITE, routeBar, marquee } from "../shell.mjs";

const FAQ_SCHEMA = JSON.stringify({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "Do I need dance experience?", acceptedAnswer: { "@type": "Answer", text: "Wednesday Bollyfolk, Yoga and Dance Flow are open level. Tuesday Bollyfolk, Bhangra and Indian Semi-Classical are Level 2; Bollywood is offered at Levels 2 and 3. Bhangra and Indian Semi-Classical also have linked four-week starter series." } },
    { "@type": "Question", name: "What does spring 2027 cost?", acceptedAnswer: { "@type": "Answer", text: "Prices vary by class, lesson length and number of sessions. Check Shoonya’s current prices and reduced rates before registering." } },
    { "@type": "Question", name: "How long is the semester?", acceptedAnswer: { "@type": "Answer", text: "The spring semester runs from 15 February to 12 June 2027. The free trial week is 15–20 February." } },
    { "@type": "Question", name: "Is there an age limit?", acceptedAnswer: { "@type": "Answer", text: "Most weekly classes are open from age 12. Check the listing for the age and level of the class you want to join." } },
  ],
});

const def = {
  bare: true,
  depth: 1,
  nav: "learn/",
  title: "Indian dance classes in Ghent — ABC",
  desc: "Spring 2027 classes in Ghent with Swapnil Dagliya: Bollyfolk, Bollywood, Bhangra, Indian Semi-Classical, Dance Flow and Yoga at Shoonya Dance Centre.",
  canonical: `${SITE}/learn/`,
  themeColor: "#FBC70F",
  ogImage: `${SITE}/assets/img/events/opendeurdag-2026.jpg`,
  bodyClass: "page-learn",
  cinematic: true,
  headerLight: true,
  schemas: [FAQ_SCHEMA],
};

// Redesign: weekly classes belong to Shoonya Dance Centre and workshops to
// Swapnil, so /learn/ is a signpost, not a timetable.
const body = `<section class="abc-close t-bone" id="top"><div><h1>Dance classes in Ghent</h1><p>Weekly classes and registration are at Shoonya Dance Centre.</p><div class="button-row"><a class="button button-dark" href="https://schedule.shoonyadance.com/register/">Register at Shoonya</a><a href="../learn-to-dance-bollywood/">Free Bollywood video course</a></div></div></section>`;

export const outputs = () => [{ path: "learn/index.html", html: page(def, body) }];
export default { def, body: () => page(def, body) };

