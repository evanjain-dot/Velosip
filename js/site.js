/* Text binding, WhatsApp links, logo fallback, menu, social links and off-screen pausing. */
(function () {
  "use strict";

  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const C = typeof CONTENT !== "undefined" ? CONTENT : null;

  /* logo: if the file is missing, set the name in heavy italic type */
  $$("[data-logo]").forEach((img) => {
    const fallback = () => {
      const text = document.createElement("span");
      text.className = "logo-text";
      text.textContent = img.alt;
      img.replaceWith(text);
    };
    if (C && C.brand.logo && img.getAttribute("src") !== C.brand.logo) img.src = C.brand.logo;
    if (img.complete && !img.naturalWidth) fallback();
    else img.addEventListener("error", fallback, { once: true });
  });

  /* mobile menu */
  const burger = $(".burger");
  const menu = $("#menu");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", open);
    menu.hidden = !open;
  };
  burger.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target.closest("a, .chip")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) { setMenu(false); burger.focus(); }
  });
  document.addEventListener("pointerdown", (e) => { if (!menu.hidden && !e.target.closest(".bar")) setMenu(false); });

  /* strip: a second copy makes the loop seamless */
  const list = $(".strip ul");
  const copy = list.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");

  /* pause looping animation off screen and in hidden tabs */
  const seen = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("offscreen", !e.isIntersecting)));
  $$(".hero, .strip, .steps").forEach((el) => seen.observe(el));
  document.addEventListener("visibilitychange", () => document.documentElement.classList.toggle("tab-hidden", document.hidden));

  if (!C) { list.after(copy); return; } /* the static HTML stays as it is */

  /* text */
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), C);
  const bind = (root) => $$("[data-t]", root).forEach((el) => {
    const v = get(el.dataset.t);
    if (typeof v === "string") el.textContent = v;
  });
  bind(document);
  bind(copy);
  list.after(copy);

  /* order buttons */
  if (typeof ORDER !== "undefined") {
    const number = String(ORDER.number || "").replace(/\D/g, "");
    $$("[data-order-label]").forEach((el) => { el.textContent = ORDER.label; });
    $$("[data-wa]").forEach((a) => {
      const flavour = a.dataset.waFlavour;
      const message = flavour ? ORDER.message.replace(/\.?$/, " " + flavour + ".") : ORDER.message;
      if (ORDER.mode === "website" && /^https?:\/\//i.test(ORDER.url)) a.href = ORDER.url;
      else if (number) a.href = "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
    });
  }

  /* social links */
  if (typeof SOCIAL !== "undefined") {
    const names = { instagram: "Instagram", linkedin: "LinkedIn", x: "X", youtube: "YouTube" };
    const box = $("#social");
    Object.entries(SOCIAL).forEach(([key, url]) => {
      if (!/^https?:\/\//i.test(url)) return;
      const a = Object.assign(document.createElement("a"), { href: url, target: "_blank", rel: "noopener", textContent: names[key] || key });
      box.appendChild(a);
    });
    box.hidden = !box.children.length;
  }
})();
