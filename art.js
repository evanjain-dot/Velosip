/* All artwork is drawn here in SVG. Colours come from CSS variables in styles.css. */
(function () {
  "use strict";

  const svg = (box, body, cls = "") =>
    `<svg viewBox="${box}" class="${cls}" aria-hidden="true" focusable="false">${body}</svg>`;
  const c = (name) => `style="fill:var(--${name})"`;
  const s = (name, w) => `style="fill:none;stroke:var(--${name});stroke-width:${w};stroke-linecap:round"`;
  const ring = (n, fn) => Array.from({ length: n }, (_, i) => fn((i * 360) / n, i)).join("");
  const shine = '<ellipse cx="36" cy="36" rx="7" ry="11" transform="rotate(35 36 36)" style="fill:var(--white);opacity:.45"/>';
  const drupelets = (colour, dark) =>
    [[50,30],[34,38],[66,38],[50,46],[28,54],[72,54],[40,60],[60,60],[50,73],[33,70],[67,70]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12.5" style="fill:var(--${colour});stroke:var(--${dark});stroke-width:2"/><circle cx="${x - 4}" cy="${y - 4}" r="3" style="fill:var(--white);opacity:.5"/>`)
      .join("");

  const FRUIT = {
    cherry: `<path d="M38 56Q46 20 70 8M68 62Q60 30 70 8" ${s("leaf", 4)}/>
      <circle cx="33" cy="70" r="22" ${c("cherry")}/><circle cx="70" cy="72" r="21" ${c("cherry-dark")}/>
      <circle cx="26" cy="63" r="5" style="fill:var(--white);opacity:.5"/><circle cx="64" cy="66" r="4" style="fill:var(--white);opacity:.4"/>`,
    lime: `<circle cx="50" cy="50" r="46" ${c("lime-rind")}/><circle cx="50" cy="50" r="39" ${c("lime-pith")}/>
      ${ring(8, (a) => `<path d="M50 47 39 17Q50 12 61 17z" transform="rotate(${a} 50 50)" ${c("lime-flesh")}/>`)}`,
    peach: `<path d="M8 44Q14 92 52 92T94 42Q52 62 8 44z" ${c("peach-skin")}/>
      <path d="M8 44Q52 62 94 42Q88 22 52 24T8 44z" ${c("peach-flesh")}/>
      <ellipse cx="52" cy="41" rx="14" ry="10" ${c("peach-pit")}/>`,
    raspberry: `${drupelets("raspberry", "raspberry-dark")}<path d="M50 24 32 8 48 14 52 2 57 14 72 8z" ${c("leaf")}/>`,
    blueraz: `${drupelets("blueraz", "blueraz-dark")}<path d="M50 24 32 8 48 14 52 2 57 14 72 8z" ${c("lime")}/>`,
    guava: `<circle cx="50" cy="50" r="46" ${c("guava-rind")}/><circle cx="50" cy="50" r="40" ${c("guava-flesh")}/>
      <circle cx="50" cy="50" r="19" ${c("guava-core")}/>
      ${ring(9, (a) => `<ellipse cx="50" cy="28" rx="3" ry="4" transform="rotate(${a} 50 50)" ${c("guava-seed")}/>`)}`,
    pineapple: `<circle cx="50" cy="50" r="44" style="fill:var(--pine-flesh);stroke:var(--pine-rind);stroke-width:8;stroke-dasharray:9 3"/>
      <circle cx="50" cy="50" r="13" style="fill:var(--ink-2);stroke:var(--pine-core);stroke-width:5"/>
      ${ring(12, (a) => `<path d="M50 14v19" transform="rotate(${a} 50 50)" ${s("pine-core", 3)}/>`)}`,
    passion: `<circle cx="50" cy="50" r="46" ${c("passion-rind")}/><circle cx="50" cy="50" r="38" ${c("passion-pith")}/>
      <circle cx="50" cy="50" r="30" ${c("passion-pulp")}/>
      ${[[40,38],[58,36],[66,52],[54,64],[38,60],[33,48],[49,50]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="5.5" ${c("ink-2")}/>`).join("")}`,
    candy: `<path d="M46 66h8l-2 32h-4z" ${c("white")}/>
      <g ${c("candy")}><circle cx="30" cy="46" r="20"/><circle cx="50" cy="28" r="22"/><circle cx="71" cy="45" r="20"/><circle cx="50" cy="54" r="23"/></g>
      <g ${s("white", 3)} opacity=".6"><path d="M24 42q10-14 24-8M50 52q14 6 24-8M42 20q10-8 20 2"/></g>`,
    ice: `<rect x="12" y="12" width="76" height="76" rx="20" style="fill:var(--ice);fill-opacity:.38;stroke:var(--ice);stroke-width:4"/>
      <path d="M24 52V34q0-10 10-10h20" ${s("white", 7)}/><circle cx="68" cy="68" r="6" style="fill:var(--white);opacity:.55"/><circle cx="54" cy="74" r="3" style="fill:var(--white);opacity:.5"/>`,
    droplet: `<path d="M50 6Q82 48 82 66a32 30 0 01-64 0Q18 48 50 6z" ${c("blue-bright")}/>${shine}`
  };

  const fruit = (name) => svg("0 0 100 100", FRUIT[name] || FRUIT.droplet, "art art-" + name);

  /* concept sachet: colours follow the nearest [data-flavour] */
  function sachet(brand, name, concept) {
    const words = name.toUpperCase().split(" ");
    return svg("0 0 140 200", `
      <path d="M10 14l8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8v188l-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8z" ${c("f-a")}/>
      <path d="M10 118q30-26 62-6t58-12v94l-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8z" ${c("f-b")}/>
      <path d="M10 30h120" style="stroke:var(--ink);stroke-width:2;stroke-dasharray:5 4;opacity:.55"/>
      <path d="M84 40 64 80h13l-7 30 27-43H83z" style="fill:var(--white);opacity:.28"/>
      <rect x="18" y="42" width="104" height="104" rx="8" style="fill:var(--ink);opacity:.86"/>
      <text x="70" y="70" text-anchor="middle" class="pack-brand">${brand.toUpperCase()}</text>
      <text x="70" y="98" text-anchor="middle" class="pack-name">${words[0]}</text>
      <text x="70" y="120" text-anchor="middle" class="pack-name pack-accent">${words.slice(1).join(" ")}</text>
      <text x="70" y="138" text-anchor="middle" class="pack-concept">${concept.toUpperCase()}</text>`, "sachet");
  }

  /* line icons for cards */
  const ICON = {
    powder: '<path d="M10 34q14-18 28 0zM18 12h.1M28 8h.1M24 17h.1M31 15h.1"/>',
    sachet: '<path d="M13 8h22v32H13zM13 15h22M26 20l-6 9h8l-6 8"/>',
    splash: '<path d="M24 6q11 14 11 22a11 11 0 01-22 0q0-8 11-22zM6 22l4 3M42 22l-4 3"/>',
    run: '<circle cx="30" cy="9" r="4"/><path d="M14 20l10-5 5 9 9 2M27 20l-6 10 8 6-2 8M21 30l-5 7H8"/>',
    ride: '<circle cx="11" cy="33" r="8"/><circle cx="37" cy="33" r="8"/><path d="M11 33l8-14h12l6 14M19 19l7 14 5-14-2-6h6M15 19h8"/>',
    lift: '<path d="M4 24h40M10 14v20M15 10v28M33 10v28M38 14v20"/>',
    ball: '<circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M12 12q12 12 0 24M36 12q-12 12 0 24"/>'
  };
  const icon = (name) => (ICON[name] ? svg("0 0 48 48", ICON[name], "icon") : "");

  /* the scroll-linked pour scene; motion.js moves the named parts */
  function pourScene(concept) {
    const GLASS = "M92 205h176l-20 196q-2 14-16 14H128q-14 0-16-14z";
    return svg("0 0 360 430", `
      <defs><clipPath id="glassClip"><path d="${GLASS}"/></clipPath>
        ${["magenta", "purple", "blue"].map((n) => `<radialGradient id="g-${n}"><stop offset=".35" style="stop-color:var(--${n})"/><stop offset="1" style="stop-color:var(--${n});stop-opacity:0"/></radialGradient>`).join("")}</defs>
      <g id="pGlass">
        <g clip-path="url(#glassClip)">
          <path id="pWater" d="M60 262q30-10 60 0t60 0 60 0 60 0 60 0V430H60z" style="fill:var(--ice);opacity:.28"/>
          <g id="pBloom">
            <path d="M60 262q30-10 60 0t60 0 60 0 60 0 60 0V430H60z" style="fill:var(--magenta)" opacity="0"/>
            <circle cx="180" cy="285" r="1" fill="url(#g-magenta)"/>
            <circle cx="140" cy="350" r="1" fill="url(#g-purple)"/>
            <circle cx="225" cy="370" r="1" fill="url(#g-blue)"/>
            <circle cx="195" cy="325" r="1" fill="url(#g-magenta)"/>
          </g>
        </g>
        <path d="${GLASS}" style="fill:none;stroke:var(--white);stroke-width:5;stroke-linejoin:round"/>
        <path d="M118 232l13 150" style="stroke:var(--white);stroke-width:7;stroke-linecap:round;opacity:.35"/>
      </g>
      <g id="pPowder" style="fill:var(--powder)">${'<circle r="3"/>'.repeat(44)}</g>
      <g id="pSachet" data-flavour="cherry">
        <g id="pBody">
          <path d="M-46 0h92v126l-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-2 6z" style="fill:var(--magenta)"/>
          <path d="M-46 84q24-20 48-4t44-8v54l-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-2 6z" style="fill:var(--purple)"/>
          <rect x="-36" y="20" width="72" height="56" rx="6" style="fill:var(--ink);opacity:.88"/>
          <text y="46" text-anchor="middle" class="pack-name">VELOSIP</text>
          <text y="66" text-anchor="middle" class="pack-concept">${concept.toUpperCase()}</text>
        </g>
        <path id="pStrip" d="M-46 1v-20l6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5 8-5V1z" style="fill:var(--lime)"/>
      </g>`, "pour-svg");
  }

  window.ART = { fruit, sachet, icon, pourScene };
})();
