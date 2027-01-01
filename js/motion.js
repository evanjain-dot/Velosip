/* Flavour flood, sachet pour, meter, section waves, headings, card tilt, buttons, contact flood. */
(function () {
  "use strict";
  const VS = window.VS;
  if (!VS) return;
  const { $, $$ } = VS;
  const calm = VS.reduced;
  const gsap = window.gsap;
  const ST = window.ScrollTrigger;
  const animated = !!(gsap && ST) && !calm;
  if (gsap && ST) gsap.registerPlugin(ST);

  /* ---------- 9. buttons: gooey fill and a ripple from the tap point ---------- */
  $$(".btn").forEach((b) => b.insertAdjacentHTML("afterbegin", '<span class="goo" aria-hidden="true"><i></i><i></i><i></i><i></i></span>'));
  function ripple(btn, x, y) {
    const r = btn.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "ripple";
    dot.style.left = (x == null ? r.width / 2 : x - r.left) + "px";
    dot.style.top = (y == null ? r.height / 2 : y - r.top) + "px";
    btn.appendChild(dot);
    setTimeout(() => dot.remove(), 650);
  }
  if (!calm) {
    let gooTimer;
    document.addEventListener("pointerdown", (e) => {
      const btn = e.target.closest(".btn");
      if (!btn) return;
      ripple(btn, e.clientX, e.clientY);
      if (e.pointerType !== "mouse") {
        clearTimeout(gooTimer);
        btn.classList.add("is-goo");
        gooTimer = setTimeout(() => btn.classList.remove("is-goo"), 700);
      }
    }, { passive: true });
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn");
      if (btn && e.detail === 0) ripple(btn); /* keyboard */
    });
  }

  /* ---------- 8. cards tilt toward the pointer, with a liquid highlight ---------- */
  if (!calm) {
    $$(".card").forEach((card) => {
      const shine = document.createElement("i");
      shine.className = "shine";
      shine.setAttribute("aria-hidden", "true");
      card.appendChild(shine);
      let timer;
      const tilt = (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        const max = r.width > 420 ? 7 : 11;
        card.classList.add("tilting");
        card.style.transform = `perspective(700px) rotateX(${((0.5 - y / r.height) * max).toFixed(2)}deg) rotateY(${((x / r.width - 0.5) * max).toFixed(2)}deg) scale(1.02)`;
        shine.style.transform = `translate(${x}px,${y}px) rotate(${(x / r.width) * 90}deg)`;
      };
      const rest = () => { card.classList.remove("tilting"); card.style.transform = ""; };
      card.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") tilt(e); }, { passive: true });
      card.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") rest(); });
      card.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse") return;
        clearTimeout(timer);
        tilt(e);
        timer = setTimeout(rest, 600);
      }, { passive: true });
    });
  }

  /* ---------- 4. flavour lab: one splash floods the section, fruit bursts out ---------- */
  const lab = $("#flavours");
  const flood = $(".lab-flood", lab);
  let current = 0, pending = null;

  function finishFlood() {
    if (!pending) return;
    const done = pending;
    pending = null;
    done();
  }
  function burst() {
    if (!animated) return;
    const bits = $$(".bit", lab);
    const centre = $(".burst", lab).getBoundingClientRect();
    bits.forEach((bit, i) => {
      const inner = bit.firstElementChild;
      const r = bit.getBoundingClientRect();
      gsap.fromTo(inner.firstElementChild,
        { x: centre.left - (r.left + r.width / 2), y: centre.top - (r.top + r.height / 2), scale: 0.2, rotation: -200 },
        { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.9, delay: i * 0.015, ease: "back.out(1.7)", overwrite: true });
    });
    gsap.fromTo($(".pack-art", lab), { scale: 0.7, rotation: 8 }, { scale: 1, rotation: 0, duration: 0.8, ease: "elastic.out(1,.5)", overwrite: true });
  }

  function choose(i, x, y) {
    finishFlood();
    if (i === current) { burst(); return; }
    current = i;
    if (!animated) { VS.showFlavour(i); return; }

    const probe = document.createElement("i");
    probe.dataset.flavour = $$(".chip")[i].dataset.flavour;
    lab.appendChild(probe);
    const colour = getComputedStyle(probe).getPropertyValue("--f-bg").trim();
    const accent = getComputedStyle(probe).getPropertyValue("--f-a").trim();
    probe.remove();

    const r = lab.getBoundingClientRect();
    const px = x - r.left, py = y - r.top;
    const radius = Math.hypot(Math.max(px, r.width - px), Math.max(py, r.height - py)) * 1.15;
    Object.assign(flood.style, { display: "block", width: radius * 2 + "px", height: radius * 2 + "px", background: colour });

    const old = lab.dataset.flavour;
    VS.showFlavour(i);
    const next = lab.dataset.flavour;
    const wave = $(".wave-lab");
    lab.dataset.flavour = wave.dataset.flavour = old; /* keep the old colour under the splash */
    const apply = () => {
      lab.dataset.flavour = wave.dataset.flavour = next;
      flood.style.display = "none";
    };
    pending = apply;
    gsap.fromTo(flood,
      { x: px - radius, y: py - radius, scale: 0, borderRadius: "38% 62% 55% 45% / 55% 40% 60% 45%", rotation: 0 },
      { scale: 1.25, borderRadius: "50% 50% 50% 50% / 50% 50% 50% 50%", rotation: 60, duration: 0.65, ease: "power2.in", overwrite: true, onComplete: finishFlood });

    const drops = VS.lite ? 7 : 14;
    for (let n = 0; n < drops; n++) {
      const d = document.createElement("i");
      const size = 12 + Math.random() * 34;
      d.className = "splash-drop";
      Object.assign(d.style, { width: size + "px", height: size + "px", background: n % 2 ? accent : colour });
      lab.appendChild(d);
      const a = (n / drops) * Math.PI * 2 + Math.random() * 0.4;
      const dist = 90 + Math.random() * Math.min(260, r.width * 0.55);
      gsap.fromTo(d, { x: px - size / 2, y: py - size / 2, scale: 1 },
        { x: px + Math.cos(a) * dist, y: py + Math.sin(a) * dist + 60, scale: 0, duration: 0.8, ease: "power2.out", onComplete: () => d.remove() });
    }
    burst();
  }
  $$(".chip", lab).forEach((chip) => chip.addEventListener("click", (e) => {
    const r = chip.getBoundingClientRect();
    choose(+chip.dataset.i, e.detail ? e.clientX : r.left + r.width / 2, e.detail ? e.clientY : r.top + r.height / 2);
  }));
  if (animated && $(".burst", lab)) ST.create({ trigger: ".stage", start: "top 70%", once: true, onEnter: burst });

  /* ---------- 4b. sachet pour, linked to scroll ---------- */
  const how = $("#how");
  const scene = $("#pourScene");
  if (window.ART && typeof CONTENT !== "undefined") {
    scene.innerHTML = ART.pourScene(CONTENT.ui.concept);
    const el = (id) => document.getElementById(id);
    const sachet = el("pSachet"), strip = el("pStrip"), water = el("pWater"), bloom = el("pBloom"), glass = el("pGlass"), powder = el("pPowder");
    const blooms = $$("circle", bloom), tint = $("path", bloom), grains = $$("circle", powder);
    const steps = $$(".step", how);
    const ramp = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
    const ease = (t) => t * t * (3 - 2 * t);
    let p = 0, pouring = false;

    function grainsAt(t) {
      const amount = ramp(p, 0.36, 0.44) * (1 - ramp(p, 0.7, 0.8));
      grains.forEach((g, i) => {
        const f = (t * 1.5 + i * 0.618) % 1;
        g.setAttribute("cx", 176 + f * 14 + Math.sin(i * 12.9) * 9 * (0.3 + f));
        g.setAttribute("cy", 152 + f * f * 116 + (i % 5) * 2);
        g.setAttribute("r", (1.8 + (i % 3)) * amount);
      });
    }
    function render(value) {
      p = value;
      const tear = ease(ramp(p, 0.08, 0.24));
      const tip = ease(ramp(p, 0.24, 0.4));
      const away = ease(ramp(p, 0.72, 0.84));
      strip.setAttribute("transform", `translate(${tear * 110} ${-tear * 45}) rotate(${tear * 35})`);
      strip.style.opacity = 1 - ramp(p, 0.18, 0.28);
      sachet.setAttribute("transform", `translate(${180 - tip * 6 - away * 60} ${56 + tip * 90 - away * 100}) rotate(${tip * 128})`);
      sachet.style.opacity = 1 - away;
      const colour = ease(ramp(p, 0.42, 0.86));
      [150, 130, 140, 100].forEach((max, i) => blooms[i].setAttribute("r", Math.max(0, ramp(colour, i * 0.12, 0.75 + i * 0.08)) * max * 1.25));
      tint.setAttribute("opacity", ramp(colour, 0.65, 1));
      const shake = ramp(p, 0.84, 0.98);
      const sway = Math.sin(shake * Math.PI * 7) * Math.sin(shake * Math.PI) * 8;
      glass.setAttribute("transform", `rotate(${sway} 180 400)`);
      water.setAttribute("transform", `translate(${Math.sin(p * 50) * 14} 0)`);
      bloom.setAttribute("transform", `translate(0 ${-Math.abs(sway) * 0.6})`);
      const active = p < 0.3 ? 0 : p < 0.78 ? 1 : 2;
      steps.forEach((s, i) => s.classList.toggle("on", i === active));
      pouring = p > 0.36 && p < 0.8;
      grainsAt(performance.now() / 1000);
    }

    /* very short narrow screens (phone on its side) have no room for a pinned stage */
    const roomy = innerWidth >= 700 || innerHeight >= 520;
    if (animated && roomy) {
      how.classList.add("scrubby");
      ST.create({ trigger: how, start: "top top", end: "bottom bottom", onUpdate: (self) => render(self.progress), onRefresh: (self) => render(self.progress) });
      render(0);
      VS.loop(scene, (t) => { if (pouring) grainsAt(t); });
    } else {
      render(0.62); /* calm still frame: mid-pour */
      steps.forEach((s) => s.classList.remove("on"));
    }
  }

  /* ---------- 5. bottle meter ---------- */
  const meter = document.getElementById("meterFill");
  let queued = false;
  function updateMeter() {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const prog = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    meter.setAttribute("transform", `translate(${calm ? 0 : Math.sin(prog * 60) * 5} ${115 - prog * 111})`);
  }
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(updateMeter); } }, { passive: true });
  addEventListener("resize", updateMeter);
  updateMeter();

  /* ---------- 6. layered waves that swell with scroll speed ---------- */
  let lastY = scrollY, energy = 0;
  addEventListener("scroll", () => {
    energy = Math.min(1.4, energy + Math.abs(scrollY - lastY) / 140);
    lastY = scrollY;
  }, { passive: true });
  $$(".wave").forEach((wave, w) => {
    wave.classList.add("layered");
    const layers = [0, 1, 2].map(() => wave.appendChild(document.createElement("i")));
    const pos = [w * 40, w * 70 + 90, w * 20 + 170];
    let swellNow = 0;
    const place = () => layers.forEach((l, i) => {
      l.style.transform = `translate3d(${-(pos[i] % 240)}px,0,0) scaleY(${(1 + swellNow * (0.75 - i * 0.12)).toFixed(3)})`;
    });
    place();
    if (calm) return;
    VS.loop(wave, (t, dt) => {
      swellNow += (energy - swellNow) * Math.min(1, dt * 7);
      layers.forEach((_, i) => { pos[i] += dt * (22 + i * 16) * (1 + swellNow * 3); });
      place();
    });
  });
  if (!calm) VS.loop(document.body, (t, dt) => { energy *= Math.pow(0.93, dt * 60); });

  /* ---------- 7. headings rise through a wave-shaped mask ---------- */
  if (animated) {
    $$(".title").forEach((title) => {
      const inner = title.firstElementChild;
      title.classList.add("masked");
      gsap.set(inner, { yPercent: 115, rotation: 4 });
      const show = () => gsap.to(inner, { yPercent: 0, rotation: 0, duration: 0.9, ease: "back.out(1.4)", onComplete: () => title.classList.remove("masked") });
      ST.create({ trigger: title, start: "top 92%", once: true, onEnter: show });
    });
  }

  /* ---------- 10. contact: liquid rises, bubbles, floating button ---------- */
  const contact = $("#contact");
  const bubbles = $("#bubbles");
  if (!calm) {
    bubbles.innerHTML = Array.from({ length: 16 }, (_, i) => {
      const size = 8 + ((i * 7) % 22);
      return `<i style="left:${(i * 61) % 97}%;width:${size}px;height:${size}px;animation-duration:${3 + (i % 5) * 0.8}s;animation-delay:${-i * 0.53}s"></i>`;
    }).join("");
    const height = () => bubbles.style.setProperty("--h", contact.offsetHeight * 0.44 + "px");
    height();
    addEventListener("resize", height);
  }
  if (animated) {
    const rise = (prog) => contact.style.setProperty("--rise", ((1 - gsap.parseEase("power2.out")(prog)) * contact.offsetHeight * 0.36).toFixed(1) + "px");
    ST.create({ trigger: contact, start: "top 85%", end: "top 15%", onUpdate: (s) => rise(s.progress), onRefresh: (s) => rise(s.progress) });
  }

  if (ST) {
    addEventListener("load", () => ST.refresh());
    if (document.fonts) document.fonts.ready.then(() => ST.refresh());
  }
})();
