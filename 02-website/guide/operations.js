(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const stageNames = ["填三個問題","和 AI 聊一聊","存好需求","收素材、挑風格","訂好共同樣式","畫出完整網站","實作、操作驗收"];
  const embedded = window.parent !== window;
  const files = new Map();
  let noticeTimer;

  function showStep(scroll = true) {
    const step = Number(location.hash.match(/^#step([1-7])$/)?.[1] || 1);
    all(".lesson").forEach((element, index) => element.hidden = index !== step - 1);
    all("[data-step]").forEach(link => {
      if (+link.dataset.step === step) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });
    $("#stageCount").textContent = "第 " + step + " / 7 步";
    $("#prevStep").hidden = step === 1;
    $("#prevStep").href = "#step" + (step - 1);
    $("#prevStep").textContent = step > 1 ? "← " + stageNames[step - 2] : "";
    const next = $("#nextStep");
    next.textContent = step === 7 ? "回 Atlas 看成果 ↗" : "下一步 · " + stageNames[step] + " →";
    next.href = step === 7 ? "../../atlas/index.html#system/buildHandoff" : "#step" + (step + 1);
    next.toggleAttribute("data-atlas", step === 7);
    if(scroll){
      $("#copyStatus").textContent = "";
      window.scrollTo(0, 0);
    }
  }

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
  $("#printManual").addEventListener("click", () => window.print());
  window.addEventListener("hashchange", () => showStep());
  // Show the corresponding step when opened from the Atlas workspace.
  if(embedded)document.body.classList.add("embedded");
  showStep(false);
})();
