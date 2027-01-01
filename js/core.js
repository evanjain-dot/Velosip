/* Content binding, order button, social links, flavour markup and shared helpers. */
(function () {
  "use strict";

  const doc = document.documentElement;
  const C = typeof CONTENT !== "undefined" ? CONTENT : null;
  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const conn = navigator.connection || {};
  const VS = (window.VS = {
    reduced: reducedQuery.matches,
    lite: !!conn.saveData || (navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4
  });
  if (reducedQuery.addEventListener) reducedQuery.addEventListener("change", () => location.reload());
  doc.classList.toggle("reduced", VS.reduced);
  doc.classList.toggle("lite", VS.lite);

  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const esc = (v) => String(v).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  Object.assign(VS, { $, $$ });

  /* ---------- one animation loop; things only run while on screen and the tab is visible ---------- */
  const loops = [];
  let raf = 0, last = 0;
  function frame(t) {
    raf = 0;
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
    last = t;
    loops.forEach((l) => l.on && l.fn(t / 1000, dt));
    wake();
  }
  function wake() {
    if (!raf && !document.hidden && loops.some((l) => l.on)) raf = requestAnimationFrame(frame);
  }
  VS.loop = function (el, fn) {
    const item = { fn, on: false };
    loops.push(item);
    new IntersectionObserver((es) => {
      item.on = es[es.length - 1].isIntersecting;
      wake();
    }).observe(el);
  };
  document.addEventListener("visibilitychange", () => {
    doc.classList.toggle("tab-hidden", document.hidden);
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else wake();
  });
  /* pause CSS animations in sections that are off screen */
  const vis = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("offscreen", !e.isIntersecting)));
  $$(".hero, .lab, .contact").forEach((el) => vis.observe(el));

  if (!C || !window.ART) return; /* the static HTML stays as it is */

  /* ---------- text ---------- */
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), C);
  $$("[data-t]").forEach((el) => {
    const v = get(el.dataset.t);
    if (typeof v !== "string") return;
    el.textContent = v;
    el.classList.toggle("ph", /^\[.*\]$/.test(v) || (el.classList.contains("ph") && !v));
  });

  /* ---------- logo ---------- */
  if (C.brand.logo) {
    const img = new Image();
    img.alt = C.brand.name;
    img.className = "logo-img";
    img.onload = () => $("#wordmark").replaceChildren(img);
    img.src = C.brand.logo;
  }

  /* ---------- order button ---------- */
  if (typeof ORDER !== "undefined") {
    const number = String(ORDER.number || "").replace(/\D/g, "");
    let href = "";
    if (ORDER.mode === "website") {
      if (/^https?:\/\//i.test(ORDER.url || "")) href = ORDER.url;
    } else if (number) {
      href = "https://wa.me/" + number + "?text=" + encodeURIComponent(ORDER.message || "");
    }
    $$("[data-order]").forEach((wrap, i) => {
      const cls = $(".btn", wrap).className;
      if (href) {
        wrap.innerHTML = `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener"><span class="btn-label">${esc(ORDER.label)}</span></a>`;
      } else {
        wrap.innerHTML = `<button type="button" class="${cls}" aria-disabled="true" aria-describedby="orderNote${i}"><span class="btn-label">${esc(ORDER.label)}</span></button>
          <p class="order-note" id="orderNote${i}">${esc(C.order.comingSoon)}</p>`;
      }
    });
  }

  /* ---------- social links ---------- */
  if (typeof SOCIAL !== "undefined") {
    const names = { instagram: "Instagram", linkedin: "LinkedIn", x: "X", youtube: "YouTube" };
    const links = Object.entries(SOCIAL).filter(([, url]) => /^https?:\/\//i.test(url));
    const list = $("#social");
    list.innerHTML = links.map(([k, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(names[k] || k)}</a></li>`).join("");
    list.hidden = !links.length;
  }

  /* ---------- card art ---------- */
  $$(".card[data-art]").forEach((card) => card.insertAdjacentHTML("afterbegin", ART.icon(card.dataset.art)));

  /* ---------- flavour lab markup ---------- */
  const F = C.flavours;
  $("#labBody").innerHTML = `
    <div class="picker" role="group" aria-label="${esc(C.ui.chooseFlavour)}">
      ${F.map((f, i) => `<button type="button" class="chip" data-flavour="${esc(f.id)}" data-i="${i}" aria-pressed="${i === 0}"><span>${esc(f.name)}</span></button>`).join("")}
    </div>
    <div class="stage">
      <div class="burst" aria-hidden="true"></div>
      <div class="pack"><div class="pack-art"></div><span class="tag">${esc(C.ui.concept)} artwork</span></div>
      <div class="stage-info" aria-live="polite">
        <h3 class="stage-name"></h3>
        <p class="stage-notes"></p>
        <span class="tag tag-dev">${esc(C.ui.inDevelopment)}</span>
      </div>
    </div>`;

  VS.showFlavour = function (i) {
    const f = F[i];
    const lab = $("#flavours");
    lab.dataset.flavour = f.id;
    $(".wave-lab").dataset.flavour = f.id;
    $$(".chip").forEach((b, n) => b.setAttribute("aria-pressed", n === i));
    $(".pack-art").dataset.flavour = f.id;
    $(".pack-art").innerHTML = ART.sachet(C.brand.name, f.name, C.ui.concept);
    $(".stage-name").textContent = f.name;
    $(".stage-notes").textContent = f.notes;
    const kinds = f.art && f.art.length ? f.art : ["droplet"];
    const count = VS.lite ? 6 : 8;
    $(".burst").innerHTML = Array.from({ length: count }, (_, n) =>
      `<div class="bit" style="--n:${n}"><div class="bob">${ART.fruit(n % 4 === 3 ? "droplet" : kinds[n % kinds.length])}</div></div>`
    ).join("");
  };
  VS.showFlavour(0);
})();
