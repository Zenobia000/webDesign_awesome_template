/* Atlas motion layer: page entrance, staggered cards and the "into the tray" flight.
   It only watches what the app already does (hash changes, the tray counter), so the app never has to call it. */
(() => {
  "use strict";
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const EASE = "cubic-bezier(.2,.8,.2,1)";
  const visibleZones = () => [...document.querySelectorAll("section.zone:not([hidden])")];
  let shown = "";

  function enterPage() {
    const zones = visibleZones();
    const key = zones.map(z => z.id + z.className).join("|");
    if (key === shown) return;
    shown = key;
    if (still.matches) return;
    zones.forEach(zone => {
      [...zone.children].filter(el => el.offsetParent).slice(0, 8).forEach((el, i) => {
        el.animate(
          [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }],
          { duration: 420, delay: i * 55, easing: EASE, fill: "backwards" }
        );
      });
    });
  }

  let lastPoint = null;
  addEventListener("pointerdown", e => { lastPoint = { x: e.clientX, y: e.clientY, at: performance.now() }; }, true);

  function flyToTray(target) {
    if (!lastPoint || performance.now() - lastPoint.at > 4000) return;
    const to = target.getBoundingClientRect();
    const dot = document.createElement("i");
    dot.className = "fly-dot";
    document.body.append(dot);
    const dx = to.left + to.width / 2 - lastPoint.x, dy = to.top + to.height / 2 - lastPoint.y;
    dot.style.left = lastPoint.x + "px";
    dot.style.top = lastPoint.y + "px";
    dot.animate(
      [
        { transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
        { transform: `translate(calc(-50% + ${dx * .5}px), calc(-50% + ${dy * .5 - 60}px)) scale(1.15)`, opacity: 1, offset: .55 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.3)`, opacity: .2 }
      ],
      { duration: 620, easing: "cubic-bezier(.5,0,.3,1)" }
    ).finished.finally(() => dot.remove());
  }

  function watchTray() {
    const count = document.querySelector("#refCount"), tray = document.querySelector("#openRefs");
    if (!count || !tray) return;
    let before = Number(count.textContent) || 0;
    new MutationObserver(() => {
      const now = Number(count.textContent) || 0;
      if (now > before && !still.matches) {
        flyToTray(tray);
        tray.animate(
          [{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }],
          { duration: 420, delay: 480, easing: EASE }
        );
      }
      before = now;
    }).observe(count, { childList: true, characterData: true, subtree: true });
  }

  function start() {
    shown = "";
    enterPage();
    addEventListener("hashchange", () => requestAnimationFrame(enterPage));
    watchTray();
  }
  if (document.readyState === "complete") start(); else addEventListener("load", start);
})();
