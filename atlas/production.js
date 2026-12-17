// Optional media planning and implementation handoff, built from the confirmed brief.
(() => {
  const kinds = { image: "圖片", video: "影片", model: "3D 模型" };
  const accepts = { image: "image/*,.jpg,.jpeg,.png,.webp,.avif", video: ".mp4,.webm", model: ".glb" };
  const example = {
    atlasAssets: 1,
    items: [{
      id: "hero-image", section: "首屏", name: "主視覺", kind: "image",
      source: "generate", purpose: "說明素材承載的產品訊息",
      spec: "主體、構圖、比例、光線、格式",
      prompt: "完整且符合定調紀錄的生成指令",
      acceptance: ["可核對的素材驗收條件"]
    }]
  };
  const line = value => value.trim().replace(/\r?\n\s*/g, " ");
  function parse(raw) {
    const input = (raw || "").trim();
    if (!input) return { kind: "empty" };
    try {
      const content = input.match(/\x60\x60\x60(?:json)?\s*([\s\S]*?)\x60\x60\x60/i)?.[1] || input;
      const data = JSON.parse(content);
      if (data?.atlasAssets !== 1 || !Array.isArray(data.items)) {
        return { kind: "invalid", error: "素材規劃需要 atlasAssets: 1 與 items 陣列。" };
      }
      const seen = new Set();
      const items = data.items.map((item, index) => {
        const fields = ["id","section","name","kind","source","purpose","spec","prompt"];
        if (!item || fields.some(key => typeof item[key] !== "string" || (key !== "prompt" && !item[key].trim()))) {
          throw Error("第 " + (index+1) + " 項素材的文字欄位不完整。");
        }
        if (!/^[a-z0-9][a-z0-9-]*$/.test(item.id) || seen.has(item.id)) throw Error("素材 id 必須為不重複的英文小寫、數字或連字號。");
        if (!Object.hasOwn(kinds,item.kind) || !["existing","generate"].includes(item.source)) throw Error("第 " + (index+1) + " 項素材的類型或取得方式不正確。");
        if (!Array.isArray(item.acceptance) || item.acceptance.some(value => typeof value !== "string" || !value.trim())) throw Error("素材 acceptance 須為文字陣列。");
        if (item.source === "generate" && !item.prompt.trim()) throw Error("生成素材需要完整提示詞。");
        seen.add(item.id);
        return { ...Object.fromEntries(fields.map(key => [key,item[key].trim()])),acceptance:item.acceptance.map(value => value.trim()) };
      });
      return { kind: "plan", items };
    } catch (error) {
      return { kind: "invalid", error: error instanceof SyntaxError ? "JSON 格式有誤，請貼上完整的素材規劃。" : error.message };
    }
  }

  function prompt(context) {
    return [
      "# 網頁素材規劃",
      "依下方內容 Brief、定調紀錄與已備妥素材列出所需素材。現有品牌素材優先，只有確實缺少的素材才建議生成。靜態網站可以完全採用圖片；影片或 GLB 只在已選方向有相應需求時提出。先說清楚素材在頁面的區塊和用途，再選工具。維持本案產品、文字與已確認的品牌規範。",
      "每項給出穩定 id、區塊、素材名稱、類型（image/video/model）、取得方式（existing/generate）、用途、可執行規格、完整生成提示詞與可測驗收條件。圖片規格含主體、比例、構圖、光線、留白及格式。影片含首尾畫面、時長、鏡頭及背景連續性，驗收時看連續畫面。3D 模型含實際參考角度、形體、材質及 GLB 交付。未確定的產品細節標待確認，不從參考站推測。",
      "生成指令可採英文，其他內容用繁體中文。existing 的 prompt 可留空。清單可以為空。只輸出合法 JSON，使用下方結構。不要寫出虛構已完成的檔案。",
      JSON.stringify(example,null,2),
      "---",
      context
    ].join("\n\n");
  }

  function assetsMarkdown(items) {
    return [
      "# 素材規劃 ASSETS",
      "依已選方向整理的素材需求。實際可用檔案以附件路徑為準，請核對內容與使用權。",
      ...items.map(item => [
        "## " + line(item.section) + "｜" + line(item.name),
        "- 類型與取得方式：" + kinds[item.kind] + " · " + (item.source === "generate" ? "AI 生成" : "現有素材"),
        "- 用途：" + line(item.purpose),
        "- 規格：" + line(item.spec),
        "- 檔案：" + (item.file || "待補"),
        "- 驗收狀態：" + (item.file ? (item.approved ? "學生已核對" : "已附檔，待核對") : "待提供"),
        item.prompt ? "### 生成指令\n" + item.prompt : "",
        item.acceptance.length ? "### 驗收\n" + item.acceptance.map(value => "- " + line(value)).join("\n") : ""
      ].filter(Boolean).join("\n"))
    ].join("\n\n")+"\n";
  }

  function handoff(brief, kind, direction, hasAssets) {
    const list = items => items.map(value=>"- "+line(value)).join("\n");
    return [
      "# 實作交接 HANDOFF",
      "Atlas 根據目前的需求整理。定稿後請以核可畫面補足元件狀態、動效、檔案路徑與待確認事項。",
      kind==="brief" ? "## 網站目的\n"+(brief.summary||"待確認") : "## 網站目的\n需求草稿，詳見 DESIGN_BRIEF.md。",
      brief.primaryCta ? "## 主要行動\n"+brief.primaryCta : "",
      brief.sections.length ? "## 頁面與閱讀順序\n"+brief.sections.map((value,index)=>(index+1)+". "+line(value)).join("\n") : "",
      "## 產品驗收條件\n"+(brief.acceptance.length?list(brief.acceptance):"待確認。按 Brief 的主要行動列出操作與預期結果，與學生核對。"),
      brief.constraints.length ? "## 實作限制\n"+list(brief.constraints) : "",
      direction ? "## 選定視覺方向\n"+direction : "",
      "## 定稿交接與驗收\n- 閱讀 README.md、DESIGN.md 與核可的桌機／手機畫面。\n- 逐個實際使用的互動寫明所在區塊、觸發、起訖狀態、時長或捲動停留點，以及手機與減少動態的呈現方式。\n- 逐區實作，保留定稿與實作截圖。實際操作主要 CTA、鍵盤焦點和手機版，核對內容、連結及素材。"+(hasAssets?"\n- 依 ASSETS.md 與 brand_assets/ 使用已附成品。缺失素材先標示待補。":""),
      brief.pending.length ? "## 待確認事項\n"+brief.pending.map(item=>"- "+line(item.question)+"（"+item.stage+"）").join("\n") : ""
    ].filter(Boolean).join("\n\n")+"\n";
  }
  globalThis.AtlasProduction = { kinds, accepts, parse, prompt, assetsMarkdown, handoff };
})();
