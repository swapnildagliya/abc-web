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

const CTA = `<a class="button button-yellow" href="../contact/#book">Ask for a date <span>↗</span></a>`;

/* One component for every YouTube video: a plain link that works without JS;
   assets/js/video-cards.js swaps the thumbnail for an iframe on click. */
const videoCard = (id, title, duration) => `<article class="vcard fx">
          <a class="vcard-link" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" data-yt="${id}" data-yt-title="${title}">
            <span class="vcard-thumb"><img src="../assets/img/booking/yt-${id}.jpg" alt="" width="960" height="540" loading="lazy" decoding="async"><span class="vcard-play" aria-hidden="true"></span></span>
            <span class="vcard-meta"><strong>${title}</strong>${duration ? `<small>${duration}</small>` : ""}</span>
          </a>
        </article>`;

const body = `
    <section class="inner-hero t-night spot" id="top" aria-labelledby="page-title" data-scene data-stage data-cue="enter">
      <p class="ghost" aria-hidden="true">LIVE</p>
      <p class="inner-index" aria-hidden="true">01 · Performances</p>
      <div class="inner-hero-copy">
        <p class="inner-kicker fx">Performances · Ghent · Belgium and Europe</p>
        <h1 id="page-title"><span class="mask-line"><span>Book the</span></span><span class="mask-line"><span><em class="solo">company.</em></span></span></h1>
        <p class="inner-hero-lead fx">Bollywood, Garba, Bhangra and Indian folk dance for corporate events, festivals, weddings and private parties. Since 2017, ABC has performed more than 40 times across Belgium and Europe, with every programme shaped around its audience.</p>
        <div class="button-row fx">
          ${CTA}
          <a class="button button-glass" href="#watch">Watch ABC <span>↓</span></a>
        </div>
      </div>
      <div class="inner-hero-visual">
        <figure class="frame sweep fx-scale">
          <img src="../assets/img/abc/garba-ensemble-gala2023-backaert.jpg" alt="ABC company Garba ensemble mid-performance in mirrored costumes" width="2400" height="1613">
          <figcaption><span>ABC company · GIDF Gala 2023 · Photo: Michael Backaert</span></figcaption>
        </figure>
        <div class="stamp" aria-hidden="true"><strong>Live</strong><span>not flat</span></div>
      </div>
    </section>
    ${routeBar("../", "book/")}

    <section class="scene-pad t-night showcase" id="watch" data-scene data-cue="watch">
      <div class="intro">
        <div><p class="label fx">ABC on stage</p>
          <h2 class="fx">See it<br><em class="solo">move.</em></h2></div>
        <p class="intro-copy fx lead">Start with twenty seconds of highlights, then watch full pieces.</p>
      </div>
      <figure class="reel">
        <video data-booking-video controls muted loop playsinline preload="metadata" poster="../assets/media/booking/highlights-poster.jpg" aria-label="ABC performance highlights">
          <source src="../assets/media/booking/highlights.mp4?v=20261104" type="video/mp4">
          Your browser cannot play this video. Watch the full performances below.
        </video>
        <figcaption class="small">Highlights · Bollywood, Garba, semi-classical, Ghoomar and more.</figcaption>
      </figure>
      <script src="../assets/js/booking-reel.js?v=20261209" defer></script>
      <script src="../assets/js/video-cards.js" defer></script>
      <h3 class="sub-head fx" id="full-performances-title">Full performances</h3>
      <div class="vgrid" aria-labelledby="full-performances-title">
        ${videoCard("QQepxRyLCiw", "Bollywood medley", "5:21")}
        ${videoCard("Vhddd75LQCU", "Ghoomar", "4:24")}
        ${videoCard("BBAAFFImV7E", "Raataan Lambiyan", "2:40")}
        ${videoCard("kar8d5Spvwc", "Garba fusion", "3:00")}
      </div>
    </section>

    <section class="scene-pad t-paper" id="offers" data-scene data-cue="the formats">
      <p class="label fx">What you can book</p>
      <div class="intro">
        <h2 class="fx">Shaped to<br><em class="solo">your event.</em></h2>
        <p class="intro-copy fx">ABC is a Ghent-based Indian dance company led by Swapnil Dagliya. For each booking we choose the repertoire, costumes and music around the audience, the scale and the timing of the event.</p>
      </div>
      <div class="fmt-grid" id="services">
        <article class="card fx" id="performances"><h3>Stage shows</h3><p>Solo, group (up to 12 dancers) or a full programme.</p></article>
        <article class="card fx"><h3>Weddings &amp; private events</h3><p>Repertoire, costumes and music chosen for the moment.</p></article>
        <article class="card fx"><h3>Crowd-led dance</h3><p>Indian folk dances (Garba, Bhangra and more) for festivals, squares and events.</p></article>
        <a class="card fx" href="#productions"><h3>Productions</h3><p>Evening-length shows, original to ABC.</p></a>
      </div>
      <div class="stat-row fx" aria-label="ABC in numbers">
        <div><b>40+</b><span>Stages and events</span></div>
        <div><b>5</b><span>Dance languages in one company</span></div>
        <div><b>2017</b><span>On stage since</span></div>
      </div>
    </section>

    <section class="scene-pad t-bone how" id="how" data-scene data-cue="how booking works">
      <div class="intro">
        <div><p class="label fx">How booking works</p>
          <h2 class="fx">From enquiry<br><em class="solo">to stage.</em></h2></div>
      </div>
      <ol class="steps">
        <li class="fx"><small>01</small><h3>Send the basics</h3><p>The date, city, kind of event, rough audience size and what you want your audience to experience.</p></li>
        <li class="fx"><small>02</small><h3>We shape the programme</h3><p>Repertoire, duration, number of dancers and any audience participation. The fee depends on format, travel and dancer count. We normally reply within three working days.</p></li>
        <li class="fx"><small>03</small><h3>On the day</h3><p>You provide a sound system with playback, a proper green room and a safe stage with dance mats, sized to the format. We bring the music and confirm the stage size per booking.</p></li>
      </ol>
      <h3 class="sub-head fx">Common questions</h3>
      <div class="folds fx">
        <details><summary>Can the performance be tailored?</summary><div class="fold-body prose"><p>Yes. We shape repertoire, duration, company size and participation around your venue, audience and event format.</p></div></details>
        <details><summary>Where can ABC travel?</summary><div class="fold-body prose"><p>ABC is based in Ghent and works across Belgium and internationally. Share the city and date in your enquiry so we can discuss the practical setup.</p></div></details>
        <details><summary>What should a booking enquiry include?</summary><div class="fold-body prose"><p>Please include the date, city, event type, rough audience size and what you want your audience to experience. We normally reply within three working days.</p></div></details>
      </div>
      <p class="how-cta fx"><a class="button button-dark" href="../contact/#book">Ask for a date <span>↗</span></a></p>
    </section>

    <section class="scene-pad t-night media-led spot" id="productions" data-scene data-stage data-cue="original work">
      <figure class="frame fx drift" data-scrub>
        <img src="../assets/img/sangam/sangam-company.jpg" alt="The ABC ensemble in white costumes moving together under blue stage light" loading="lazy" decoding="async" width="960" height="640">
        <figcaption><span>ABC company · Sangam 2026 · Photo: Stijn Dejonckheere</span></figcaption>
      </figure>
      <div>
        <p class="label fx">Original stage work</p>
        <h2 class="fx">Original<br><em class="solo">productions.</em></h2>
        <p class="lead fx">ABC also creates full-length Indian dance productions. Folk, Bollywood and semi-classical forms meet without losing their individual histories.</p>
        <div class="act-list">
          <a class="fx" href="../productions/#sangam"><small>01</small><span><strong>Sangam</strong><em>Full production · premiered 7 Nov 2026 · Ghent</em></span><b>→</b></a>
          <a class="fx" href="../productions/#the-four-loves"><small>02</small><span><strong>The Four Loves</strong><em>Full production · premiered 2024</em></span><b>→</b></a>
        </div>
        <div class="vgrid vgrid-single">
          ${videoCard("2efQqxnI8s0", "The Four Loves · trailer", "")}
        </div>
        <div class="button-row fx">
          <a class="button button-yellow" href="../productions/">See the productions <span>→</span></a>
        </div>
      </div>
    </section>

    <section class="closing t-night" data-scene data-cue="your booking">
      <div>
        <p class="label fx">Curtain call</p>
        <h2 class="fx">Have an event<br><em class="solo">in mind?</em></h2>
        <p class="fx">Tell us the date, city and kind of event. We normally reply within three working days.</p>
      </div>
      <p class="fx">${CTA}</p>
    </section>`;

export default { def, body: () => page({ ...def, route: "book" }, body) };
export const outputs = () => [{ path: "book/index.html", html: page(def, body).replace('assets/js/fable.js"', 'assets/js/fable.js?v=20261104-namak"') }];
