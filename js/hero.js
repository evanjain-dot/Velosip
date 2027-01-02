/* Hero: flavour slides, three-layer fruit, pointer and scroll depth, sachet tilt, splash burst. */
(function () {
  "use strict";
  if (typeof CONTENT === "undefined") return;

  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const F = CONTENT.flavours;
  const hero = $(".hero");
  const art = $(".hero-art");
  const field = $(".fruit-field");
  const sachet = $(".hero-sachet");
  const canvas = $(".hero-splash");
  const ctx = canvas.getContext("2d");
  const bars = $$(".progress button");

  const calmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let calm = calmQuery.matches;
  const conn = navigator.connection || {};
  const lite = !!conn.saveData || (navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4;
  document.documentElement.classList.toggle("lite", lite);

  /* one glow per flavour, cross-faded */
  const glows = F.map((f) => {
    const el = document.createElement("div");
    el.className = "glow";
    el.dataset.flavour = f.id;
    hero.prepend(el);
    return el;
  });

  /*
    Fruit slots. x/y: position in the art area (%), s: size (% of its width), d: how far it moves with
    the pointer and scroll (near moves most), k: which of the flavour's fruits.
  */
  const SLOTS = [
    { depth: "near", x: window.innerWidth >= 900 ? 91 : 84, y: 29, s: 40, d: 26, z: 3, k: 0 },
    { depth: "near", x: 85, y: 76, s: 42, d: 32, z: 1, k: 1 },
    { depth: "mid", x: 17, y: 70, s: 30, d: 16, z: 1, k: 2 },
    { depth: "mid", x: 17, y: 24, s: 22, d: 12, z: 1, k: 1 },
    { depth: "far", x: 50, y: 11, s: 17, d: 6, z: 0, k: 1 },
    { depth: "far", x: 97, y: 51, s: 18, d: 5, z: 0, k: 2 },
    { depth: "far", x: 4, y: 45, s: 15, d: 7, z: 0, k: 0 }
  ];

  const src = (name) => "assets/fruits/" + name + ".webp";

  function fruitFor(f) {
    field.innerHTML = "";
    SLOTS.forEach((slot, i) => {
      const bit = document.createElement("div");
      bit.className = "bit " + slot.depth;
      /* two-fruit flavours repeat the first fruit in the lower left, as in the design */
      const name = f.fruit[slot.k % f.fruit.length];
      bit.style.cssText = `--x:${slot.x}%;--y:${slot.y}%;--s:min(${slot.s}%, 270px);--d:${slot.d / 30};--z:${slot.z};--t:${4 + (i % 3) * 1.3}s;--delay:${-i * 0.9}s`;
      bit.innerHTML = `<div class="bit-float"><div class="bit-pop"><img src="${src(name)}" alt="" loading="lazy" decoding="async"></div></div>`;
      field.appendChild(bit);
    });
  }

  /* ---------- splash ---------- */
  let drops = [], splashRaf = 0, last = 0, W = 0, H = 0;
  function splash(colour) {
    if (calm) return;
    const r = hero.getBoundingClientRect();
    const a = sachet.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, lite ? 1 : 2);
    W = r.width; H = r.height;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const x = a.left + a.width / 2 - r.left, y = a.top + a.height / 2 - r.top;
    const n = lite ? 24 : 56;
    drops = Array.from({ length: n }, (_, i) => {
      const angle = Math.random() * Math.PI * 2, speed = 180 + Math.random() * 520;
      return { x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 180, r: 2 + Math.random() * 7, c: i % 4 === 0 ? "#fff" : i % 7 === 0 ? "#C6FF00" : colour, life: 0.6 + Math.random() * 0.5 };
    });
    if (!splashRaf) { last = performance.now(); splashRaf = requestAnimationFrame(drawSplash); }
  }
  function drawSplash(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, W, H);
    drops = drops.filter((d) => (d.life -= dt) > 0);
    drops.forEach((d) => {
      d.vy += 900 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      /* a teardrop stretched along its path */
      const angle = Math.atan2(d.vy, d.vx);
      ctx.globalAlpha = Math.min(1, d.life * 2.5);
      ctx.fillStyle = d.c;
      ctx.beginPath();
      ctx.ellipse(d.x, d.y, d.r * 1.7, d.r * 0.8, angle, 0, 6.2832);
      ctx.fill();
    });
    splashRaf = drops.length ? requestAnimationFrame(drawSplash) : 0;
  }

  function burst() {
    if (calm || !field.animate) return;
    const centre = art.getBoundingClientRect();
    $$(".bit", field).forEach((bit, i) => {
      const r = bit.getBoundingClientRect();
      const dx = centre.left + centre.width / 2 - (r.left + r.width / 2);
      const dy = centre.top + centre.height / 2 - (r.top + r.height / 2);
      bit.querySelector(".bit-pop").animate(
        [{ transform: `translate(${dx}px,${dy}px) scale(.2) rotate(-160deg)`, opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: "none", opacity: 1 }],
        { duration: 750, delay: i * 25, easing: "cubic-bezier(.2,1.4,.4,1)", fill: "backwards" });
    });
  }

  /* ---------- slides ---------- */
  let current = 0;
  function show(i, animate = true) {
    current = (i + F.length) % F.length;
    const f = F[current];
    document.body.dataset.flavour = f.id;
    glows.forEach((g, n) => g.classList.toggle("on", n === current));
    $$("[data-hero-name]").forEach((el) => { el.textContent = f.name; });
    $$("[data-sachet-name]").forEach((el) => { el.textContent = f.name; });
    $$(".chip").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.i === current));
    bars.forEach((b, n) => {
      b.setAttribute("aria-current", n === current);
      b.firstElementChild.style.setProperty("--p", n < current || (calm && n === current) ? 1 : 0);
    });
    const stepFruit = $("[data-step-fruit]");
    stepFruit.src = src(f.fruit[f.fruit.length - 1]);
    fruitFor(f);
    elapsed = 0;
    if (animate) {
      burst();
      splash(getComputedStyle(document.body).getPropertyValue("--f").trim());
    }
  }

  /* ---------- autoplay: four progress bars, paused on hover, focus or touch ---------- */
  const DURATION = 6000;
  let elapsed = 0, prev = 0, timer = 0, visible = true, hovering = false, focused = false, touchUntil = 0;
  function tick(now) {
    timer = 0;
    const dt = Math.min(100, now - prev);
    prev = now;
    if (!hovering && !focused && now > touchUntil) {
      elapsed += dt;
      if (elapsed >= DURATION) show(current + 1);
      bars[current].firstElementChild.style.setProperty("--p", Math.min(1, elapsed / DURATION).toFixed(3));
    }
    run();
  }
  function run() {
    if (!timer && !calm && visible && !document.hidden) timer = requestAnimationFrame(tick);
  }
  new IntersectionObserver((es) => { visible = es[es.length - 1].isIntersecting; prev = performance.now(); run(); }).observe(hero);
  document.addEventListener("visibilitychange", () => { prev = performance.now(); run(); });

  /* hovering the art or any hero control holds the current flavour */
  $$(".hero-art, .hero-copy, .progress, .next").forEach((el) => {
    el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hovering = true; });
    el.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") hovering = false; });
  });
  hero.addEventListener("focusin", (e) => { focused = e.target.matches(":focus-visible"); });
  hero.addEventListener("focusout", () => { focused = false; });
  hero.addEventListener("touchstart", () => { touchUntil = Infinity; }, { passive: true });
  const released = () => { touchUntil = performance.now() + 4000; };
  hero.addEventListener("touchend", released, { passive: true });
  hero.addEventListener("touchcancel", released, { passive: true });

  $(".next").addEventListener("click", () => show(current + 1));
  bars.forEach((b) => b.addEventListener("click", () => show(+b.dataset.i)));
  $$(".chip").forEach((chip) => chip.addEventListener("click", () => {
    const away = hero.getBoundingClientRect().bottom < innerHeight * 0.5;
    show(+chip.dataset.i);
    if (away) hero.scrollIntoView();
  }));

  /* ---------- depth: fruit and sachet follow the pointer and the scroll ---------- */
  let mx = 0, my = 0, queued = false;
  function place() {
    queued = false;
    field.style.setProperty("--mx", (mx * 30).toFixed(1));
    field.style.setProperty("--my", (my * 30).toFixed(1));
    field.style.setProperty("--sc", Math.min(60, scrollY * 0.12).toFixed(1));
    sachet.style.setProperty("--ry", (mx * 22).toFixed(1) + "deg");
    sachet.style.setProperty("--rx", (my * -16).toFixed(1) + "deg");
  }
  const queue = () => { if (!queued && !calm) { queued = true; requestAnimationFrame(place); } };
  function point(e) {
    const r = hero.getBoundingClientRect();
    mx = Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5));
    my = Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5));
    queue();
  }
  hero.addEventListener("pointermove", point, { passive: true });
  hero.addEventListener("pointerdown", point, { passive: true });
  hero.addEventListener("pointerleave", () => { mx = my = 0; queue(); });
  addEventListener("scroll", queue, { passive: true });

  if (calmQuery.addEventListener) calmQuery.addEventListener("change", () => location.reload());

  show(0, false);
  run();

  /* warm the cache for the other flavours once the page has loaded */
  addEventListener("load", () => setTimeout(() => {
    F.slice(1).forEach((f) => f.fruit.forEach((name) => { new Image().src = src(name); }));
  }, 1200));
})();
