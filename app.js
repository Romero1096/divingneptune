(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 860px)');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v) => Math.min(1, Math.max(0, v));
  // progress of p between a and b, eased
  const span = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };

  const root = document.documentElement;
  const bar = $('.bar');
  const links = $$('.bar nav a');
  const hero = $('.hero'), docks = $('.docks'), repair = $('.repair'), dive = $('.dive'), salvage = $('.salvage');
  const below = $('.below');
  const lakes = $$('.lakes li');
  const maps = $$('.lake-map img');
  const sections = $$('main > section');
  let mx = 0, mxTarget = 0;

  // 0 when the section's top reaches the top of the screen, 1 when its bottom reaches the bottom
  const progress = (el) => {
    const r = el.getBoundingClientRect();
    return clamp(-r.top / Math.max(1, r.height - innerHeight));
  };
  const set = (el, k, v) => el.style.setProperty(k, v.toFixed(4));

  // The water level climbs the screen with a soft edge, between 18% and 62% of this section.
  function water(p) {
    const rise = span(p, 0.18, 0.62);
    set(below, '--level', (1 - rise) * 1.16 - 0.16);
    set(dive, '--say', span(p, 0.6, 0.76));
  }

  function frame() {
    const vh = innerHeight;
    mx += (mxTarget - mx) * 0.06;
    root.style.setProperty('--mx', still.matches ? 0 : mx.toFixed(4));
    bar.classList.toggle('solid', scrollY > 30);

    if (!still.matches) {
      const d = dive.getBoundingClientRect();
      if (d.top < vh && d.bottom > 0) {
        const p = progress(dive);
        set(dive, '--p', p);
        water(p);
      }
      if (narrow.matches) {
        // on phones the boat rises as the picture scrolls up the screen
        set(salvage, '--up', span((vh * 0.95 - $('.salvage-shot').getBoundingClientRect().top) / (vh * 0.6), 0, 1));
      } else {
        set(hero, '--p', progress(hero));
        const dp = progress(docks);
        set(docks, '--p', dp);
        // picture opens to full width while it slides into view
        set(docks, '--open', clamp(1 - (docks.getBoundingClientRect().top - vh * 0.1) / (vh * 0.7)) * 0.5 + span(dp, 0, 0.45) * 0.5);
        set(repair, '--p', progress(repair));
        const r = salvage.getBoundingClientRect();
        set(salvage, '--up', span((vh * 0.5 - r.top) / (r.height - vh * 0.5), 0, 0.72));
      }
    }

    // whichever section holds the middle of the screen is marked in the menu
    const here = sections.find((s) => { const r = s.getBoundingClientRect(); return r.top <= vh / 2 && r.bottom > vh / 2; });
    if (here) links.forEach((a) => a.classList.toggle('on', a.hash === '#' + here.id));

    const mid = vh * 0.55;
    let best = null, gap = Infinity;
    for (const li of lakes) {
      const r = li.getBoundingClientRect(), g = Math.abs(r.top + r.height / 2 - mid);
      if (g < gap) { gap = g; best = li; }
    }
    lakes.forEach((li, i) => { li.classList.toggle('on', li === best); maps[i].classList.toggle('on', li === best); });

    requestAnimationFrame(frame);
  }

  addEventListener('pointermove', (e) => { mxTarget = (e.clientX / innerWidth) * 2 - 1; }, { passive: true });

  // numbers count up the first time they are seen
  const counter = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      counter.unobserve(target);
      if (still.matches) continue;
      const end = +target.dataset.count, suffix = target.dataset.suffix ?? '+', t0 = performance.now();
      const step = (t) => {
        const k = clamp((t - t0) / 1200);
        target.textContent = Math.round(end * (1 - (1 - k) ** 3)) + suffix;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }, { threshold: 0.6 });
  $$('[data-count]').forEach((n) => counter.observe(n));

  requestAnimationFrame(frame);
})();
