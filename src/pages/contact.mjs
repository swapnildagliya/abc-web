import { page, SITE, routeBar } from "../shell.mjs";
import { enquiryForm, BOOKING_FIELDS, FALLBACK_URL } from "../forms.mjs";

const FAQ_SCHEMA = JSON.stringify({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "Are tickets and event registrations refundable?", acceptedAnswer: { "@type": "Answer", text: "Tickets for showcases, workshops and events are non-transferable and non-refundable. Missed sessions are not refunded." } },
    { "@type": "Question", name: "Can a class registration be transferred?", acceptedAnswer: { "@type": "Answer", text: "Membership, workshop and miniseries fees are non-refundable and non-transferable. After an absence of at least five weeks with a valid medical certificate, an eligible registration may be frozen and transferred to another season, to be used within one year of the original start date." } },
    { "@type": "Question", name: "What happens if a session is cancelled?", acceptedAnswer: { "@type": "Answer", text: "If Shoonya Dance Centre cancels a class, workshop or miniseries session, a replacement or rescheduled session will be provided." } },
    { "@type": "Question", name: "What should I include in an enquiry?", acceptedAnswer: { "@type": "Answer", text: "For bookings include the date, city, venue, event type and audience. For classes include your experience and goals. ABC normally replies within three working days." } },
  ],
});

const def = {
  depth: 1,
  nav: "contact/",
  title: "Contact and book ABC a bollywood company",
  desc: "Book ABC for an Indian dance performance in Belgium or Europe, with clear routes to Shoonya classes, Swapnil workshops and GIDF.",
  canonical: `${SITE}/contact/`,
  themeColor: "#164BD8",
  ogImage: `${SITE}/assets/img/social/abc-company-gidf2026.jpg`,
  bodyClass: "page-contact",
  cinematic: true,
  schemas: [FAQ_SCHEMA],
};

const FORM = FALLBACK_URL; // still correct for weekly classes and festival enquiries — Shoonya owns those

const body = `
    <section class="inner-hero t-blue spot" id="top" aria-labelledby="page-title" data-scene data-stage data-cue="hello">
      <p class="ghost" aria-hidden="true">HELLO</p>
      <p class="inner-index" aria-hidden="true">→</p>
      <div class="inner-hero-copy">
        <p class="inner-kicker fx">Performance · Class · Festival</p>
        <h1 id="page-title"><span class="mask-line"><span>Tell us what</span></span><span class="mask-line"><span><em class="solo">you’re planning.</em></span></span></h1>
        <p class="inner-hero-lead fx">Invite ABC to perform at a theatre, festival, company event or celebration. For classes, workshops and GIDF, the routes below take you to the right organiser.</p>
        <div class="button-row fx">
          <a class="button button-yellow" href="#book">Invite us to perform <span>↓</span></a>
          <a class="button button-glass" href="#start">Other enquiries <span>↓</span></a>
        </div>
      </div>
      <div class="inner-hero-visual contain" style="align-self:end">
        <figure class="frame fx-right contact-photo"><img src="../assets/img/abc/abc-lavani-stage-gidf2026-stijn.jpg" alt="ABC dancers in mirrored red, yellow and blue costumes spinning on a blue-lit stage" width="1600" height="1067" decoding="async"><figcaption><span>ABC company · GIDF 2026 · PC Stijn Dejonckheere</span></figcaption></figure>
        <p class="inner-hero-note script-note" style="color:var(--bone)">ideas welcome. details helpful.</p>
        <div class="stamp" aria-hidden="true"><strong>Rough ideas</strong><span>welcome</span></div>
      </div>
    </section>
    ${routeBar("../", "contact/")}


    <section class="scene-pad t-bone form-scene" id="book" data-scene data-cue="invite us">
      <p class="label fx">01 · Booking</p>
      <div class="intro">
        <h2 class="fx">Invite us<br><em class="solo">to perform.</em></h2>
        <div class="intro-copy fx">
          <p>Forty-plus stages since 2017 — theatres, city squares, festivals, company evenings and weddings, from a solo to the full company.</p>
          <p>Nothing here is binding. Share your preferred date, number of sets, duration, preferred dancer count and approximate total budget so we can suggest a suitable performance.</p>
        </div>
      </div>
      ${enquiryForm({
        id: "book-abc",
        subject: "ABC website — performance booking enquiry",
        submit: "Send the booking enquiry",
        fields: BOOKING_FIELDS,
      })}
      <script>
        (() => {
          const formats = new Map([['solo','Solo'],['duo','Duo'],['small','Group of 3–5'],['large','Group of 6+'],['recommend','Recommend within my budget']]);
          const choice = formats.get(new URLSearchParams(location.search).get('format'));
          const dancers = document.querySelector('#book select[name="Preferred number of dancers"]');
          if (choice && dancers && !dancers.value) dancers.value = choice;
        })();
      </script>
      <p class="fx prose" style="margin-top:1.4rem">Just want to hear about new shows? <a href="https://www.shoonyadance.com/abc-news" target="_blank" rel="noopener">Get ABC news</a> — a few emails a year.</p>
    </section>

    <section class="scene-pad t-paper" id="start" data-scene data-cue="choose a door">
      <p class="label fx">Choose the shortest route</p>
      <div class="intro">
        <h2 class="fx">What kind<br><em class="solo">of question?</em></h2>
        <div class="intro-copy fx">
          <p>One of these is a form on this page. For workshops, choreography or private coaching, contact Swapnil directly. Weekly classes run at Shoonya Dance Centre, and the Gent India Dans Festival takes enquiries through the same Shoonya contact form — those routes hand you over.</p>
          <p>We normally reply within three working days.</p>
        </div>
      </div>
      <div class="contact-options">
        <article class="contact-option fx"><small>01 · Booking</small><h3>A performance by the company</h3><p>A theatre, a festival, a company party or a wedding. Bring the date, city, venue, rough audience size and the feeling you want to create.</p><a class="button button-dark" href="#book">Invite us to perform <span>↓</span></a></article>
        <article class="contact-option fx"><small>02 · Learn with Swapnil</small><h3>Workshops &amp; coaching</h3><p>Book event workshops, choreography commissions and one-to-one coaching directly with Swapnil, online or in Ghent.</p><a class="button button-dark" href="https://swapnil.dance/workshops/" target="_blank" rel="noopener">Visit swapnil.dance <span>↗</span></a></article>
        <article class="contact-option fx"><small>03 · Classes &amp; festival</small><h3>Weekly classes or a GIDF idea</h3><p>Weekly classes, artist proposals, partnerships and volunteering for the Gent India Dans Festival all go through the Shoonya contact form.</p><a class="button button-dark" href="${FORM}" target="_blank" rel="noopener">Go to the Shoonya form <span>↗</span></a></article>
      </div>
    </section>

    <!-- The news tick box was removed 2026-09-28: sign-ups now go straight onto the
         ABC newsletter list (Shoonya's Squarespace) via the page linked below. -->
    <!-- COACHING FORM REMOVED 2026-09-19. ABC = performances only; private coaching,
         workshops and choreography commissions are hired from Swapnil personally at
         https://swapnil.dance/workshops/ — see option 02 above. -->





    <section class="scene-pad t-bone" data-scene data-cue="home base">
      <p class="label fx">Home base</p>
      <div class="intro">
        <h2 class="fx">Find us<br><em class="solo">in Ghent.</em></h2>
        <div class="intro-copy fx">
          <p><strong>Shoonya Dance Centre</strong><br>Stapelplein 41<br>9000 Ghent, Belgium</p>
          <p>Classes, rehearsals and much of the festival programme begin here. Event bookings can travel across Belgium and internationally.</p>
          <div class="button-row">
            <a class="button button-dark" href="#book">Invite us to perform <span>↑</span></a>
            <a class="button button-outline" href="../whats-on/">See upcoming dates <span>→</span></a>
          </div>
        </div>
      </div>
    </section>

    <section class="scene-pad t-paper" id="refunds" data-scene data-cue="small print">
      <p class="label fx">Refund policy · Shoonya Dance Centre</p>
      <h2 class="fx" style="margin-bottom:1.6rem">The practical<br><em class="solo">small print.</em></h2>
      <div class="folds fx">
        <details><summary>Tickets and event registrations</summary><div class="fold-body prose"><p>Tickets for showcases, workshops and events are non-transferable and non-refundable. If you do not come, the ticket is not refunded.</p></div></details>
        <details><summary>Classes and miniseries</summary><div class="fold-body prose"><p>Membership, workshop and miniseries fees are non-refundable and non-transferable. They are fixed amounts and cannot be divided. Missed lessons or sessions are not refunded.</p><p>Medical exception: after an absence of at least five weeks with a valid medical certificate, you may request to freeze a membership or miniseries registration and transfer it to another season. A transfer must be used within one year of your original start date.</p></div></details>
        <details><summary>If a session is cancelled</summary><div class="fold-body prose"><p>If Shoonya Dance Centre cancels a class, workshop or miniseries session, you get a replacement or a rescheduled session.</p></div></details>
        <details><summary>Where you actually pay</summary><div class="fold-body prose"><p>ABC does not take payment on this site. Registrations and tickets are handled at Shoonya Dance Centre — through shoonyadance.com and its registration system — and this policy is the one that applies there.</p><p>Some dates are sold by the festival or venue hosting them, through their own box office. Those sales run under that organiser’s terms, not these, so check theirs before you buy.</p></div></details>
        <details><summary>Force majeure and administration</summary><div class="fold-body prose"><p>Two different situations, kept apart on purpose. <strong>If you cannot come</strong> — a no-show, a missed lesson, a change of plan — the fee is not refunded. <strong>If we cancel</strong> a class, workshop or session, you get a replacement or a rescheduled session.</p><p>In the event of force majeure — war, uprising, fire and the like — refunds are not possible.</p><p>Where a refund is granted as an exception, an administration fee of €25 is deducted from the amount refunded.</p></div></details>
      </div>
    </section>
`;

// Where a native (no-JS) form POST lands. Web3Forms redirects here itself, so
// people without JavaScript still get a branded confirmation rather than the
// Web3Forms default page. noindex: it is a form endpoint, not a destination.
const thanksDef = {
  ...def,
  depth: 2,
  title: "Message sent — ABC a bollywood company",
  desc: "Your enquiry has reached ABC a bollywood company.",
  canonical: `${SITE}/contact/thank-you/`,
  noindex: true,
  cinematic: false,
  rail: false,
  schemas: [],
};

const thanksBody = `
    <section class="scene-pad t-blue thanks-scene" data-scene data-cue="thank you">
      <p class="label fx" style="color:var(--yellow)">Message sent</p>
      <div class="intro">
        <h2 class="fx">Thank you.<br><em class="solo">We have it.</em></h2>
        <div class="intro-copy fx">
          <p>Your enquiry is with us. We normally reply within three working days — if the date is tight, say so in a follow-up and we will move it up the pile.</p>
          <p>Nothing is booked yet. The reply comes back with questions, options and what the event would actually involve.</p>
        </div>
      </div>
      <div class="button-row fx">
        <a class="button button-yellow" href="../../whats-on/">See upcoming dates <span>→</span></a>
        <a class="button button-outline" href="../../">Back to the homepage <span>→</span></a>
      </div>
    </section>`;

export const outputs = () => [
  { path: "contact/index.html", html: page(def, body) },
  { path: "contact/thank-you/index.html", html: page(thanksDef, thanksBody) },
];
export default { def, body: () => page(def, body) };
