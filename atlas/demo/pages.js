/* Realistic demo pages for the Atlas studio (DNA / Color / Design system).
 * Fictional brands only. Every colour comes from the role tokens set by design():
 * --bg-demo --surface --text --muted --border --primary --onPrimary --secondary
 * --onSecondary --accent --success --warning --error --info, plus --gap --radius
 * --shadow --speed --title-font --weight --body-font.
 *
 * Components may reference only `h` and each other: bundle() exports them with
 * Function#toString into a React project where h = React.createElement.
 */
(() => {
  let h;

  function Button({ text, href, ghost, inverse, part }) {
    const cls = "action" + (ghost ? " ghost" : "") + (inverse ? " inverse" : "");
    return h("a", { className: cls, "data-part": part || (ghost ? "border" : "primary"), href }, text);
  }
  function Badge({ text, tone }) {
    return h("span", { className: "badge " + tone, "data-part": tone }, text);
  }
  function Notice({ text }) {
    return h("div", { className: "notice", "data-part": "secondary" }, h("span", { "data-part": "accent" }, "●"), " " + text);
  }
  function Nav({ site, page, thumb }) {
    return h("header", { className: "nav", "data-part": "border" },
      h("b", { className: "brandname" }, h("i", { "data-part": "primary" }), site.brand),
      h("nav", {}, ...page.nav.map((x, i) => h("span", { key: i }, x))),
      h("div", { className: "navcta" }, page.login ? h("span", { className: "login" }, page.login) : null,
        h(Button, { text: page.cta, href: thumb ? undefined : "#band" })));
  }
  function Photo({ src, card }) {
    return h("div", { className: "photo" },
      h("img", { src, alt: "", loading: "lazy" }),
      card ? h("div", { className: "float", "data-part": "surface" },
        h("small", { "data-part": "muted" }, card[0]), h("strong", {}, card[1]), h(Badge, { text: card[2], tone: "warning" })) : null);
  }
  function Covers({ works }) {
    return h("div", { className: "covers" }, ...works.slice(0, 3).map((w, i) =>
      h("div", { key: i, className: "cover c" + i }, h("small", {}, w[1]), h("strong", {}, w[0]), h("span", {}, w[2]))));
  }
  function Dashboard({ data }) {
    const pts = data.chart.map((v, i) => (i * 100 / (data.chart.length - 1)).toFixed(1) + "," + (100 - v)).join(" L");
    return h("div", { className: "dash", "data-part": "surface" },
      h("aside", { className: "side" }, h("b", {}, "▦"), ...data.menu.map((m, i) => h("span", { key: i, className: i === 1 ? "on" : "", "data-part": i === 1 ? "secondary" : undefined }, m))),
      h("div", { className: "dmain" },
        h("div", { className: "dhead" }, h("strong", {}, data.title), h(Badge, { text: "進行中", tone: "info" })),
        h("div", { className: "kpis" }, ...data.kpis.map((k, i) => h("div", { key: i, className: "kpi" }, h("small", { "data-part": "muted" }, k[0]), h("strong", {}, k[1]), h(Badge, { text: k[2], tone: k[3] })))),
        h("div", { className: "dgrid" },
          h("div", { className: "chartbox" }, h("small", { "data-part": "muted" }, "本月完成任務"),
            h("svg", { viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": true },
              h("path", { d: "M" + pts + " L100,100 L0,100Z", className: "area" }),
              h("path", { d: "M" + pts, className: "line", "data-part": "primary" }))),
          h("div", { className: "ring" },
            h("svg", { viewBox: "0 0 36 36", "aria-hidden": true },
              h("circle", { cx: 18, cy: 18, r: 15.9, className: "track" }),
              h("circle", { cx: 18, cy: 18, r: 15.9, className: "fill", "data-part": "accent", "stroke-dasharray": data.ring + " 100" })),
            h("strong", {}, data.ring + "%"), h("small", { "data-part": "muted" }, "里程碑達成"))),
        h("div", { className: "tasks" }, ...data.tasks.map((t, i) => h("div", { key: i, className: "task" }, h("span", {}, t[0]), h(Badge, { text: t[1], tone: t[2] }))))));
  }
  function Visual({ art, page }) {
    let body;
    if (art === "print") body = h(Covers, { works: page.works ? page.works.items : page.fallbackWorks });
    else if (art === "chart") body = h(Dashboard, { data: page.dash || page.fallbackDash });
    else body = h(Photo, { src: page.photo || "img/color/peaks.webp", card: page.photoCard });
    return h("div", { className: "visual " + art, "data-part": "secondary" }, body);
  }
  function Hero({ site, page, design }) {
    const hero = page.hero;
    return h("section", { className: "hero", "data-part": "bg" },
      h("div", { className: "copy" },
        h("div", { className: "kicker", "data-part": "accent" }, hero.tag),
        h("h1", { className: "headline", "data-part": "text" }, site.title),
        h("p", { className: "description", "data-part": "muted" }, site.desc),
        h("div", { className: "ctas" }, h(Button, { text: hero.primary + " ↗", href: "#band" }), h(Button, { text: hero.secondary, ghost: true })),
        h("p", { className: "proof", "data-part": "muted" }, hero.proof)),
      h(Visual, { art: design.art, page }));
  }
  function Head({ eyebrow, title, desc }) {
    return h("div", { className: "shead" }, h("small", { "data-part": "accent" }, eyebrow), h("h2", { "data-part": "text" }, title), desc ? h("p", { "data-part": "muted" }, desc) : null);
  }
  function Cards({ data }) {
    return h("section", { className: "sec" }, h(Head, data.head),
      h("div", { className: "cards c" + data.items.length }, ...data.items.map((c, i) =>
        h("article", { key: i, className: "tile" + (c[3] ? " wide" : ""), "data-part": "surface" },
          h("span", { className: "icon", "data-part": "secondary" }, c[0]), h("strong", {}, c[1]), h("p", { "data-part": "muted" }, c[2])))));
  }
  function Timeline({ data }) {
    return h("section", { className: "sec" }, h(Head, data.head),
      h("ol", { className: "timeline", "data-part": "border" }, ...data.items.map((t, i) =>
        h("li", { key: i }, h("small", { "data-part": "accent" }, t[0]), h("strong", {}, t[1]), h("p", { "data-part": "muted" }, t[2])))));
  }
  function Sessions({ data }) {
    return h("section", { className: "sec" }, h(Head, data.head),
      h("div", { className: "table", "data-part": "surface" }, ...data.rows.map((r, i) =>
        h("div", { key: i, className: "row", "data-part": "border" },
          h("strong", {}, r[0]), h("span", {}, r[1]), h("span", { "data-part": "muted" }, r[2]), h(Badge, { text: r[3], tone: r[4] }),
          r[4] === "error" ? h("span", { className: "muted" }, "加入候補") : h(Button, { text: "報名", href: "#band" })))));
  }
  function Works({ data }) {
    return h("section", { className: "sec" }, h(Head, data.head),
      h("div", { className: "works" }, ...data.items.map((w, i) =>
        h("figure", { key: i, className: "work" },
          h("div", { className: "cover c" + (i % 4) }, h("small", {}, w[1]), h("strong", {}, w[0])),
          h("figcaption", {}, h("strong", {}, w[0]), h("span", { "data-part": "muted" }, w[1] + " · " + w[2]))))));
  }
  function CaseStudy({ data }) {
    return h("section", { className: "sec case", "data-part": "surface" },
      h("div", {}, h("small", { "data-part": "accent" }, "CASE STUDY"), h("h2", { "data-part": "text" }, data.title), h("p", { "data-part": "muted" }, data.text)),
      h("dl", {}, ...data.facts.flatMap((f, i) => [h("dt", { key: "t" + i, "data-part": "muted" }, f[0]), h("dd", { key: "d" + i }, f[1])])));
  }
  function Logos({ data }) {
    return h("section", { className: "sec logos", "data-part": "border" }, h("small", { "data-part": "muted" }, data.title),
      h("div", {}, ...data.items.map((l, i) => h("b", { key: i }, l))));
  }
  function Stats({ data }) {
    return h("section", { className: "sec stats" }, ...data.map((s, i) =>
      h("div", { key: i }, h("strong", { "data-part": "primary" }, s[0]), h("span", { "data-part": "muted" }, s[1]))));
  }
  function Pricing({ data }) {
    return h("section", { className: "sec" }, h(Head, data.head),
      h("div", { className: "plans" }, ...data.plans.map((p, i) =>
        h("article", { key: i, className: "plan" + (p.best ? " best" : ""), "data-part": p.best ? "primary" : "surface" },
          p.best ? h("span", { className: "ribbon", "data-part": "accent" }, "最多團隊選擇") : null,
          h("small", {}, p.name), h("div", { className: "price" }, h("strong", {}, p.price), h("span", { "data-part": "muted" }, p.unit)),
          h("ul", {}, ...p.items.map((x, j) => h("li", { key: j }, h("i", { "data-part": "success" }, "✓"), x))),
          h(Button, { text: p.cta, ghost: !p.best, href: "#band" })))));
  }
  function Quotes({ data }) {
    return h("section", { className: "sec" }, h(Head, data.head),
      h("div", { className: "quotes" }, ...data.items.map((q, i) =>
        h("blockquote", { key: i, "data-part": "surface" }, h("p", { "data-part": "text" }, "「" + q[0] + "」"),
          h("footer", {}, h("i", { "data-part": "secondary" }, q[1].slice(0, 1)), h("span", { "data-part": "muted" }, q[1]))))));
  }
  function Faq({ data }) {
    return h("section", { className: "sec" }, h(Head, data.head),
      h("div", { className: "faq" }, ...data.items.map((f, i) =>
        h("details", { key: i, "data-part": "border" }, h("summary", {}, f[0]), h("p", { "data-part": "muted" }, f[1])))));
  }
  function Steps({ data }) {
    return h("section", { className: "sec" }, h(Head, data.head),
      h("div", { className: "steps" }, ...data.items.map((s, i) =>
        h("div", { key: i, "data-part": "border" }, h("b", { "data-part": "accent" }, s[0]), h("strong", {}, s[1]), h("p", { "data-part": "muted" }, s[2])))));
  }
  function Band({ data }) {
    return h("section", { className: "band", id: "band", "data-part": "primary" },
      h("div", {}, h("h2", {}, data.title), h("p", {}, data.text)),
      h(Button, { text: data.cta + " ↗", inverse: true, part: "onPrimary" }));
  }
  function Footer({ site, page }) {
    return h("footer", { className: "foot", "data-part": "border" },
      h("div", { className: "fcols" },
        h("div", {}, h("b", { className: "brandname" }, h("i", { "data-part": "primary" }), site.brand), h("p", { "data-part": "muted" }, page.footer.about)),
        ...page.footer.cols.map((c, i) => h("div", { key: i }, h("strong", {}, c[0]), ...c[1].map((x, j) => h("span", { key: j, "data-part": "muted" }, x))))),
      h("small", { "data-part": "muted" }, page.footer.legal));
  }
  function Example({ site, design, thumb = false }) {
    const page = site.page;
    const blocks = { cards: Cards, timeline: Timeline, sessions: Sessions, works: Works, caseStudy: CaseStudy, logos: Logos, stats: Stats, pricing: Pricing, quotes: Quotes, faq: Faq, steps: Steps };
    return h("div", { className: "demo", style: design.vars },
      h("div", { className: ["page", page.kind, thumb ? "thumb" : "", ...design.effects].join(" ") },
        !thumb && page.notice ? h(Notice, { text: page.notice }) : null,
        h(Nav, { site, page, thumb }),
        h(Hero, { site, page, design }),
        ...(thumb ? [] : page.order.map((key, i) => h(blocks[key], { key: i, data: page[key] }))),
        thumb ? null : h(Band, { data: page.band }),
        thumb ? null : h(Footer, { site, page })));
  }

  const css = String.raw`
.demo{container-type:inline-size;background:var(--bg-demo);color:var(--text);font-family:var(--body-font);line-height:1.6;overflow-wrap:anywhere}
.demo *{box-sizing:border-box}
.demo .page{font-size:clamp(13px,1.55cqw,17px);padding:0 4.5cqw 3cqw}
.demo footer{padding:0;margin:0;border:0;font:inherit;color:inherit}
.demo details[open]>summary{margin-bottom:0}
.demo small{color:inherit;font-size:inherit}
.demo h1,.demo h2,.demo p,.demo figure,.demo dl,.demo dd,.demo ol,.demo ul,.demo blockquote{margin:0}
.demo .notice{margin:0 -4.5cqw;padding:.55em 4.5cqw;background:var(--secondary);color:var(--onSecondary);font-size:.82em;text-align:center}
.demo .notice span{color:var(--accent)}
.demo .nav{display:flex;align-items:center;gap:1.6em;padding:1.1em 0;border-bottom:1px solid var(--border);font-size:.9em}
.demo .nav nav{display:flex;gap:1.5em;flex:1;color:var(--muted)}
.demo .navcta{display:flex;align-items:center;gap:1em}
.demo .login{color:var(--text);font-weight:600}
.demo .brandname{display:flex;align-items:center;gap:.45em;font-size:1.2em;letter-spacing:-.03em;font-family:var(--title-font)}
.demo .brandname i{width:.9em;height:.9em;border-radius:calc(var(--radius) * .5);background:var(--primary);display:inline-block}
.demo .action{display:inline-flex;align-items:center;gap:.4em;font-size:.92em;font-weight:650;text-decoration:none;background:var(--primary);color:var(--onPrimary);padding:.72em 1.3em;border-radius:var(--radius);border:1px solid var(--primary);white-space:nowrap;transition:transform var(--speed),filter var(--speed)}
.demo .action:hover{filter:brightness(.93)}
.demo .action.ghost{background:transparent;color:var(--text);border-color:var(--border)}
.demo .action.inverse{background:var(--onPrimary);color:var(--primary);border-color:var(--onPrimary)}
.demo .nav .action{padding:.55em 1em}
.demo .badge{display:inline-block;font-size:.78em;font-weight:650;padding:.2em .7em;border-radius:99px;white-space:nowrap;color:var(--tone);background:color-mix(in srgb,var(--tone) 14%,transparent)}
.demo .badge.success{--tone:var(--success)}.demo .badge.warning{--tone:var(--warning)}.demo .badge.error{--tone:var(--error)}.demo .badge.info{--tone:var(--info)}
.demo .hero{display:grid;grid-template-columns:1.05fr 1fr;gap:calc(var(--gap) * 1.6);align-items:center;padding:calc(var(--gap) * 2.4) 0 calc(var(--gap) * 2)}
.demo .kicker{font-size:.78em;letter-spacing:.12em;color:var(--accent);font-weight:700}
.demo .headline{font:var(--weight) clamp(30px,5.4cqw,76px)/1.1 var(--title-font);letter-spacing:-.04em;margin:.35em 0 .4em;white-space:pre-line;text-wrap:balance}
.demo .description{color:var(--muted);max-width:34em;font-size:1.05em}
.demo .ctas{display:flex;flex-wrap:wrap;gap:.7em;margin:1.5em 0 1em}
.demo .proof{font-size:.85em;color:var(--muted)}
.demo .visual{position:relative;min-width:0;border-radius:calc(var(--radius) * 1.4);overflow:hidden;background:var(--secondary);transition:transform var(--speed)}
.demo .photo{aspect-ratio:1.15;position:relative}
.demo .photo img{width:100%;height:100%;object-fit:cover;display:block}
.demo .float{position:absolute;left:6%;bottom:7%;background:var(--surface);color:var(--text);padding:.9em 1.1em;border-radius:var(--radius);box-shadow:var(--shadow);display:grid;gap:.25em;min-width:52%}
.demo .float small{color:var(--muted);font-size:.78em}
.demo .covers{aspect-ratio:1.15;position:relative}
.demo .covers .cover{position:absolute;width:44%;aspect-ratio:.72;box-shadow:0 10px 24px #0003}
.demo .covers .c0{left:8%;top:12%;transform:rotate(-8deg)}.demo .covers .c1{left:30%;top:8%;z-index:1}.demo .covers .c2{left:50%;top:15%;transform:rotate(7deg)}
.demo .cover{display:flex;flex-direction:column;justify-content:space-between;padding:8%;font-family:var(--title-font);border-radius:calc(var(--radius) * .4);background:var(--primary);color:var(--onPrimary)}
.demo .cover small{font:600 .7em var(--body-font);letter-spacing:.1em;opacity:.8}
.demo .cover strong{font-size:1.5em;line-height:1.15}
.demo .cover span{font-size:.75em;opacity:.8}
.demo .cover.c1{background:var(--surface);color:var(--text);border:1px solid var(--border)}
.demo .cover.c2{background:var(--text);color:var(--bg-demo)}
.demo .cover.c3{background:var(--accent);color:var(--bg-demo)}
.demo .dash{display:grid;grid-template-columns:auto 1fr;background:var(--surface);color:var(--text);border:1px solid var(--border);border-radius:calc(var(--radius) * 1.2);box-shadow:var(--shadow);font-size:.86em;margin:4%;line-height:1.4}
.demo .side{display:grid;align-content:start;gap:.3em;padding:1em .7em;border-right:1px solid var(--border);color:var(--muted)}
.demo .side b{color:var(--primary);font-size:1.4em;margin-bottom:.4em}
.demo .side span{padding:.35em .7em;border-radius:calc(var(--radius) * .6)}
.demo .side .on{background:var(--secondary);color:var(--onSecondary);font-weight:650}
.demo .dmain{padding:1em;display:grid;gap:.9em;min-width:0}
.demo .dhead{display:flex;justify-content:space-between;align-items:center}
.demo .kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:.6em}
.demo .kpi{border:1px solid var(--border);border-radius:calc(var(--radius) * .8);padding:.6em;display:grid;gap:.25em;justify-items:start}
.demo .kpi small,.demo .chartbox small,.demo .ring small{font-size:.8em;color:var(--muted);white-space:nowrap}
.demo .dash .badge{font-size:.85em}
.demo .kpi strong{font-size:1.4em}
.demo .dgrid{display:grid;grid-template-columns:1.8fr 1fr;gap:.6em}
.demo .chartbox,.demo .ring{border:1px solid var(--border);border-radius:calc(var(--radius) * .8);padding:.6em}
.demo .chartbox svg{width:100%;height:5.5em;display:block;margin-top:.4em}
.demo .chartbox .area{fill:color-mix(in srgb,var(--primary) 16%,transparent)}
.demo .chartbox .line{fill:none;stroke:var(--primary);stroke-width:2;vector-effect:non-scaling-stroke}
.demo .ring{display:grid;place-items:center;align-content:center;gap:.2em;text-align:center}
.demo .ring svg{width:52%;transform:rotate(-90deg)}
.demo .ring circle{fill:none;stroke-width:3.4}
.demo .ring .track{stroke:var(--border)}.demo .ring .fill{stroke:var(--accent);stroke-linecap:round}
.demo .ring strong{font-size:1.25em;line-height:1}
.demo .tasks{display:grid;gap:.35em}
.demo .task{display:flex;justify-content:space-between;gap:.5em;padding:.45em .6em;border-radius:calc(var(--radius) * .6);background:var(--bg-demo)}
.demo .sec{padding:calc(var(--gap) * 1.9) 0;border-top:1px solid var(--border)}
.demo .shead{display:grid;gap:.35em;margin-bottom:calc(var(--gap) * 1.1);max-width:40em}
.demo .shead small{color:var(--accent);font-weight:700;letter-spacing:.1em;font-size:.78em}
.demo .shead h2,.demo .case h2{font:var(--weight) clamp(20px,2.9cqw,40px)/1.2 var(--title-font);letter-spacing:-.03em}
.demo .shead p{color:var(--muted)}
.demo .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--gap) * .7)}
.demo .cards.c4,.demo .cards.c5{grid-template-columns:repeat(4,1fr)}
.demo .tile{display:grid;align-content:start;gap:.45em;padding:calc(var(--gap) * .85);background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow);transition:transform var(--speed)}
.demo .tile.wide{grid-column:span 2}
.demo .tile p{color:var(--muted);font-size:.92em}
.demo .icon{width:2.2em;height:2.2em;display:grid;place-items:center;border-radius:calc(var(--radius) * .7);background:var(--secondary);color:var(--onSecondary);margin-bottom:.4em}
.demo .timeline{list-style:none;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--gap) * .7);border-top:2px solid var(--border)}
.demo .timeline li{position:relative;padding-top:1.2em;display:grid;gap:.25em}
.demo .timeline li:before{content:"";position:absolute;top:-.45em;left:0;width:.8em;height:.8em;border-radius:50%;background:var(--primary);outline:3px solid var(--bg-demo)}
.demo .timeline small{color:var(--accent);font-weight:700;font-size:.8em}
.demo .timeline p{color:var(--muted);font-size:.9em}
.demo .table{border:1px solid var(--border);border-radius:var(--radius);background:var(--surface);overflow:hidden}
.demo .row{display:grid;grid-template-columns:1fr 1.4fr 1fr auto auto;gap:1em;align-items:center;padding:.85em 1.2em;border-top:1px solid var(--border)}
.demo .row:first-child{border-top:0}
.demo .row .action{padding:.45em 1em;font-size:.85em}
.demo .row .muted{color:var(--muted);font-size:.85em}
.demo .works{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--gap) * .9)}
.demo .work .cover{aspect-ratio:1.25;padding:9%;transition:transform var(--speed)}
.demo .work figcaption{display:grid;padding-top:.6em;font-size:.92em}
.demo .work figcaption span{color:var(--muted);font-size:.9em}
.demo .case{display:grid;grid-template-columns:1.4fr 1fr;gap:calc(var(--gap) * 1.4);background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:calc(var(--gap) * 1.4);margin:calc(var(--gap) * 1.2) 0}
.demo .case small{color:var(--accent);font-weight:700;letter-spacing:.1em;font-size:.78em}
.demo .case p{color:var(--muted);margin-top:.7em}
.demo .case dl{display:grid;grid-template-columns:auto 1fr;gap:.6em 1.2em;align-content:center}
.demo .case dt{color:var(--muted);font-size:.88em}
.demo .case dd{font-weight:600}
.demo .logos{display:grid;gap:1em;text-align:center}
.demo .logos small{color:var(--muted)}
.demo .logos div{display:flex;flex-wrap:wrap;justify-content:space-around;gap:1.4em;color:var(--muted);font-size:1.15em;letter-spacing:-.02em;font-family:var(--title-font)}
.demo .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--gap);text-align:center}
.demo .stats strong{display:block;font:var(--weight) clamp(26px,4.2cqw,56px)/1.1 var(--title-font);color:var(--primary);letter-spacing:-.03em}
.demo .stats span{color:var(--muted)}
.demo .plans{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--gap) * .7);align-items:start}
.demo .plan{position:relative;display:grid;gap:.8em;padding:calc(var(--gap) * 1.1);background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow);transition:transform var(--speed)}
.demo .plan.best{border:2px solid var(--primary)}
.demo .plan small{font-weight:700;letter-spacing:.06em}
.demo .ribbon{position:absolute;top:-.8em;right:1em;font-size:.75em;font-weight:700;padding:.15em .7em;border-radius:99px;background:var(--accent);color:var(--bg-demo)}
.demo .price{display:flex;align-items:baseline;gap:.4em}
.demo .price strong{font:var(--weight) 2em/1 var(--title-font)}
.demo .price span{color:var(--muted);font-size:.85em}
.demo .plan ul{list-style:none;padding:0;display:grid;gap:.4em;font-size:.92em}
.demo .plan li i{color:var(--success);font-style:normal;margin-right:.5em;font-weight:700}
.demo .plan .action{justify-content:center}
.demo .quotes{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--gap) * .7)}
.demo blockquote{display:grid;gap:1.2em;align-content:space-between;padding:calc(var(--gap) * 1);background:var(--surface);border:1px solid var(--border);border-radius:var(--radius)}
.demo blockquote footer{display:flex;align-items:center;gap:.6em;font-size:.88em}
.demo blockquote footer i{width:2em;height:2em;border-radius:50%;display:grid;place-items:center;background:var(--secondary);color:var(--onSecondary);font-style:normal;font-weight:700}
.demo blockquote footer span{color:var(--muted)}
.demo .faq{display:grid;max-width:46em}
.demo .faq details{border-bottom:1px solid var(--border);padding:.9em 0}
.demo .faq summary{font-weight:650;cursor:pointer}
.demo .faq p{color:var(--muted);margin-top:.5em}
.demo .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--gap) * .9)}
.demo .steps div{display:grid;gap:.3em;border-top:2px solid var(--border);padding-top:1em}
.demo .steps b{color:var(--accent);font-family:var(--title-font);font-size:1.4em}
.demo .steps p{color:var(--muted);font-size:.92em}
.demo .band{display:flex;justify-content:space-between;align-items:center;gap:var(--gap);flex-wrap:wrap;margin:calc(var(--gap) * 1.2) 0;padding:calc(var(--gap) * 1.6);background:var(--primary);color:var(--onPrimary);border-radius:calc(var(--radius) * 1.4)}
.demo .band h2{font:var(--weight) clamp(22px,3.2cqw,44px)/1.2 var(--title-font);letter-spacing:-.03em}
.demo .band p{opacity:.85;margin-top:.4em}
.demo .foot{border-top:1px solid var(--border);padding-top:calc(var(--gap) * 1.4);display:grid;gap:calc(var(--gap) * 1.2);font-size:.88em}
.demo .fcols{display:grid;grid-template-columns:1.6fr repeat(3,1fr);gap:var(--gap)}
.demo .fcols>div{display:grid;align-content:start;gap:.45em}
.demo .fcols p,.demo .fcols span,.demo .foot>small{color:var(--muted)}
.demo .center .hero{grid-template-columns:1fr;text-align:center;justify-items:center}
.demo .center .description{margin-inline:auto}
.demo .center .ctas{justify-content:center}
.demo .center .visual{width:100%;max-width:62em}
.demo .center .photo,.demo .center .covers{aspect-ratio:2.2}
.demo .reverse .hero .visual{order:-1}
.demo .lift .tile:hover,.demo .lift .plan:hover,.demo .lift .action:hover,.demo .lift .work:hover .cover{transform:translateY(-4px)}
.demo .tilt .visual:hover{transform:perspective(900px) rotateY(-8deg) rotateX(4deg)}
.demo .enter .hero .copy,.demo .enter .hero .visual{animation:atlasEnter calc(var(--speed) * 2) ease-out both}
.demo .enter .hero .visual{animation-delay:calc(var(--speed) * .6)}
@keyframes atlasEnter{from{opacity:0;transform:translateY(14px)}}
.demo .marked{outline:2px dashed var(--text);outline-offset:3px}
.demo [data-part]{scroll-margin:25px}
@container(max-width:640px){
.demo .page:not(.thumb) .nav nav{display:none}
.demo .page:not(.thumb) .hero,.demo .page:not(.thumb) .case{grid-template-columns:1fr}
.demo .page:not(.thumb) .hero .visual{order:0}
.demo .page:not(.thumb) :is(.cards,.works,.plans,.quotes,.steps,.timeline,.stats){grid-template-columns:1fr}
.demo .page:not(.thumb) .tile.wide{grid-column:auto}
.demo .page:not(.thumb) .row{grid-template-columns:1fr auto;row-gap:.3em}
.demo .page:not(.thumb) .fcols{grid-template-columns:1fr 1fr}
.demo .page:not(.thumb) .dash{grid-template-columns:1fr}
.demo .page:not(.thumb) .side{display:none}
}
.demo .thumb{font-size:1.7cqw;--gap:3cqw}
.demo .thumb .headline{font-size:5.4cqw}
.demo .thumb .nav{padding:1.4cqw 0}
.demo .thumb .hero{padding:3.5cqw 0}
@media(prefers-reduced-motion:reduce){.demo *{animation:none!important;transition:none!important;transform:none!important}}
`;

  const footer = (about, cols, legal) => ({ about, cols, legal });
  const pages = [
    {
      kind: "trail", notice: "春季梯次開放報名　早鳥 85 折至 3/31", nav: ["路線", "行程", "梯次", "常見問題"], cta: "預約梯次",
      hero: { tag: "FIELD TRIP　/　2 天 1 夜", primary: "預約梯次", secondary: "看完整行程", proof: "4.9 ★　已有 1,200 位山友參加" },
      photo: "img/color/peaks.webp", photoCard: ["下一梯次", "4/12　合歡北峰", "剩 3 位"],
      order: ["cards", "timeline", "sessions", "quotes", "faq"],
      cards: { head: { eyebrow: "WHY US", title: "第一次爬山，也能安心出發", desc: "裝備、交通、嚮導都準備好，你只要帶著好奇心。" },
        items: [["⛰", "持證嚮導帶路", "每 6 人一位山岳嚮導，全程控制節奏。"], ["🎒", "裝備免費租借", "登山杖、頭燈、雨衣，現場直接領取。"], ["🚐", "台北車站接駁", "早上 6:30 集合，回程直送市區。"]] },
      timeline: { head: { eyebrow: "ITINERARY", title: "兩天一夜怎麼走" },
        items: [["DAY 1 · 09:00", "林道漫步", "從溪谷出發，認識山林。"], ["DAY 1 · 18:00", "山屋晚餐", "入夜前圍桌分享熱湯。"], ["DAY 2 · 05:00", "稜線日出", "在雲海旁迎接晨光。"], ["DAY 2 · 14:00", "下山返程", "傍晚回到台北。"]] },
      sessions: { head: { eyebrow: "SCHEDULE", title: "選一個適合你的梯次", desc: "每梯 18 人，額滿後開放候補。" },
        rows: [["4/12–4/13", "合歡北峰　入門", "NT$ 4,800", "剩 3 位", "warning"], ["4/19–4/20", "雪山東峰　進階", "NT$ 5,600", "名額充足", "success"], ["4/26–4/27", "合歡北峰　入門", "NT$ 4,800", "已額滿", "error"], ["5/3–5/4", "奇萊南華　進階", "NT$ 6,200", "新梯次", "info"]] },
      quotes: { head: { eyebrow: "REVIEWS", title: "山友怎麼說" },
        items: [["第一次爬山就上手，嚮導會配合每個人的速度。", "陳小姐 · 行銷企劃"], ["裝備都準備好了，真的只要人到就好。", "王先生 · 工程師"], ["日出那一刻，整個週末都值得了。", "林小姐 · 護理師"]] },
      faq: { head: { eyebrow: "FAQ", title: "出發前常見問題" },
        items: [["完全沒有爬山經驗可以參加嗎？", "可以。入門梯次每天步行約 4 小時，途中有多次休息。"], ["天候不佳會怎麼處理？", "出發前 48 小時評估，取消時全額退費或改期。"], ["需要自己準備什麼？", "保暖衣物與個人藥品，其餘裝備可免費租借。"]] },
      band: { title: "這個週末，換個地方醒來。", text: "早鳥 85 折倒數中，名額有限。", cta: "預約梯次" },
      footer: footer("帶城市人走進山裡的小隊。", [["行程", ["入門梯次", "進階梯次", "包團服務"]], ["支援", ["常見問題", "取消辦法", "保險說明"]], ["聯絡", ["LINE 官方帳號", "hello@trail.example", "週一至五 10–18 時"]]], "© 2026 山徑俱樂部　示範網站，品牌與內容皆為虛構"),
      fallbackWorks: [["山徑地圖", "插畫", "2026"], ["稜線", "攝影集", "2025"], ["日出", "海報", "2024"]],
      fallbackDash: { title: "梯次報名", menu: ["總覽", "梯次", "山友", "設定"], kpis: [["本月報名", "214", "+18%", "success"], ["候補", "37", "偏多", "warning"], ["取消", "6", "-2", "info"]], chart: [20, 32, 28, 45, 52, 61, 74], ring: 82, tasks: [["4/12 合歡北峰", "剩 3 位", "warning"], ["4/26 合歡北峰", "已額滿", "error"]] }
    },
    {
      kind: "studio", nav: ["作品", "關於", "流程", "聯絡"], cta: "聯絡我",
      hero: { tag: "VISUAL DESIGNER　/　台北", primary: "看精選作品", secondary: "下載作品集 PDF", proof: "● 2026 年 5 月起可接新案" },
      photo: "img/color/facade.webp",
      order: ["works", "caseStudy", "logos", "steps"],
      works: { head: { eyebrow: "SELECTED WORKS", title: "精選作品", desc: "書籍、識別與展覽，偏好一起從內容開始想。" },
        items: [["光的形狀", "書籍設計", "2026"], ["島嶼誌", "視覺識別", "2025"], ["留白之間", "展覽策劃", "2024"], ["夜行", "海報系列", "2024"], ["Form N°8", "雜誌改版", "2023"], ["山海經", "插畫書", "2023"]] },
      caseStudy: { title: "《島嶼誌》視覺識別", text: "從採訪整理到封面設計，用一套可延伸的版面系統，讓 12 期刊物維持同一種呼吸感。",
        facts: [["角色", "藝術指導、版面設計"], ["年份", "2025"], ["成果", "首刷 3,000 本兩個月售完"], ["獎項", "年度出版設計入圍"]] },
      logos: { title: "合作過的單位", items: ["山海出版", "島嶼文學館", "小日子生活", "南方書店", "海潮音樂節", "木樓美術館"] },
      steps: { head: { eyebrow: "PROCESS", title: "合作流程" },
        items: [["01", "聆聽", "先讀內容，了解讀者與限制。"], ["02", "草圖", "提出兩個方向，說明取捨。"], ["03", "定稿", "完成設計並陪同印製打樣。"]] },
      band: { title: "有書要做嗎？聊聊吧。", text: "說明內容、時程與預算，三個工作天內回覆。", cta: "寄信給我" },
      footer: footer("林予安，在台北工作的視覺設計師。", [["作品", ["書籍設計", "視覺識別", "展覽"]], ["關於", ["經歷", "得獎紀錄", "講座"]], ["聯絡", ["hello@example.com", "Instagram", "Behance"]]], "© 2026 Lin / Studio　示範網站，人物與內容皆為虛構"),
      fallbackDash: { title: "作品瀏覽", menu: ["總覽", "作品", "詢問", "設定"], kpis: [["本月瀏覽", "3.2k", "+24%", "success"], ["詢問", "8", "新", "info"], ["待回覆", "2", "提醒", "warning"]], chart: [18, 25, 22, 40, 38, 55, 63], ring: 64, tasks: [["出版社詢價", "待回覆", "warning"], ["展覽提案", "已送出", "success"]] }
    },
    {
      kind: "saas", notice: "新功能　AI 週報自動整理團隊進度 →", nav: ["產品", "方案", "客戶案例", "資源"], login: "登入", cta: "預約展示",
      hero: { tag: "ORBIT　/　WORKSPACE", primary: "預約展示", secondary: "免費試用 14 天", proof: "不需信用卡　·　5 分鐘完成設定" },
      dash: { title: "Q2 產品發布", menu: ["總覽", "看板", "時程", "報表", "成員"], kpis: [["進行中任務", "48", "+12%", "success"], ["本週到期", "9", "注意", "warning"], ["延誤", "2", "-3", "error"]], chart: [22, 30, 28, 46, 44, 63, 78], ring: 86, tasks: [["設計審查", "今天", "warning"], ["API 文件", "完成", "success"], ["上線檢查", "延誤", "error"]] },
      order: ["logos", "cards", "stats", "pricing", "quotes"],
      logos: { title: "1,200 個團隊用 Orbit 管理專案", items: ["Northwind", "Lumen", "Kairos", "Hexa", "Brightline", "Polar"] },
      cards: { head: { eyebrow: "FEATURES", title: "把分散的進度放在同一個地方", desc: "從任務到報表，不用再到處追問。" },
        items: [["▥", "任務看板", "拖放調整優先順序，狀態一眼看懂。", 1], ["◫", "共享時程", "跨部門排程自動同步。"], ["↗", "進度報表", "每週一鍵整理成果。"], ["🔒", "權限控管", "依部門設定可見範圍。"], ["⚡", "整合工具", "串接 Slack、Google 日曆。"]] },
      stats: [["38%", "專案延誤減少"], ["2.4 小時", "每週省下的會議時間"], ["99.9%", "服務可用率"]],
      pricing: { head: { eyebrow: "PRICING", title: "依團隊規模選擇方案", desc: "所有方案皆可免費試用 14 天。" },
        plans: [{ name: "STARTER", price: "NT$0", unit: "最多 5 人", items: ["看板與清單", "基本報表", "社群支援"], cta: "免費開始" },
          { name: "TEAM", price: "NT$290", unit: "每人 / 月", items: ["無限專案", "共享時程", "AI 週報", "優先支援"], cta: "預約展示", best: true },
          { name: "ENTERPRISE", price: "洽詢", unit: "依需求報價", items: ["單一登入 SSO", "稽核紀錄", "專屬顧問"], cta: "聯絡業務" }] },
      quotes: { head: { eyebrow: "CUSTOMERS", title: "團隊怎麼說" },
        items: [["以前每週開兩小時進度會，現在打開看板就知道卡在哪。", "張經理 · Northwind 專案主管"], ["導入一週就上手，跨部門排程終於不撞期。", "李主任 · Lumen 營運部"], ["AI 週報幫我省下每週五的整理時間。", "黃小姐 · Kairos PM"]] },
      band: { title: "看看 Orbit 怎麼幫你的團隊。", text: "30 分鐘線上展示，依你的流程示範。", cta: "預約展示" },
      footer: footer("讓團隊進度一目了然的協作平台。", [["產品", ["功能", "整合", "更新紀錄"]], ["公司", ["關於我們", "徵才", "聯絡業務"]], ["資源", ["說明中心", "API 文件", "服務狀態"]]], "© 2026 Orbit　示範網站，品牌與內容皆為虛構"),
      fallbackWorks: [["產品手冊", "品牌", "2026"], ["年度報告", "資訊設計", "2025"], ["發表會", "活動視覺", "2025"]]
    }
  ];

  window.AtlasDemo = {
    init(renderer) {
      h = renderer;
      const style = document.getElementById("demoStyles");
      if (style) style.textContent = css;
    },
    pages,
    components: [Button, Badge, Notice, Nav, Photo, Covers, Dashboard, Visual, Hero, Head, Cards, Timeline, Sessions, Works, CaseStudy, Logos, Stats, Pricing, Quotes, Faq, Steps, Band, Footer, Example],
    Example,
    images: ["img/color/peaks.webp", "img/color/facade.webp"]
  };
})();
