import { page, SITE, routeBar } from "../shell.mjs";

/* The "Next on stage" list was removed from Book in the performance-led redesign;
   the next dates now live in the homepage strip and on What's on. */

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
        <p class="fx" style="max-width:42em;margin-top:1rem">Have your set count, duration and total budget ready. Your date can be undecided. Choose a line-up to start your enquiry or ask us to recommend one.</p>
        <div class="fx" style="display:flex;flex-wrap:wrap;gap:0 1.25rem">
          ${[['solo','Solo'],['duo','Duo'],['small','3–5 dancers'],['large','6+ dancers'],['recommend','Recommend a line-up']].map(([key,label]) => `<a style="display:inline-flex;align-items:center;min-height:44px;color:inherit;text-decoration:underline" href="../contact/?format=${key}#book">${label}</a>`).join('')}
        </div>
      </div>
      <div class="inner-hero-visual">
        <figure class="frame sweep fx-scale">
          <img src="../assets/img/abc/abc-ensemble-gidf2026-stijn.jpg" alt="ABC dancers in red, yellow and blue mirrored skirts dancing with arms raised on a blue-lit stage" width="1800" height="1200">
          <figcaption><span>ABC company · GIDF 2026 · Photo: Stijn Dejonckheere</span></figcaption>
        </figure>
        <div class="stamp" aria-hidden="true"><strong>Live</strong><span>not flat</span></div>
      </div>
    </section>
    ${routeBar("../", "book/")}

    <section class="scene-pad t-night showcase" id="watch" data-scene data-cue="watch">
      <div class="intro">
        <div><p class="label fx">ABC on stage</p>
          <h2 class="fx">See it<br><em class="solo">move.</em></h2></div>
      </div>
      <figure class="reel">
        <video data-booking-video controls muted loop playsinline preload="metadata" poster="../assets/media/booking/highlights-poster.jpg" aria-label="ABC performance highlights">
          <source src="../assets/media/booking/highlights.mp4?v=20261209" type="video/mp4">
          Your browser cannot play this video. Watch the full performances below.
        </video>
        <figcaption class="small">Highlights · Bollywood, Garba, semi-classical, Ghoomar and more.</figcaption>
      </figure>
      <script src="../assets/js/booking-reel.js?v=20261209" defer></script>
      <script src="../assets/js/video-cards.js" defer></script>
      <h3 class="sub-head fx" id="full-performances-title">Full performances</h3>
      <div class="vgrid vgrid-single vgrid-lead">
        ${videoCard("aYaGl17ZXrQ", "Ghar More Pardesiya", "2:21")}
      </div>
      <div class="vgrid" aria-labelledby="full-performances-title">
        ${videoCard("QQepxRyLCiw", "Bollywood medley", "5:21")}
        ${videoCard("Vhddd75LQCU", "Ghoomar", "4:24")}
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

    <section class="scene-pad t-night record" id="record" data-scene data-cue="who books ABC">
      <div class="intro">
        <div><p class="label fx">Who books ABC</p>
          <h2 class="fx">Nine years<br><em class="solo">on the road.</em></h2></div>
        <p class="intro-copy fx">Company events, cultural associations, city festivals, theatres and television, from Ghent to Brussels, Bruges, Kortrijk, Liège, Maastricht and Luxembourg.</p>
      </div>
      <div class="clients">
        <article class="fx"><h3>Company events</h3><ul>
          <li><b>McKinsey</b> event, Brussels<small>2023 · with Strange People</small></li>
          <li><b>Ink-Town Tattoo Convention</b>, Kortrijk<small>2024 · with Strange People Brand</small></li>
          <li><b>Iyengar Yoga event</b>, Maastricht<small>2025</small></li>
        </ul></article>
        <article class="fx"><h3>Cultural associations</h3><ul>
          <li><b>Indian Association Luxembourg</b>, Diwali<small>2024 and 2025</small></li>
          <li><b>ICCR</b>, Diwali in Ghent<small>2024</small></li>
          <li><b>Indian Dance Lab</b>, Liège<small>2023</small></li>
          <li><b>Indian Confluence Belgium</b>, Brussels<small>2023</small></li>
        </ul></article>
        <article class="fx"><h3>City festivals</h3><ul>
          <li><b>Gentse Feesten</b>, Ghent<small>seven editions since 2017</small></li>
          <li><b>Dansen in het Park</b>, Ghent<small>2019, 2021, 2022 and 2023</small></li>
          <li><b>Benenwerk</b>, Bruges<small>2026</small></li>
          <li><b>Boombal Festival</b><small>2019</small></li>
        </ul></article>
        <article class="fx"><h3>Stages and screen</h3><ul>
          <li><b>Gent India Dans Festival</b>, Ghent<small>2023 to 2026</small></li>
          <li><b>Minard Theatre</b>, Ghent<small>2019 and 2022</small></li>
          <li><b>Canvas TV</b>, “Dans met Hanne”<small>Top 10 dance companies, 2018</small></li>
          <li><b>Belgium’s Got Talent</b><small>2021</small></li>
        </ul></article>
      </div>
      <details class="record-all fx"><summary>Every performance since 2017</summary>
        <div class="prose record-list"><p class="small">Company performances unless marked.</p>
          <h3>2026</h3><ul><li>Sangam premiere – Shoonya Theatre, Ghent November</li><li>Benenwerk – Bruges August</li><li>Gentse Feesten – Het Bal, Ghent July</li><li>Gent India Dans Festival – Ghent May</li></ul>
        <h3>2025</h3><ul><li>Diwali Celebration – Luxembourg, Indian Association Luxembourg November</li><li>Shoonya Indian Night – Gentse Feesten, Ghent July</li><li>Performance at Iyengar Yoga Event – Maastricht May</li><li>Gent India Dans Festival – Ghent April</li></ul>
        <h3>2024</h3><ul><li>Diwali Celebration – Ghent, ICCR November</li><li>Diwali Celebration – Luxembourg, Indian Association Luxembourg October</li><li>Shoonya Indian Night – Gentse Feesten, with Trefpunt July</li><li>"Jump" – Production by Shoonya Dance Centre at NTGent June <small>(Shoonya production)</small></li><li>Entertainment at Ink-Town Tattoo Convention – Kortrijk, with Strange People Brand May</li><li>Gent India Dans Festival – Ghent April</li><li>"The Four Loves" – A full-length Indian dance production by ABC, Ghent March</li><li>Indian Dance Performance – Leylet Raqs Bellydance Festival, Ghent February</li></ul>
        <h3>2023</h3><ul><li>Bollywood Show – McKinsey Event, Brussels, concept by Strange People December</li><li>Indian Dance Showcase – Liège, organised by Indian Dance Lab October</li><li>Indian Food Festival – Brussels, organised by Indian Confluence Belgium August</li><li>Performance at Dansen in het Park – Ghent August</li><li>The Four Loves (Excerpts) – Gent India Dans Festival May</li><li>Solo Performance by Swapnil Dagliya – Shimmy for Animals, Brussels March <small>(Swapnil solo)</small></li></ul>
          <h3>2022</h3><ul><li>Shoonya Bollywood Nights December</li><li>Glimpse of India – Indian Festival, Gent August</li><li>Dansen in het Park – Ghent August</li><li>Gentse Feesten – Bollywood Showcase July</li><li>Minard Theatre – Ghent June</li><li>Shoonya Day – Bollywood Performance February</li></ul>
          <h3>2021</h3><ul><li>Navratri Celebration – Garba Performance, Ghent October</li><li>Belgium's Got Talent – Bhangra Fusion Performance September</li><li>Dansen in het Park – Ghent August</li></ul>
          <h3>2020</h3><ul><li>Online Performance – Bolly-Belly Party June</li></ul>
          <h3>2019</h3><ul><li>Indian Festival – Ghent October</li><li>Minard Theatre – Ghent September</li><li>Boombal Festival August</li><li>Dansen in 't Park – Ghent August</li><li>Gentse Feesten – Performances July</li><li>Cultuurcentrum De Factorij – Workshop and Performance June</li></ul>
          <h3>2018</h3><ul><li>Dhoom Taana – In-Studio Performance November</li><li>Featured in "Dans met Hanne" on Canvas TV – Top 10 Dance Companies August</li><li>Gentse Feesten – Performances July</li></ul>
          <h3>2017</h3><ul><li>Gentse Feesten – Performances July</li><li>Performance for Chautara vzw – Ghent</li></ul>
        </div>
      </details>
    </section>

    <section class="scene-pad t-bone how" id="how" data-scene data-cue="how booking works">
      <div class="intro">
        <div><p class="label fx">How booking works</p>
          <h2 class="fx">From enquiry<br><em class="solo">to stage.</em></h2></div>
      </div>
      <ol class="steps">
        <li class="fx"><small>01</small><h3>Send the basics</h3><p>Date, city, kind of event and rough audience size, plus what you want your guests to feel.</p></li>
        <li class="fx"><small>02</small><h3>We shape the programme</h3><p>We normally reply within three working days with repertoire, duration, number of dancers and any audience participation, and a fee based on format, travel and dancer count.</p></li>
        <li class="fx"><small>03</small><h3>On the day</h3><p>You provide a sound system with playback, a proper green room and a safe stage with dance mats, sized to the format. We bring the music and confirm the stage size per booking.</p></li>
      </ol>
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
