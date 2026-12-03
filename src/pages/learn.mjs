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
  depth: 1,
  nav: "learn/",
  title: "Indian dance classes in Ghent — ABC",
  desc: "Spring 2027 classes in Ghent with Swapnil Dagliya: Bollyfolk, Bollywood, Bhangra, Indian Semi-Classical, Dance Flow and Yoga at Shoonya Dance Centre.",
  canonical: `${SITE}/learn/`,
  themeColor: "#FBC70F",
  ogImage: `${SITE}/assets/img/events/opendeurdag-2026.jpg`,
  bodyClass: "page-learn",
  cinematic: true,
  firstCue: "count in",
  headerLight: true,
  headerCta: { href: "#classes", label: "Find a class", glyph: "↓" },
  schemas: [FAQ_SCHEMA],
};

const body = `
    <section class="inner-hero t-yellow" id="top" aria-labelledby="page-title" data-scene data-cue="count in">
      <p class="ghost" aria-hidden="true">TRY</p>
      <p class="inner-index" aria-hidden="true">02 · Classes</p>
      <div class="inner-hero-copy">
        <p class="inner-kicker fx">Spring 2027 weekly classes · Shoonya Dance Centre · Ghent</p>
        <h1 id="page-title"><span class="mask-line"><span>Start where</span></span><span class="mask-line"><span><em class="solo">your feet are.</em></span></span></h1>
        <p class="inner-hero-lead fx">Nine weekly classes with Swapnil Dagliya at Shoonya Dance Centre, from open-level Bollyfolk and Dance Flow to Bollywood and Indian Semi-Classical. The spring semester runs from 15 February to 12 June 2027.</p>
        <div class="button-row fx">
          <a class="button button-dark" href="#classes">See the timetable <span>↓</span></a>
          <a class="button button-outline" href="https://schedule.shoonyadance.com/register/" target="_blank" rel="noopener">Register at Shoonya <span>↗</span></a>
        </div>
      </div>
      <div class="inner-hero-visual contain" style="align-self:end">
        <img class="fx-right drift" data-scrub style="--drift:-26px; max-height:62vh; width:auto; margin-inline:auto; filter: drop-shadow(0 24px 36px rgba(80,60,0,.35))" src="../assets/img/cutouts/tera-taali.png" alt="ABC artistic director Swapnil Dagliya performing Tera Taali, smiling with brass pots balanced on his head" width="1012" height="959">
        <p class="inner-hero-note script-note">no perfect feet required ↗</p>
        <div class="stamp stamp-blue" aria-hidden="true"><strong>Beginners</strong><span>very welcome</span></div>
      </div>
    </section>
    ${routeBar("../", "learn/")}
    ${marquee(["Start here", "Try free", "Nine classes", "Go deeper", "Perform"], { className: "t-night", speed: "24s" })}

    <section class="scene-pad t-paper" data-scene data-cue="ways in">
      <p class="label fx">Find your way in</p>
      <div class="intro">
        <h2 class="fx">What do you<br><em class="solo">want from it?</em></h2>
        <div class="intro-copy fx">
          <p>Indian dance is not one style, and beginners are not one kind of person. Choose by the feeling you want, then let technique grow from there.</p>
          <p>Try a class for free during Shoonya’s trial week, 15–20 February 2027.</p>
        </div>
      </div>
      <div class="card-grid">
        <article class="card fx"><small>I am brand new</small><h3>Bollyfolk, Dance Flow or Yoga</h3><p>Open-level entry points with no prior dance experience required.</p></article>
        <article class="card fx"><small>I want energy</small><h3>Bhangra</h3><p>Big movement, strong shoulders and the unmistakable lift of the dhol.</p></article>
        <article class="card fx"><small>I want expression</small><h3>Bollywood</h3><p>Drama, musicality and performance energy shaped through choreography.</p></article>
        <article class="card fx"><small>I want precision</small><h3>Indian Semi-Classical</h3><p>Footwork, turns, mudras, alignment and controlled expression.</p></article>
      </div>
    </section>


    <section class="scene-pad t-bone" id="classes" data-scene data-cue="the timetable">
      <p class="label fx">Spring 2027 · 15 Feb – 12 Jun</p>
      <div class="intro">
        <h2 class="fx">The weekly<br><em class="solo">practice.</em></h2>
        <div class="intro-copy fx">
          <p>Nine weekly classes on Tuesday, Wednesday and Thursday in Studio Aakash at Shoonya Dance Centre, Stapelplein 41, Ghent.</p>
          <p>Open-level classes welcome complete beginners. Level 2 and Level 3 build on an Indian dance foundation — the same numbering Shoonya Dance Centre uses, so a class means the same thing wherever you read about it.</p>
        </div>
      </div>
      <div class="schedule">
        <div class="schedule-day fx">
          <div class="schedule-head"><b>Tuesday</b><small>18:30–21:40</small></div>
          <article class="class-cell"><small>18:30–19:30 · Level 2</small><h3>Bollyfolk</h3><p>Indian folk dance at a quicker pace. Best after an open-level semester.</p></article>
          <article class="class-cell"><small>19:35–20:35 · Open level</small><h3>Yoga</h3><p>Alignment, breath and steady movement for all levels.</p></article>
          <article class="class-cell"><small>20:40–21:40 · Open level</small><h3>Dance Flow</h3><p>An open-level Indian dance class.</p></article>
        </div>
        <div class="schedule-day fx">
          <div class="schedule-head"><b>Wednesday</b><small>17:20–21:45</small></div>
          <article class="class-cell"><small>17:20–18:20 · Open level</small><h3>Yoga</h3><p>The early slot, before the dance evening starts.</p></article>
          <article class="class-cell"><small>18:30–19:30 · Open level</small><h3>Bollyfolk</h3><p>An entry point into Indian folk dance. No experience needed.</p></article>
          <article class="class-cell"><small>19:30–20:30 · Level 2</small><h3>Bhangra</h3><p>Punjabi folk energy, shoulder work, jumps and rhythmic stamina.</p></article>
          <article class="class-cell"><small>20:30–21:45 · Level 2</small><h3>Indian Semi-Classical</h3><p>Kathak-shaped footwork, mudras and expressive movement.</p></article>
        </div>
        <div class="schedule-day fx">
          <div class="schedule-head"><b>Thursday</b><small>18:30–20:30</small></div>
          <article class="class-cell"><small>18:30–19:30 · Level 2</small><h3>Bollywood</h3><p>Expressive choreography with personality, musicality and drama.</p></article>
          <article class="class-cell"><small>19:30–20:30 · Level 3</small><h3>Bollywood</h3><p>Technique-first choreography with clean timing and strong posture.</p></article>
        </div>
      </div>
      <div class="intro" style="margin-top:3rem">
        <h2 class="fx">Try a<br><em class="solo">first class.</em></h2>
        <div class="intro-copy fx">
          <p>Free trial week: 15–20 February 2027. Bhangra and Indian Semi-Classical also have linked four-week starter series from 17 February to 10 March.</p>
          <p>Spring registration for current students started on 30 November 2026. General registration starts on 7 December 2026 at 09:00 (Ghent time).</p>
          <div class="button-row">
            <a class="button button-dark" href="https://schedule.shoonyadance.com/register/" target="_blank" rel="noopener">Register at Shoonya <span>↗</span></a>
            <a class="button button-outline" href="https://schedule.shoonyadance.com/schedule-spring-2027/" target="_blank" rel="noopener">Official spring timetable <span>↗</span></a>
          </div>
        </div>
      </div>
    </section>

    <section class="perf-break t-blue spot" data-scene data-stage data-cue="count it in">
      <div>
        <p class="break-kicker fx">Count it in</p>
        <h2 class="fx">No perfect feet.<em class="solo">Just a first beat.</em></h2>
      </div>
      <div class="break-side">
        <p class="script-note fx">begin anywhere.</p>
        <img class="break-mark fx" src="../assets/img/abc-mark-clean.png" alt="" loading="lazy" decoding="async" width="1351" height="1026">
      </div>
    </section>

    <section class="scene-pad t-yellow media-led" data-scene data-scrub data-cue="your teacher">
      <figure class="frame sweep fx-scale" style="aspect-ratio: 3/2; align-self:start">
        <img src="../assets/img/events/opendeurdag-2026.jpg" alt="A class mid-practice in the attic studio at Shoonya Dance Centre" loading="lazy" decoding="async" width="1400" height="933">
        <figcaption><span>Shoonya Dance Centre · Ghent</span></figcaption>
      </figure>
      <div>
        <p class="label fx">Your teacher</p>
        <h2 class="fx">Taught by<br><em class="solo">Swapnil.</em></h2>
        <p class="lead fx">Swapnil Dagliya is the artistic director of ABC and co-founder of Shoonya Dance Centre. He has taught and performed Indian dance since 2008, with training in Indian folk dance, contemporary dance and ballet.</p>
        <p class="lead fx">Classes connect movement to context. Folk, Bollywood and semi-classical forms keep their own vocabulary instead of being flattened into one generic style.</p>
        <p class="fx"><a class="button button-dark" href="../about/">Meet the company <span>→</span></a></p>
      </div>
    </section>

    <section class="scene-pad t-paper" id="at-home" data-scene data-cue="further afield">
      <span id="course"></span>
      <p class="label fx">At home and further afield</p>
      <div class="intro">
        <h2 class="fx">Not in Ghent?<br><em class="solo">Still covered.</em></h2>
        <div class="intro-copy fx">
          <p>Start with ten basic Bollywood steps at home, follow step-by-step folk tutorials, or bring Swapnil to a studio, festival or cultural organisation in your city.</p>
          <p>Private one-to-one coaching and guest workshops are booked directly with Swapnil at swapnil.dance, built around your style, questions and pace.</p>
          <div class="button-row">
            <a class="button button-dark" href="../learn-to-dance-bollywood/">Start the free course <span>↗</span></a>
            <a class="button button-outline" href="https://swapnil.dance/workshops/" target="_blank" rel="noopener">Learn with Swapnil <span>↗</span></a>
          </div>
        </div>
      </div>
      <div class="card-grid">
        <article class="card fx"><small>01 · Free</small><h3>Bollywood basics</h3><p>Ten beginner steps designed to work with many Bollywood songs.</p></article>
        <article class="card fx"><small>02 · Worldwide</small><h3>Private coaching</h3><p>One-to-one sessions for Bollywood, Kalbeliya, Bhangra, folk and semi-classical work.</p></article>
        <article class="card fx"><small>03 · Europe</small><h3>Garba workshops</h3><p>Footwork, rhythm, circle flow and the community energy of Gujarat’s folk tradition.</p></article>
        <article class="card fx"><small>04 · Your city</small><h3>Guest teaching</h3><p>Workshops and collaborations for studios, festivals and cultural organisations.</p></article>
      </div>
    </section>

    <section class="scene-pad t-bone" data-scene data-cue="good questions">
      <p class="label fx">Questions about classes</p>
      <h2 class="fx" style="margin-bottom:1.6rem">Before your<br><em class="solo">first step.</em></h2>
      <div class="folds fx">
        <details><summary>Do I need dance experience?</summary><div class="fold-body prose"><p>Wednesday Bollyfolk, Yoga and Dance Flow are open level. Tuesday Bollyfolk, Bhangra and Indian Semi-Classical are Level 2; Bollywood is offered at Levels 2 and 3. Bhangra and Indian Semi-Classical also have linked four-week starter series. <a href="https://schedule.shoonyadance.com/schedule-spring-2027/">Check Shoonya’s timetable</a> for level advice.</p></div></details>
        <details><summary>What does spring 2027 cost?</summary><div class="fold-body prose"><p>Prices vary by class, lesson length and number of sessions. <a href="https://schedule.shoonyadance.com/register/">Check Shoonya’s current prices and reduced rates</a> before registering.</p></div></details>
        <details><summary>How long is the semester?</summary><div class="fold-body prose"><p>The spring semester runs from 15 February to 12 June 2027. The free trial week is 15–20 February.</p></div></details>
        <details><summary>Is there an age limit?</summary><div class="fold-body prose"><p>Most weekly classes are open from age 12. Check the listing for the age and level of the class you want to join.</p></div></details>
      </div>
    </section>

    <section class="scene-pad t-paper" data-scene data-cue="all the detail">
      <div class="intro">
        <div>
          <p class="label fx">All the detail</p>
          <h2 class="fx">Choose with<br><em class="solo">confidence.</em></h2>
        </div>
        <p class="intro-copy fx">Class guidance, online coaching and touring workshop information.</p>
      </div>
      <div class="folds fx">
        <details id="class-guide"><summary>Weekly classes in Ghent</summary><div class="fold-body prose">
          <h2>Indian dance classes in Ghent with Swapnil Dagliya</h2>
          <p>Swapnil Dagliya, artistic director of ABC a bollywood company and co-founder of Shoonya Dance Centre, teaches nine weekly classes in Studio Aakash this spring: Bollyfolk, Bollywood, Bhangra, Indian Semi-Classical, Dance Flow and Yoga.</p>
          <h3>Which class is right for me?</h3>
          <p><strong>I’m new to dance.</strong> Start with Wednesday Bollyfolk or Tuesday Dance Flow. Yoga is also open level on both Tuesday and Wednesday.</p>
          <p><strong>I’m ready for the next level.</strong> Try Tuesday Bollyfolk, Wednesday Bhangra or Indian Semi-Classical, or Thursday Bollywood. Bhangra and Indian Semi-Classical also have linked starter series.</p>
          <h3>Spring dates and registration</h3>
          <p>Classes run from 15 February to 12 June 2027. The free trial week is 15–20 February. For class dates, age guidance and registration, check <a href="https://schedule.shoonyadance.com/schedule-spring-2027/">Shoonya’s official spring timetable</a> and <a href="https://schedule.shoonyadance.com/register/">registration information</a>.</p>
        </div></details>
        <details id="online"><summary>Learn online</summary><div class="fold-body prose">
          <p class="lede">1:1 private coaching · Online via Zoom · Worldwide</p>
          <h2>Learn the dance. Not just the steps.</h2>
          <p>Private coaching is a 60-minute one-to-one Zoom session shaped around your goals, starting level and chosen style. It is separate from the in-person semester classes at Shoonya Dance Centre.</p>
          <h3>Styles</h3>
          <p>Choose from Kalbeliya, Bollywood, Bhangra, Indian folk or Indian semi-classical work. Complete beginners and experienced dancers are both welcome.</p>
          <h3>How it works</h3>
          <p>Sessions include live feedback, focused drills and practice notes. Coaching is booked directly with Swapnil — mention your time zone and what you want to learn when you get in touch.</p>
          <p><a class="button button-yellow" href="https://swapnil.dance/workshops/" target="_blank" rel="noopener">Book coaching with Swapnil <span>↗</span></a></p>
        </div></details>
        <details id="garba-europe"><summary>Garba workshops across Europe</summary><div class="fold-body prose">
          <h2>Garba across Europe.</h2>
          <p>Swapnil teaches Garba as a living Gujarati folk practice: weight, rhythm, claps, turns and the collective flow of the circle—not only choreography.</p>
          <p>Workshops can be adapted for studios, festivals, cultural organisations, schools and community groups across Belgium and Europe, and are booked directly with Swapnil.</p>
          <p><a class="button button-yellow" href="https://swapnil.dance/workshops/" target="_blank" rel="noopener">Bring a Garba workshop to your city <span>↗</span></a></p>
        </div></details>
      </div>
    </section>

    <section class="closing t-night" data-scene data-cue="first step">
      <div>
        <p class="label fx" style="color:var(--yellow)">Your first count</p>
        <h2 class="fx">Ready<br><em class="solo">to start?</em></h2>
        <p class="fx">Registration and questions about levels go to Shoonya Dance Centre, which runs the weekly classes.</p>
      </div>
      <p class="fx"><a class="button button-yellow" href="https://www.shoonyadance.com/contact" target="_blank" rel="noopener">Ask Shoonya about classes <span>↗</span></a></p>
    </section>`;

export const outputs = () => [{ path: "learn/index.html", html: page(def, body) }];
export default { def, body: () => page(def, body) };

