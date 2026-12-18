// Inspect an exported design ZIP through its directory and small text documents.
// File presence is evidence of delivery, not proof of visual or functional correctness.
(() => {
  const ignored = /(^|\/)(?:__MACOSX|\.git|\.agents|\.claude|\.gemini|node_modules|skills|research(?:-notes)?|references|prompts)(?:\/|$)/i;
  const image = /\.(?:png|jpe?g|webp|avif|gif)$/i;
  const source = /\.(?:html?|jsx|tsx|vue|svelte)$/i;
  const screenFolder = /(^|\/)(?:screenshots?|screens?|mockups?|previews?|designs?|frames?)(?:\/|$)/i;
  const media = /\.(?:png|jpe?g|webp|avif|gif|svg|mp4|webm|glb|woff2?|ttf|otf)$/i;
  const basename = path => path.split('/').pop();
  const matchName = (path, name) => basename(path).toLowerCase().replace(/^\d+-/, '') === basename(name).toLowerCase().replace(/^\d+-/, '');
  const list = entries => entries.map(entry => entry.path);
  const row = (id, label, required, status, detail, entries = []) => ({id, label, required, status, detail, paths: list(entries)});

  function designCoverage(text) {
    const groups = [
      ['色彩', /(?:^\s*colors\s*:|^#+\s*(?:colors?|色彩|配色))/im, /#[0-9a-f]{3,8}\b/i],
      ['字體', /(?:^\s*typography\s*:|^#+\s*(?:typography|字體|排版))/im],
      ['版面與間距', /(?:^\s*spacing\s*:|^#+\s*(?:layout|spacing|版面|間距))/im],
      ['元件', /(?:^\s*components\s*:|^#+\s*(?:components?|元件))/im]
    ];
    return groups.filter(([,heading,value]) => !heading.test(text) || (value && !value.test(text))).map(([label]) => label);
  }

  async function inspect(entries, readText, options = {}) {
    const files = entries.filter(entry => entry.size > 0 && !ignored.test(entry.path) && !/(^|\/)\._/.test(entry.path));
    // Ignore component-local README files when locating project-level documentation.
    const docs = files.filter(entry => !/(^|\/)(?:components?|assets|fonts|licenses|api)(?:\/|$)/i.test(entry.path));
    const pickDocs = name => docs.filter(entry => basename(entry.path).toLowerCase() === name.toLowerCase())
      .sort((a,b) => a.path.split('/').length - b.path.split('/').length);
    async function document(id, label, names, required, guidance, coverage) {
      const matches = names.flatMap(pickDocs);
      if (!matches.length) return row(id,label,required,required?'missing':'optional',guidance);
      const first = matches[0];
      try {
        const content = (await readText(first)).trim();
        if (!content) return row(id,label,required,'missing','檔案只有空白，請補上實際內容。',matches);
        if (matches.filter(entry => basename(entry.path).toLowerCase() === basename(first.path).toLowerCase()).length > 1) {
          return row(id,label,required,'review','找到多份文件，請確認哪一份是專案定稿。',matches);
        }
        const gaps = coverage ? coverage(content) : [];
        return row(id,label,required,gaps.length?'review':'found',gaps.length?'已附文件，需確認 '+gaps.join('、')+' 是否有完整規範。':'已找到非空白文件，交接時核對內容與定稿。',matches);
      } catch {
        return row(id,label,required,'review','已找到檔案，瀏覽器無法讀取內容，請在 VS Code 核對。',matches);
      }
    }
    const screenshots = files.filter(entry => image.test(entry.path) && (screenFolder.test(entry.path) || (!/(^|\/)(?:assets|brand_assets|images|fonts)(?:\/|$)/i.test(entry.path) && /desktop|mobile|1440|390|桌機|手機|screenshot|mockup/i.test(basename(entry.path)))));
    const desktopPattern = /desktop|1440|桌機|桌面|電腦/i;
    const mobilePattern = /mobile|390|375|手機|行動版/i;
    function screen(id,label,pattern) {
      const matches = screenshots.filter(entry => pattern.test(entry.path));
      const pageShots = matches.filter(entry => !/(^|[\/_.-])components?([\/_.-]|$)/i.test(entry.path));
      const unclassified = screenshots.filter(entry => !desktopPattern.test(entry.path) && !mobilePattern.test(entry.path));
      if (pageShots.length) return row(id,label,true,'found','已找到對應尺寸的畫面檔名，請核對是否為核可頁面。',pageShots);
      if (matches.length || unclassified.length) return row(id,label,true,'review',matches.length?'找到元件畫面；請確認是否另有完整頁面定稿。':'有畫面檔，但檔名無法辨認尺寸。請核對或補上清楚標示的畫面。',matches.length?matches:unclassified);
      return row(id,label,true,'missing','請附上核可的完整頁面截圖，檔名標示 '+(id==='desktop'?'desktop 或 1440':'mobile 或 390')+'。');
    }
    const rows = await Promise.all([
      document('overview','專案說明 · README',['README.md','README.txt'],true,'補上用途、版本、入口與待辦事項。'),
      document('design','設計系統 · DESIGN.md',['DESIGN.md'],true,'補上定稿的色彩、字體、間距、元件及使用規則。',designCoverage),
      document('handoff','實作交接 · HANDOFF.md',['HANDOFF.md'],true,'補上頁面、主要行動、互動狀態與驗收條件。',text=>/acceptance|驗收|預期結果|expected (?:outcome|result)/i.test(text)?[]:['操作驗收條件']),
      screen('desktop','桌機頁面定稿',desktopPattern),
      screen('mobile','手機頁面定稿',mobilePattern)
    ]);
    const planned = options.planned || [];
    const brands = options.brands || [];
    const expectedAssets = [...new Set([...brands,...planned.map(item => item.file).filter(Boolean)])];
    if (planned.length) rows.push(await document('assetPlan','素材規劃 · ASSETS.md',['ASSETS.md'],true,'補上素材規劃與實際檔案路徑。'));
    const mediaFiles = files.filter(entry => media.test(entry.path) && !screenFolder.test(entry.path));
    const missingNames = expectedAssets.filter(name => !files.some(entry => matchName(entry.path,name)));
    const pending = planned.filter(item => !item.file).map(item => item.name);
    rows.push(row('assets','品牌與頁面素材',expectedAssets.length>0||planned.length>0,
      missingNames.length||pending.length?'review':mediaFiles.length?'found':'optional',
      missingNames.length||pending.length?'定稿 ZIP 中未找到：'+missingNames.concat(pending).join('、')+'。請核對 Atlas 設計包或補齊實際成品。':mediaFiles.length?'已附素材，請核對用途與使用權。':'依網站需要提供 Logo、圖片、字型或媒體。',mediaFiles));
    const sources = files.filter(entry => source.test(entry.path) || /(?:^|\/)(?:components?|ui)\/.*\.(?:js|ts|css)$/i.test(entry.path));
    rows.push(row('components','原型／元件來源',false,sources.length?'found':'optional',sources.length?'可在 VS Code 閱讀或開啟對應原型。':'如果設計工具有提供 HTML、元件或原型源檔，可一併交付。',sources));
    const tokens = files.filter(entry => /(?:^|\/)(?:tokens?|theme|variables|design-tokens)\.(?:css|json|ya?ml)$/i.test(entry.path));
    rows.push(row('tokens','可重用的 Tokens',false,tokens.length?'found':'optional',tokens.length?'可供開發重用；核對和 DESIGN.md 一致。':'有需要時可由 DESIGN.md 轉出 CSS 或 JSON。',tokens));
    const licenses = files.filter(entry => /(?:^|\/)(?:licenses?\/|licen[cs]e(?:\.|$)|ofl[-.]|notice\.|attribution\.)/i.test(entry.path));
    rows.push(row('licenses','素材授權與來源',false,licenses.length?'found':'optional',licenses.length?'已附授權或來源文件。':'使用外部素材與字型時，請記錄可使用的範圍及來源。',licenses));
    return rows;
  }
  function report(rows, filename) {
    return ['# Atlas 設計交付檢查','ZIP：'+filename,'此清單依實際檔名、檔案大小及可讀文字初步檢查；畫面與功能需要在設計工具或 VS Code 核對。',
      ...rows.map(item=>`- ${item.label}｜${{found:'已找到',review:'待核對',missing:'缺少',optional:'選用'}[item.status]}${item.required?'（必要）':''}｜${item.detail}${item.paths.length?'\n  '+item.paths.join('、'):''}`)].join('\n')+'\n';
  }
  globalThis.AtlasDeliverable = { inspect, report, designCoverage };
})();
