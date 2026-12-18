(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const chapters = [
    {id:"mindset",name:"閱讀地圖",count:"封面"},
    {id:"look",name:"第一眼信任",count:"心法 1 / 3"},
    {id:"flow",name:"順暢達成目標",count:"心法 2 / 3"},
    {id:"care",name:"感受到用心",count:"心法 3 / 3"},
    {id:"step1",name:"填三個問題",count:"第 1 / 7 步"},
    {id:"step2",name:"和 AI 聊一聊",count:"第 2 / 7 步"},
    {id:"step3",name:"存好需求",count:"第 3 / 7 步"},
    {id:"step4",name:"收素材、挑風格",count:"第 4 / 7 步"},
    {id:"step5",name:"訂好共同樣式",count:"第 5 / 7 步"},
    {id:"step6",name:"畫出完整網站",count:"第 6 / 7 步"},
    {id:"step7",name:"實作、操作驗收",count:"第 7 / 7 步"}
  ];
  const embedded = window.parent !== window;
  const files = new Map();
  let noticeTimer;
  const legacy = {
    experience:"look",framework:"step1",begin:"step1",practice:"step1",
    map:"step1",workspace:"step1",before:"step1",
    s1:"step1",s2:"step2",s3:"step3",s4:"step4",s5:"step5",s6:"step6",s7:"step7",
    "research-cli":"step4",moodboard:"step4","design-system":"step5","design-return":"step6",
    build:"step7",verify:"step7"
  };

  function showPage(focus = false) {
    const hash = location.hash.slice(1);
    const id = legacy[hash] || hash || "mindset";
    const index = Math.max(0, chapters.findIndex(chapter => chapter.id === id));
    const chapter = chapters[index];
    if(hash && hash !== chapter.id)history.replaceState(null, "", "#" + chapter.id);
    all(".book-page").forEach(element => element.hidden = element.id !== chapter.id);
    all("[data-page]").forEach(link => {
      if(link.dataset.page === chapter.id)link.setAttribute("aria-current","page");
      else link.removeAttribute("aria-current");
    });
    $("#chapterSelect").value = chapter.id;
    $("#stageCount").textContent = chapter.count;
    $("#mobileCount").textContent = chapter.count;
    $("#pageNumber").textContent = chapter.count;
    document.title = chapter.name + "｜Atlas 建站工具書";
    const prev = $("#prevStep"), next = $("#nextStep");
    prev.hidden = index === 0;
    if(index > 0){
      prev.href = "#" + chapters[index - 1].id;
      prev.textContent = "← " + chapters[index - 1].name;
    }
    const last = index === chapters.length - 1;
    next.textContent = last ? "回 Atlas 看成果 ↗" : chapters[index + 1].name + " →";
    next.href = last ? "../../atlas/index.html#system/buildHandoff" : "#" + chapters[index + 1].id;
    next.toggleAttribute("data-atlas",last);
    $("#copyStatus").textContent = "";
    window.scrollTo(0,0);
    if(focus){
      const heading = document.getElementById(chapter.id).querySelector("h1,h2");
      heading.tabIndex = -1;
      heading.focus({preventScroll:true});
    }
  }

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

  function getFile(url) {
    if (!files.has(url)) {
      files.set(url, fetch(url).then(response => {
        if (!response.ok || response.headers.get("Content-Type")?.includes("text/html")) throw Error("檔案未找到");
        return response.text();
      }).catch(error => {
        files.delete(url);
        throw error;
      }));
    }
    return files.get(url);
  }
  async function copyText(value) {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const input = document.createElement("textarea");
      input.value = value;
      input.style.cssText = "position:fixed;left:-9999px;top:0";
      document.body.append(input);
      input.select();
      const copied = document.execCommand("copy");
      input.remove();
      if(!copied)throw Error("複製失敗");
    }
  }
  function showNotice(message) {
    $("#copyStatus").textContent = message;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => $("#copyStatus").textContent = "", 3200);
  }
  function goAtlas(hash, copied = false) {
    if (embedded) window.parent.postMessage({type:"atlas-classroom-navigate",hash,copied}, location.origin);
    else location.href = "../../atlas/index.html" + hash;
  }
  document.addEventListener("click", async event => {
    const button = event.target.closest("button[data-copy],button[data-file]");
    if(button) {
      button.disabled = true;
      try {
        const value = button.dataset.file ? await getFile(button.dataset.file) : document.getElementById(button.dataset.copy).textContent.trim();
        await copyText(value);
        showNotice("已複製，可直接貼上。");
        if(button.dataset.go)goAtlas(button.dataset.go, true);
      } catch {
        showNotice("無法自動複製，請展開完整內容，選取文字後手動複製。");
        const details = button.closest(".sample")?.querySelector("details");
        if(details)details.open = true;
      } finally {
        button.disabled = false;
      }
      return;
    }
    const link = event.target.closest("a[data-atlas]");
    if(link && embedded && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      event.preventDefault();
      goAtlas(new URL(link.href).hash);
    }
  });
  all("details[data-preview]").forEach(details => details.addEventListener("toggle", async () => {
    if(!details.open)return;
    const pre = details.querySelector("pre");
    try { pre.textContent = await getFile(details.dataset.preview); }
    catch { pre.textContent = "讀取失敗，請確認本機專案及伺服器已開啟。"; }
  }));
  $("#chapterSelect").addEventListener("change", event => location.hash = event.target.value);
  $("#printManual").addEventListener("click", () => window.print());
  window.addEventListener("hashchange", () => showPage(true));
  if(embedded)document.body.classList.add("embedded");
  showPage();
})();
