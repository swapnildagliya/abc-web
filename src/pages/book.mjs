import { page, SITE, routeBar } from "../shell.mjs";

/* The "Next on stage" list was removed from Book in the performance-led redesign;
   the next dates now live in the homepage strip and on What's on. */

const FAQ_SCHEMA = JSON.stringify({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "Can the performance be tailored?", acceptedAnswer: { "@type": "Answer", text: "Yes. We shape repertoire, duration, company size and participation around your venue, audience and event format." } },
    { "@type": "Question", name: "Where can ABC travel?", acceptedAnswer: { "@type": "Answer", text: "ABC is based in Ghent and works across Belgium and internationally. Share the city and date in your enquiry so we can discuss the practical setup." } },
    { "@type": "Question", name: "What should a booking enquiry include?", acceptedAnswer: { "@type": "Answer", text: "Please include the date, city, event type, rough audience size and what you want your audience to experience. We normally reply within three working days." } },
  ],
});

const def = {
  depth: 1,
  nav: "book/",
  title: "Bollywood & Indian Dance Performances in Belgium | ABC",
  desc: "Book ABC for Bollywood, Bhangra, Garba and Indian folk stage performances and original productions across Belgium and Europe.",
  canonical: `${SITE}/book/`,
  themeColor: "#10121A",
  ogImage: `${SITE}/assets/img/social/abc-home-h1.jpg`,
  bodyClass: "page-book",
  cinematic: true,
  schemas: [FAQ_SCHEMA],
};

const body = `
    <section class="inner-hero t-night spot" id="top" aria-labelledby="page-title" data-scene data-stage data-cue="enter">
      <p class="ghost" aria-hidden="true">LIVE</p>
      <p class="inner-index" aria-hidden="true">01 · Performances</p>
      <div class="inner-hero-copy">
        <p class="inner-kicker fx">Performances · Repertoire · Productions</p>
        <h1 id="page-title"><span class="mask-line"><span>Book the</span></span><span class="mask-line"><span><em class="solo">company.</em></span></span></h1>
        <p class="inner-hero-lead fx">Book ABC for Bollywood and Indian dance performances at corporate events, conferences, festivals and weddings. Based in Ghent, our company performs across Belgium and Europe, with programmes shaped around your audience and occasion.</p>
        <div class="button-row fx">
          <a class="button button-yellow" href="../contact/#book">Plan a booking <span>↗</span></a>
          <a class="button button-glass" href="#offers">See the formats <span>↓</span></a>
        </div>
      </div>
      <div class="inner-hero-visual">
        <figure class="frame sweep fx-scale" style="aspect-ratio: 4/3">
          <img src="../assets/img/abc/garba-ensemble-gala2023-backaert.jpg" alt="ABC company Garba ensemble mid-performance in mirrored costumes" width="2400" height="1613">
          <figcaption><span>ABC company · GIDF Gala 2023 · PC Michael Backaert</span></figcaption>
        </figure>
        <p class="inner-hero-note script-note">made for your stage ↗</p>
        <div class="stamp" aria-hidden="true"><strong>Live</strong><span>not flat</span></div>
      </div>
    </section>
    ${routeBar("../", "book/")}


    <section class="scene-pad t-night showcase" id="watch" data-scene data-cue="watch">
      <div class="intro">
        <div><p class="label fx" style="color:var(--yellow)">ABC on stage</p>
          <h2 class="fx">See it<br><em class="solo">move.</em></h2></div>
        <p class="intro-copy fx lead">A glimpse of ABC: Bollywood, Garba, Ghoomar and semi-classical dance, moving from one performance to the next.</p>
      </div>
      <figure class="reel">
        <video data-booking-video controls muted loop playsinline preload="metadata" poster="../assets/media/booking/highlights-poster.jpg" aria-label="ABC performance highlights" style="display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain;background:#000;border-radius:12px">
          <source src="../assets/media/booking/highlights.mp4?v=20261104" type="video/mp4">
          Your browser cannot play this video. Watch the full performances using the links below.
        </video>
        <figcaption style="margin-top:1rem">
          <button class="button button-outline" type="button" data-booking-play>Play highlights</button>
          <p data-booking-status role="status" aria-live="polite" style="margin-top:.75rem"></p>
          <p class="small">ABC on stage · Bollywood, Garba, semi-classical, Ghoomar, Ghagra, Raataan Lambiyan and Namak.</p>
        </figcaption>
      </figure>
      <script src="../assets/js/booking-reel.js?v=20261104" defer></script>
      <div style="margin-top:2rem" aria-labelledby="full-performances-title">
        <h3 id="full-performances-title">Watch full performances on YouTube</h3>
        <div class="button-row" style="margin-top:1rem">
          <a class="button button-outline" href="https://www.youtube.com/watch?v=QQepxRyLCiw" target="_blank" rel="noopener">Bollywood medley · 5:21 <span>↗</span></a>
          <a class="button button-outline" href="https://www.youtube.com/watch?v=Vhddd75LQCU" target="_blank" rel="noopener">Ghoomar · 4:24 <span>↗</span></a>
          <a class="button button-outline" href="https://www.youtube.com/watch?v=BBAAFFImV7E" target="_blank" rel="noopener">Raataan Lambiyan · 2:40 <span>↗</span></a>
          <a class="button button-outline" href="https://www.youtube.com/watch?v=kar8d5Spvwc" target="_blank" rel="noopener">Garba fusion · 3:00 <span>↗</span></a>
        </div>
      </div>
      <div class="button-row" style="margin-top:1.6rem">
        <a class="button button-yellow" href="../contact/#book">Bring ABC to your event <span>↗</span></a>
        <a class="button button-outline" href="https://www.youtube.com/watch?v=2efQqxnI8s0" target="_blank" rel="noopener">Watch The Four Loves trailer <span>↗</span></a>
      </div>
    </section>
<section class="scene-pad t-paper" id="offers" data-scene data-cue="the formats">
      <p class="label fx">The performance dossier</p>
      <div class="intro">
        <h2 class="fx">Shaped to<br><em class="solo">your event.</em></h2>
        <div class="intro-copy fx">
          <p>ABC is a Ghent-based Indian dance company led by Swapnil Dagliya. Since 2017, we have performed more than 40 shows across Belgium and Europe.</p>
          <p>Every booking is shaped around the event: its audience, scale, timing and reason for gathering. Costumes, music and repertoire are curated rather than dropped in as a standard package.</p>
          <p class="editorial-line">Tell us how you want the moment to feel.</p>
        </div>
      </div>
      <div class="stat-row fx" aria-label="ABC in numbers">
        <div><b>40+</b><span>Stages and events</span></div>
        <div><b>5</b><span>Dance languages in one company</span></div>
        <div><b>2017</b><span>On stage since</span></div>
      </div>
      <div class="abk fx" id="services" aria-labelledby="abkTitle">
        <h3 class="abk-title" id="abkTitle">Book ABC</h3>
        <ul class="abk-formats">
          <li id="performances"><b>Stage shows</b><span>Solo, group (up to 12 dancers) or a full programme.</span></li>
          <li><b>Weddings &amp; private events</b><span>Repertoire, costumes and music chosen for the moment.</span></li>
          <li><b>Productions</b><span>Evening-length shows, original to ABC.</span></li>
          <li><b>Crowd-led dance</b><span>Indian folk dances (Garba, Bhangra and more) for festivals, squares and events.</span></li>
        </ul>
        <dl class="abk-facts">
          <div><dt>Fee</dt><dd>On request (format, travel, dancer count).</dd></div>
          <div><dt>You provide</dt><dd>Sound system with playback; proper green room; safe stage with dance mats, sized to the format. We bring the music and confirm stage size per booking.</dd></div>
        </dl>
        <p class="abk-cta"><a class="button button-dark" href="../contact/#book">Ask for a date <span>→</span></a></p>
      </div>
    </section>

    <!-- Company-only continuous glimpses; original clips and provenance:
         scripts/prepare-booking-glimpses.py. Uses the existing reel runtime. -->


    <section class="scene-pad t-night media-led spot" id="productions" data-scene data-stage data-cue="original work">
      <div style="display:grid; gap:1rem; align-self:start">
        <figure class="frame fx drift" data-scrub style="--drift:-24px; aspect-ratio: 3/2">
          <img src="../assets/img/abc/garba-ensemble-gala2023-backaert.jpg" alt="The ABC company dancing Garba together in mirrored costumes" loading="lazy" decoding="async" width="2400" height="1600">
          <figcaption><span>ABC company · Garba · PC Michael Backaert</span></figcaption>
        </figure>
      </div>
      <div>
        <p class="label fx" style="color:var(--yellow)">Original stage work</p>
        <h2 class="fx">Original<br><em class="solo">productions.</em></h2>
        <p class="lead fx">ABC also creates full-length Indian dance productions. Folk, Bollywood and semi-classical forms meet without losing their individual histories.</p>
        <div class="act-list">
          <a class="fx" href="../productions/#sangam"><small>01</small><span><strong>Sangam</strong><em>Full production · premiered 7 Nov 2026 · Ghent</em></span><b>→</b></a>
          <a class="fx" href="../productions/#the-four-loves"><small>02</small><span><strong>The Four Loves</strong><em>Full production · premiered 2024</em></span><b>→</b></a>
        </div>
        <div class="button-row fx" style="margin-top:1.4rem">
          <a class="button button-yellow" href="../productions/">See the productions <span>→</span></a>
          <a class="button button-outline" href="../contact/#book">Discuss a production <span>↗</span></a>
        </div>
      </div>
    </section>





    <!-- THE RECORD · one list, not two. Recent years open, because named
         clients and venues are the proof a booker checks; the archive stays
         folded. The old road book was a partial copy of this list. -->


    <section class="scene-pad t-paper" data-scene data-cue="good questions">
      <p class="label fx">Common questions</p>
      <h2 class="fx" style="margin-bottom:1.6rem">Before the<br><em class="solo">music starts.</em></h2>
      <div class="folds fx">
        <details><summary>Can the performance be tailored?</summary><div class="fold-body prose"><p>Yes. We shape repertoire, duration, company size and participation around your venue, audience and event format.</p></div></details>
        <details><summary>Where can ABC travel?</summary><div class="fold-body prose"><p>ABC is based in Ghent and works across Belgium and internationally. Share the city and date in your enquiry so we can discuss the practical setup.</p></div></details>
        <details><summary>What should a booking enquiry include?</summary><div class="fold-body prose"><p>Please include the date, city, event type, rough audience size and what you want your audience to experience. We normally reply within three working days.</p></div></details>
      </div>
    </section>

    <section class="closing t-night" data-scene data-cue="your booking">
      <div>
        <p class="label fx" style="color:var(--yellow)">Curtain call</p>
        <h2 class="fx">Have an event<br><em class="solo">in mind?</em></h2>
        <p class="fx">Tell us the date, city and kind of event. We will help shape the right performance for it.</p>
      </div>
      <p class="fx"><a class="button button-yellow" href="../contact/#book">Start a booking <span>↗</span></a></p>
    </section>`;

export default { def, body: () => page({ ...def, route: "book" }, body) };
export const outputs = () => [{ path: "book/index.html", html: page(def, body).replace('assets/js/fable.js"', 'assets/js/fable.js?v=20261104-namak"') }];
