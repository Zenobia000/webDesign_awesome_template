(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];
  function select(button, buttons) {
    buttons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  }

  const stores = all("[data-store]");
  stores.forEach(button => button.addEventListener("click", () => {
    select(button, stores);
    stores.forEach(item => item.querySelector(".choice-bar span:last-child").textContent = item === button ? "✓" : "○");
    $("#look-feedback p").textContent = button.dataset.store === "a"
      ? "A 的文字直接、按鈕明確。再看看照片、留白與字體的搭配。你會怎麼讓它更像一家咖啡店？"
      : "B 用暖色、宋體與大張咖啡照片營造店家的個性。這些視覺線索讓客人更容易理解品牌。";
  }));

  const menuButton = $("#open-beans");
  const beans = $("#demo-beans");
  menuButton.addEventListener("click", () => {
    beans.hidden = false;
    menuButton.setAttribute("aria-expanded", "true");
    all(".flow-track li").forEach(item => {
      item.classList.add("completed");
      item.classList.toggle("active", item.dataset.step === "result");
    });
    $("#flow-feedback p").textContent = "你只按了一次，就找到口味與價格。清楚的按鈕和正確的去向，讓客人少花時間找路。";
    beans.querySelector("h3").focus({ preventScroll: true });
    beans.scrollIntoView({ block: "nearest" });
  });

  const tastes = {
    milk: ["巷口日常｜NT$380", "中深焙，帶有堅果、黑巧克力與焦糖風味，很適合加牛奶做拿鐵。"],
    pour: ["耶加雪菲｜NT$480", "淺焙，有茉莉花、檸檬和紅茶風味，適合喜歡清爽果酸的手沖。"],
    new: ["哥倫比亞 薇拉｜NT$420", "中焙，蘋果、蔗糖與牛奶巧克力風味均衡，適合第一次挑單品豆。"]
  };
  const tasteButtons = all("[data-taste]");
  tasteButtons.forEach(button => button.addEventListener("click", () => {
    select(button, tasteButtons);
    const [name, description] = tastes[button.dataset.taste];
    const title = document.createElement("strong");
    title.textContent = name;
    const detail = document.createElement("p");
    detail.textContent = description;
    $("#taste-result").replaceChildren(title, detail);
    $("#care-feedback p").textContent = "用客人熟悉的喝法幫他選擇。這份建議讓咖啡店的專業成為客人記得的服務。";
  }));

  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("seen");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    all("[data-reveal]").forEach(element => observer.observe(element));
  }
  // Earlier course bookmarks now lead to the corresponding workspace.
  const legacy = { experience: "look", framework: "begin" };
  const anchor = location.hash.slice(1);
  if (legacy[anchor]) location.replace("#" + legacy[anchor]);
  else if (["practice", "map", "workspace", "before"].includes(anchor) || /^s\d+$/.test(anchor)) {
    location.replace("../../atlas/index.html#start/coffeeCase");
  }
})();
