/* Immersive studio layer.
 * - Full-bleed preview with a floating, collapsible side panel.
 * - The demo page's own interactions (gallery, options, origins, steps, sticky bar).
 * - X-ray mode: outlines every [data-anatomy] block and explains what it is.
 * Works on top of index.html without touching its state: it only reads the
 * rendered #preview and re-applies itself whenever the preview re-renders.
 */
(() => {
  const anatomy = window.AtlasDemo?.anatomy || {};
  const $ = s => document.querySelector(s);
  const preview = $("#preview"), viewport = $("#viewport"), studio = $("#studio");
  if (!preview || !viewport || !studio) return;

  let xray = null;          // null = follow the route default
  let current = null;       // selected anatomy key
  let listOpen = false;

  const css = `
@media (min-width:1100px){
  #studio .workspace{width:calc(100vw - 56px);margin-inline:calc(50% - 50vw + 20px);grid-template-columns:minmax(0,1fr) 340px;transition:grid-template-columns .35s}
  #studio.rail-off .workspace{grid-template-columns:minmax(0,1fr) 0}
  #studio .workspace>.rail{position:sticky;top:calc(var(--bar-height,78px) + 8px);max-height:calc(100dvh - var(--bar-height,78px) - 24px);overflow:auto;transition:opacity .3s}
  #studio.rail-off .workspace>.rail{opacity:0;pointer-events:none;overflow:hidden}
  #studio #viewport{max-height:calc(100dvh - var(--bar-height,78px) - 120px);min-height:62dvh}
}
#siteSwitch{display:none}
.imm-tools{display:flex;gap:6px;flex-wrap:wrap}
.imm-tools .chip[aria-pressed=true]{background:var(--accent-soft,#e9edff);color:var(--accent-text,#2f49d1);border-color:var(--accent,#4262ff)}
.stage{position:sticky}
#preview.xray [data-anatomy]{outline:1px dashed color-mix(in srgb,var(--accent,#4262ff) 60%,transparent);outline-offset:-1px;cursor:help}
#preview.xray [data-anatomy]:not(.gallery,.stickybar){position:relative}
#preview.xray [data-anatomy]::before{content:attr(data-ax);position:absolute;left:4px;top:4px;z-index:9;pointer-events:none;
  font:600 11px/1.4 system-ui,sans-serif;letter-spacing:.02em;color:#fff;background:#4262ff;padding:2px 7px;border-radius:6px;white-space:nowrap;opacity:.85}
#preview.xray .ax-hot{outline:2px solid #4262ff;outline-offset:-2px;box-shadow:inset 0 0 0 9999px #4262ff14}
#preview.xray .ax-hot::before{opacity:1}
#preview.xray .ax-on{outline:3px solid #4262ff;outline-offset:-3px;box-shadow:inset 0 0 0 9999px #4262ff1f}
#preview.xray .ax-on::before{opacity:1;font-size:12px}
.ax-card{margin:0 0 12px;
  background:var(--surface);color:var(--ink);padding:16px 18px;border:1px solid var(--line);border-radius:var(--r-l,16px);
  box-shadow:var(--shadow-2,0 10px 28px -8px #0003),inset 0 3px var(--mark,#ffd02f);
  font-size:14px;line-height:1.6;display:grid;gap:8px}
.ax-card[hidden]{display:none}
.ax-card .ax-k{font:600 12px/1 var(--font-body);color:var(--accent-text,#2f49d1);letter-spacing:.06em}
.ax-card h4{font-size:20px;margin:0}
.ax-card h4 small{font:400 12px var(--font-body);color:var(--dim);margin-left:8px}
.ax-card p{margin:0;color:var(--dim)}
.ax-card b{color:var(--ink)}
.ax-card .ax-nav{display:flex;gap:6px;justify-content:space-between;align-items:center;margin-top:4px}
.ax-card button{font:inherit;font-size:12px;color:var(--ink);background:var(--surface);border:1px solid var(--line-strong);border-radius:999px;padding:5px 12px;cursor:pointer;transition:border-color .16s,color .16s,background .16s}
.ax-card button:hover{border-color:var(--accent,#4262ff);color:var(--accent-text,#2f49d1)}
.ax-list{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:4px}
.ax-list button{text-align:left;border-radius:8px;padding:5px 8px}
.ax-list button[aria-current=true]{background:var(--accent,#4262ff);border-color:var(--accent,#4262ff);color:var(--accent-ink,#fff)}
.ax-hint{color:var(--dim);font-size:12px}
.stage>.ax-card{position:absolute;right:24px;bottom:24px;z-index:8;width:min(360px,calc(100% - 48px));max-height:calc(100% - 140px);overflow:auto;margin:0}
.stage>.ax-card .ax-list,.stage>.ax-card .ax-hint{display:none}
@media (max-width:700px){.ax-card{padding:12px;font-size:13px}}
`;
  document.head.append(Object.assign(document.createElement("style"), { textContent: css }));

  // ---------- toolbar ----------
  const toolbar = $("#studio .stage .rowline .line");
  const tools = document.createElement("div");
  tools.className = "imm-tools";
  tools.innerHTML = `<button class="chip" id="xrayBtn" type="button">X 光：看結構</button><button class="chip" id="railBtn" type="button">收合面板 ⟩</button>`;
  toolbar?.prepend(tools);
  const card = document.createElement("div");
  card.className = "ax-card"; card.hidden = true; card.setAttribute("aria-live", "polite");
  // The card lives at the top of the visible side panel; it floats over the stage only when the panel is collapsed.
  function placeCard() {
    const rail = [...document.querySelectorAll("#studio .workspace>.rail")].find(r => !r.hidden);
    const home = studio.classList.contains("rail-off") || !rail ? $("#studio .stage") : rail;
    if (card.parentElement !== home) home.prepend(card);
    else if (home.firstElementChild !== card && home !== $("#studio .stage")) home.prepend(card);
  }

  const route = () => location.hash.slice(1);
  const isOn = () => xray ?? route() === "dna";
  const keys = () => [...preview.querySelectorAll("[data-anatomy]")].map(el => el.dataset.anatomy);

  function decorate() {
    const list = keys();
    preview.querySelectorAll("[data-anatomy]").forEach(el => {
      const info = anatomy[el.dataset.anatomy];
      el.dataset.ax = String(list.indexOf(el.dataset.anatomy) + 1).padStart(2, "0") + "　" + (info ? info[0] : el.dataset.anatomy);
    });
    placeCard();
    preview.classList.toggle("xray", isOn());
    $("#xrayBtn").setAttribute("aria-pressed", String(isOn()));
    if (isOn()) select(current && list.includes(current) ? current : list[0], false);
    else card.hidden = true;
  }

  function select(key, scroll = true) {
    current = key;
    const list = keys(), i = list.indexOf(key), info = anatomy[key];
    preview.querySelectorAll(".ax-on").forEach(el => el.classList.remove("ax-on"));
    const el = preview.querySelector(`[data-anatomy="${key}"]`);
    el?.classList.add("ax-on");
    if (scroll && el) {
      const top = el.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop - 30;
      viewport.scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
    }
    if (!info) { card.hidden = true; return; }
    card.hidden = false;
    card.innerHTML = `<div class="ax-k">元素 ${String(i + 1).padStart(2, "0")} / ${list.length}　·　PAGE ANATOMY</div>
      <h4>${info[0]}<small>${info[1]}</small></h4>
      <p><b>作用　</b>${info[2]}</p><p><b>設計重點　</b>${info[3]}</p>
      <div class="ax-nav"><button type="button" data-ax-go="-1">← 上一個</button>
        <button type="button" data-ax-list>${listOpen ? "收起清單" : "全部 " + list.length + " 個元素"}</button>
        <button type="button" data-ax-go="1">下一個 →</button></div>
      ${listOpen ? `<div class="ax-list">${list.map((k, j) => `<button type="button" data-ax-pick="${k}" aria-current="${k === key}">${String(j + 1).padStart(2, "0")} ${anatomy[k]?.[0] || k}</button>`).join("")}</div>` : `<div class="ax-hint">在示範頁上移動滑鼠找元素，點一下看說明。</div>`}`;
  }

  card.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const list = keys();
    if (b.dataset.axGo) select(list[(list.indexOf(current) + +b.dataset.axGo + list.length) % list.length]);
    else if (b.hasAttribute("data-ax-list")) { listOpen = !listOpen; select(current, false); }
    else if (b.dataset.axPick) select(b.dataset.axPick);
  });
  $("#xrayBtn").addEventListener("click", () => { xray = !isOn(); decorate(); });
  $("#railBtn").addEventListener("click", () => {
    const off = studio.classList.toggle("rail-off");
    $("#railBtn").textContent = off ? "⟨ 打開面板" : "收合面板 ⟩";
    placeCard();
  });

  // ---------- demo page interactions + X-ray picking ----------
  function interact(e) {
    const t = e.target;
    const thumb = t.closest("[data-thumb]");
    if (thumb) {
      const main = preview.querySelector("[data-gallery-main]");
      if (main) { main.style.opacity = 0; setTimeout(() => { main.src = thumb.dataset.thumb; main.style.opacity = 1; }, 120); }
      thumb.parentElement.querySelectorAll("[data-thumb]").forEach(b => b.setAttribute("aria-pressed", String(b === thumb)));
    }
    const choice = t.closest("[data-choice]");
    if (choice) {
      choice.closest("[data-group]").querySelectorAll("[data-choice]").forEach(b => b.setAttribute("aria-pressed", String(b === choice)));
      if (choice.dataset.price) preview.querySelectorAll("[data-price-out]").forEach(o => { o.textContent = choice.dataset.price; });
    }
    const qty = t.closest("[data-qty]");
    if (qty) {
      const out = preview.querySelector("[data-qty-out]");
      out.textContent = Math.max(1, Math.min(9, +out.textContent + +qty.dataset.qty));
    }
    const tab = t.closest("[data-step-tab]");
    if (tab) setActive("[data-step-tab]", "[data-step-panel]", tab.dataset.stepTab, tab);
    const origin = t.closest("[data-origin]");
    if (origin) showOrigin(origin);
  }
  function setActive(tabSel, panelSel, idx, tab) {
    preview.querySelectorAll(tabSel).forEach(b => b.setAttribute("aria-pressed", String(b === tab)));
    preview.querySelectorAll(panelSel).forEach(p => p.classList.toggle("on", p.matches(`[${panelSel.slice(1, -1)}="${idx}"]`)));
  }
  function showOrigin(li) {
    const i = li.dataset.origin;
    preview.querySelectorAll("[data-origin]").forEach(x => x.classList.toggle("on", x === li));
    preview.querySelectorAll("[data-origin-panel]").forEach(p => p.classList.toggle("on", p.dataset.originPanel === i));
  }
  preview.addEventListener("click", e => {
    interact(e);
    if (e.target.closest("a")) e.preventDefault();
    if (!isOn()) return;
    const el = e.target.closest("[data-anatomy]");
    if (el) { e.stopPropagation(); select(el.dataset.anatomy, false); }
  }, true);
  preview.addEventListener("mouseover", e => {
    const li = e.target.closest("[data-origin]");
    if (li) showOrigin(li);
    if (!isOn()) return;
    const el = e.target.closest("[data-anatomy]");
    preview.querySelectorAll(".ax-hot").forEach(x => x !== el && x.classList.remove("ax-hot"));
    el?.classList.add("ax-hot");
  });
  preview.addEventListener("mouseleave", () => preview.querySelectorAll(".ax-hot").forEach(x => x.classList.remove("ax-hot")));

  // Sticky add-to-cart appears once the buy box scrolls out of view.
  viewport.addEventListener("scroll", () => {
    const buy = preview.querySelector("#buy"), bar = preview.querySelector(".stickybar");
    if (!buy || !bar) return;
    bar.classList.toggle("show", buy.getBoundingClientRect().bottom < viewport.getBoundingClientRect().top + 40);
  }, { passive: true });

  new MutationObserver(decorate).observe(preview, { childList: true });
  window.addEventListener("hashchange", () => { xray = null; decorate(); });
  decorate();
})();
