(() => {
  const fields = [
    ["siteType", "網站類型"],
    ["summary", "專案一句話"],
    ["strategy", "產品策略"],
    ["audiences", "目標受眾與使用情境"],
    ["primaryCta", "主要行動"],
    ["secondaryCta", "次要行動"],
    ["value", "產品價值與信任依據"],
    ["sections", "頁面結構與行動流程"],
    ["acceptance", "功能驗收條件"],
    ["visual", "品牌語氣與感受"],
    ["constraints", "限制與暫定決策"],
    ["materials", "已知素材"]
  ];
  const format = {
    atlasBrief: 1, siteType: "", summary: "", strategy: [], audiences: [],
    primaryCta: "", secondaryCta: "", value: [], sections: [], acceptance: [], visual: [],
    constraints: [], materials: [], references: [], pending: []
  };

  const lines = value => (Array.isArray(value) ? value : [value])
    .filter(item => typeof item === "string" && item.trim())
    .map(item => item.trim());
  const materialLine = material => [material.name, material.purpose, material.status].filter(Boolean).join("｜");
  const fieldLines = (brief, key) => key === "materials" ? brief.materials.map(materialLine) : lines(brief[key]);

  function parse(raw) {
    const text = raw.trim();
    if (!text) return { kind: "empty" };
    const fence = /(?:^|\n)```(?:json[ \t]*\r?\n|[ \t]*\r?\n(?=\s*[\[{]))([\s\S]*?)```/i;
    const fenced = text.match(fence);
    const jsonArray = /^\[\s*(?:[\[\]{"\d-]|(?:true|false|null)\b)/;
    const looksLikeJson = !!fenced || text.startsWith("{") || jsonArray.test(text) || /(?:^|\n)```json[ \t]*(?:\r?\n|$)/i.test(text);
    if (!looksLikeJson) return { kind: "markdown" };

    let data;
    try {
      data = JSON.parse(fenced ? fenced[1] : text);
    } catch {
      return { kind: "invalid", errors: ["JSON 語法有誤，請檢查括號、引號或轉貼完整的 JSON。"] };
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return { kind: "invalid", errors: ["Atlas Brief 必須是一個 JSON 物件。"] };
    }
    if (data.atlasBrief !== 1) {
      return { kind: "invalid", errors: ["atlasBrief 須使用數字 1。"] };
    }

    const errors = [];
    const brief = { atlasBrief: 1 };
    const string = (value, path, required = false) => {
      if (value === undefined && !required) return "";
      if (typeof value === "string" && (!required || value.trim())) return value.trim();
      errors.push(path + (required ? " 需要填入文字。" : " 須為文字。"));
      return "";
    };
    const array = (value, path) => {
      if (value === undefined) return [];
      if (Array.isArray(value)) return value;
      errors.push(path + " 須為陣列。");
      return [];
    };
    const object = (value, path) => {
      if (value && typeof value === "object" && !Array.isArray(value)) return true;
      errors.push(path + " 須為物件。");
      return false;
    };

    for (const [key, defaultValue] of Object.entries(format)) {
      if (key === "atlasBrief") continue;
      if (typeof defaultValue === "string") {
        if (key === "summary" && data[key] === undefined) errors.push("缺少 summary 欄位。");
        brief[key] = string(data[key], key);
      } else if (!["materials", "references", "pending"].includes(key)) {
        brief[key] = array(data[key], key).map((item, index) => string(item, key + "[" + index + "]")).filter(Boolean);
      }
    }

    brief.materials = array(data.materials, "materials").flatMap((item, index) => {
      const path = "materials[" + index + "]";
      if (typeof item === "string") {
        const parts = item.split("｜");
        const [name, purpose, status] = parts.length === 3 ? parts.map(part => part.trim()) : [item.trim(), "", ""];
        return name ? [{ name, purpose, status }] : [];
      }
      if (!object(item, path)) return [];
      return [{
        name: string(item.name, path + ".name", true),
        purpose: string(item.purpose, path + ".purpose"),
        status: string(item.status, path + ".status")
      }];
    });

    brief.references = array(data.references, "references").flatMap((item, index) => {
      const path = "references[" + index + "]";
      if (!object(item, path)) return [];
      const value = string(item.url, path + ".url", true);
      const note = string(item.note, path + ".note");
      if (!value) return [];
      try {
        const url = new URL(value);
        if (url.protocol === "https:" || url.protocol === "http:") return [{ url: url.href, note }];
      } catch {}
      errors.push(path + ".url 需要完整的 HTTP 或 HTTPS 網址。");
      return [];
    });

    const pending = array(data.pending, "pending");
    if (pending.length > 3) errors.push("pending 最多三項，請保留影響最大的事項。");
    brief.pending = pending.flatMap((item, index) => {
      const path = "pending[" + index + "]";
      if (!object(item, path)) return [];
      const stage = item.stage === undefined ? "draft" : item.stage;
      if (stage !== "draft" && stage !== "launch") errors.push(path + ".stage 須為 draft 或 launch。");
      return [{
        question: string(item.question, path + ".question", true),
        stage,
        material: string(item.material, path + ".material")
      }];
    });
    const extras = Object.keys(data).filter(key => !Object.hasOwn(format, key));
    if (extras.length) errors.push("請將額外欄位的內容整理進現有欄位。未識別的欄位為 " + extras.join("、") + "。");
    return errors.length ? { kind: "invalid", errors } : { kind: "brief", brief };
  }

  const plainLine = value => value.trim().replace(/\r?\n\s*/g, " ");
  function toMarkdown(brief) {
    const sections = [];
    for (const [key, label] of fields) {
      const items = fieldLines(brief, key);
      if (!items.length) continue;
      const text = items.map((item, index) => (key === "sections" ? (index + 1) + ". " : "- ") + plainLine(item)).join("\n");
      sections.push("## " + label + "\n" + text);
    }
    if (brief.references.length) {
      sections.push("## 參考網址\n" + brief.references.map(item => "- " + item.url + (item.note ? "｜" + plainLine(item.note) : "")).join("\n"));
    }
    if (brief.pending.length) {
      sections.push("## 待確認事項\n" + brief.pending.map(item =>
        "- " + (item.stage === "launch" ? "上線前確認" : "影響首版") + "｜" + plainLine(item.question) +
        (item.material ? "（可補 " + plainLine(item.material) + "）" : "")
      ).join("\n"));
    }
    return sections.join("\n\n");
  }

  globalThis.AtlasBrief = { fields, format, parse, fieldLines, toMarkdown };
})();
