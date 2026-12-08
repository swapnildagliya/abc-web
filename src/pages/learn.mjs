import { page, SITE, routeBar, marquee } from "../shell.mjs";

const def = {
  bare: true,
  depth: 1,
  nav: "learn/",
  title: "Indian dance classes in Ghent — ABC",
  desc: "Weekly Indian dance classes in Ghent are at Shoonya Dance Centre. Register there, or learn Bollywood at home with ABC’s free ten-part video course.",
  canonical: `${SITE}/learn/`,
  themeColor: "#FBC70F",
  ogImage: `${SITE}/assets/img/events/opendeurdag-2026.jpg`,
  bodyClass: "page-learn",
  cinematic: true,
  headerLight: true,
};

// Redesign: weekly classes belong to Shoonya Dance Centre and workshops to
// Swapnil, so /learn/ is a signpost, not a timetable.
const body = `<section class="abc-close t-bone" id="top"><div><h1>Dance classes in Ghent</h1><p>Weekly classes and registration are at Shoonya Dance Centre.</p><div class="button-row"><a class="button button-dark" href="https://schedule.shoonyadance.com/register/">Register at Shoonya</a><a href="../learn-to-dance-bollywood/">Free Bollywood video course</a></div></div></section>`;

export const outputs = () => [{ path: "learn/index.html", html: page(def, body) }];
export default { def, body: () => page(def, body) };

