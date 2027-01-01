/* Hero: spring-based liquid surface on canvas 2D, speed streaks, droplets, floating ice and fruit. */
(function () {
  "use strict";
  const VS = window.VS;
  const hero = document.getElementById("top");
  const canvas = document.getElementById("heroCanvas");
  const ctx = canvas && canvas.getContext("2d");
  const pool = document.getElementById("heroPool");
  const layer = document.getElementById("floaters");
  if (!VS || !ctx) return;
  hero.classList.add("live");

  const css = getComputedStyle(document.documentElement);
  const v = (name) => css.getPropertyValue("--" + name).trim();
  const COL = { top: v("magenta"), mid: v("purple"), deep: v("hero-deep"), back: v("hero-back"), blue: v("blue"), white: v("white"), lime: v("lime"), cyan: v("blue-bright") };

  let W = 0, H = 0, base = 0, N = 0, step = 1, time = 0;
  let h, vel, fill;
  const drops = [], streaks = [], floaters = [];
  const pointer = { x: -1, y: -1 };

  function resize() {
    const r = hero.getBoundingClientRect();
    W = r.width;
    H = r.height;
    const dpr = Math.min(window.devicePixelRatio || 1, VS.lite ? 1.25 : 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    base = pool.getBoundingClientRect().top - r.top + Math.max(70, pool.offsetHeight * 0.42);
    N = Math.max(24, Math.min(VS.lite ? 56 : 120, Math.round(W / (VS.lite ? 14 : 9))));
    step = W / (N - 1);
    h = new Float32Array(N);
    vel = new Float32Array(N);
    fill = ctx.createLinearGradient(0, base - 30, 0, H);
    fill.addColorStop(0, COL.top);
    fill.addColorStop(0.35, COL.mid);
    fill.addColorStop(1, COL.deep);

    streaks.length = 0;
    const n = VS.lite ? 10 : 24;
    for (let i = 0; i < n; i++) {
      streaks.push({ x: Math.random() * W, y: Math.random() * base, len: 40 + Math.random() * 150, sp: 420 + Math.random() * 800, w: 1 + Math.random() * 3, c: [COL.top, COL.cyan, COL.lime, COL.white][i % 4], a: 0.12 + Math.random() * 0.3 });
    }
    makeFloaters();
  }

  function makeFloaters() {
    const kinds = ["ice", "cherry", "lime", "ice", "peach", "pineapple", "raspberry"].slice(0, VS.lite ? 5 : 7);
    layer.innerHTML = "";
    floaters.length = 0;
    const size = Math.max(46, Math.min(104, W * 0.13));
    kinds.forEach((kind, i) => {
      const el = document.createElement("div");
      el.className = "floater";
      const s = size * (kind === "ice" ? 1.08 : 0.9 + (i % 3) * 0.08);
      el.style.width = el.style.height = s + "px";
      el.innerHTML = window.ART.fruit(kind);
      layer.appendChild(el);
      floaters.push({ el, s, x: ((i + 0.5) / kinds.length) * W, vx: 0, dir: i % 2 ? 1 : -1, ph: i * 1.7 });
    });
  }

  /* height of the visible surface at x */
  function swell(x, t) {
    return Math.sin(x * 0.016 + t * 1.7) * 6 + Math.sin(x * 0.037 - t * 2.4) * 3.5;
  }
  function surface(x, t) {
    const f = Math.max(0, Math.min(N - 1.001, x / step));
    const i = f | 0;
    return base + h[i] + (h[i + 1] - h[i]) * (f - i) + swell(x, t);
  }

  function disturb(x, force, radius = 3) {
    const c = Math.round(x / step);
    for (let i = -radius; i <= radius; i++) {
      const k = c + i;
      if (k >= 0 && k < N) vel[k] += force * (1 - Math.abs(i) / (radius + 1));
    }
  }

  function splash(x, y, count) {
    for (let i = 0; i < count && drops.length < (VS.lite ? 40 : 110); i++) {
      drops.push({ x, y, vx: (Math.random() - 0.5) * 320, vy: -150 - Math.random() * 380, r: 2 + Math.random() * 4.5, c: [COL.top, COL.cyan, COL.white, COL.lime][i % 4] });
    }
  }

  function move(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    const x = clientX - r.left, y = clientY - r.top;
    if (pointer.x >= 0) {
      const dx = x - pointer.x, dy = y - pointer.y;
      const near = Math.abs(y - base) < 120;
      const speed = Math.min(40, Math.hypot(dx, dy));
      disturb(x, speed * (near ? 7 : 2) * (dy < 0 ? -1 : 1));
      if (near && speed > 22) splash(x, surface(x, time), 2);
      floaters.forEach((f) => { if (Math.abs(f.x - x) < f.s && Math.abs(y - base) < 130) f.vx += dx * 2.2; });
    }
    pointer.x = x;
    pointer.y = y;
  }
  function press(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    const x = clientX - r.left;
    pointer.x = x;
    pointer.y = clientY - r.top;
    disturb(x, 420, 4);
    splash(x, surface(x, time), VS.lite ? 8 : 16);
  }

  if (!VS.reduced) {
    hero.addEventListener("pointerdown", (e) => press(e.clientX, e.clientY), { passive: true });
    hero.addEventListener("pointermove", (e) => { if (e.pointerType !== "touch") move(e.clientX, e.clientY); }, { passive: true });
    /* touch events keep arriving while the page scrolls, so the water follows the finger */
    hero.addEventListener("touchmove", (e) => move(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    const reset = () => { pointer.x = -1; };
    hero.addEventListener("pointerleave", reset);
    hero.addEventListener("touchend", reset, { passive: true });
  }

  function physics(dt) {
    const k = dt * 60;
    for (let i = 0; i < N; i++) {
      const left = h[i > 0 ? i - 1 : i], right = h[i < N - 1 ? i + 1 : i];
      vel[i] += ((left + right - 2 * h[i]) * 0.22 - h[i] * 0.018) * 60 * k;
      vel[i] *= Math.pow(0.965, k);
    }
    for (let i = 0; i < N; i++) h[i] = Math.max(-70, Math.min(70, h[i] + vel[i] * dt));
  }

  function wavePath(offset, amp, freq, speed, t, live) {
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let i = 0; i < N; i++) {
      const x = i * step;
      const y = base + offset + Math.sin(x * freq + t * speed) * amp + (live ? h[i] * live : 0) + (live === 1 ? swell(x, t) : 0);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
  }

  function draw(t, dt) {
    ctx.clearRect(0, 0, W, H);

    ctx.lineCap = "round";
    for (const s of streaks) {
      s.x -= s.sp * dt;
      if (s.x + s.len < 0) { s.x = W + Math.random() * 120; s.y = Math.random() * base; }
      ctx.globalAlpha = s.a;
      ctx.strokeStyle = s.c;
      ctx.lineWidth = s.w;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x + s.len, s.y - s.len * 0.12);
      ctx.stroke();
    }

    ctx.globalAlpha = 0.75;
    ctx.fillStyle = COL.back;
    wavePath(-20, 13, 0.018, -1.3, t, 0.5);
    ctx.fill();

    ctx.globalAlpha = 1;
    ctx.fillStyle = fill;
    wavePath(0, 0, 0, 0, t, 1);
    ctx.fill();
    ctx.strokeStyle = COL.white;
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i < N; i++) {
      const x = i * step, y = base + h[i] + swell(x, t);
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();

    ctx.globalAlpha = 0.5;
    ctx.fillStyle = COL.blue;
    wavePath(46, 12, 0.022, 1.9, t, 0);
    ctx.fill();

    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.vy += 900 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (d.y > base + 20 && d.vy > 0) { disturb(d.x, 14, 1); drops.splice(i, 1); continue; }
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = d.c;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, 6.2832);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    for (const f of floaters) {
      f.vx *= Math.pow(0.95, dt * 60);
      f.x += (f.vx + f.dir * 7) * dt;
      if (f.x < f.s / 2) { f.x = f.s / 2; f.dir = 1; f.vx = Math.abs(f.vx); }
      if (f.x > W - f.s / 2) { f.x = W - f.s / 2; f.dir = -1; f.vx = -Math.abs(f.vx); }
      const y = surface(f.x, t);
      const tilt = Math.atan2(surface(f.x + 16, t) - surface(f.x - 16, t), 32) * 57.3 + Math.sin(t * 1.4 + f.ph) * 9;
      f.el.style.transform = `translate3d(${(f.x - f.s / 2).toFixed(1)}px,${(y - f.s * 0.6).toFixed(1)}px,0) rotate(${tilt.toFixed(1)}deg)`;
    }
  }

  /* drop to the lighter effect if this device cannot keep up */
  let slow = 0, frames = 0;
  function tick(t, dt) {
    time = t;
    if (!VS.lite && frames < 240) {
      frames++;
      if (dt > 0.026) slow++;
      if (frames === 240 && slow > 90) {
        VS.lite = true;
        document.documentElement.classList.add("lite");
        resize();
      }
    }
    physics(dt);
    draw(t, dt);
  }

  resize();
  draw(0, 0);
  let lastW = W, lastH = H, timer;
  new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const r = hero.getBoundingClientRect();
      if (Math.abs(r.width - lastW) < 1 && Math.abs(r.height - lastH) < 1) return;
      resize();
      lastW = W; lastH = H;
      draw(time, 0);
    }, 120);
  }).observe(hero);
  if (document.fonts) document.fonts.ready.then(() => { resize(); draw(time, 0); });

  if (!VS.reduced) {
    VS.loop(hero, tick);
    setTimeout(() => disturb(W * 0.7, 380, 5), 1100);
  }
})();
