---
name: atlas-reference-research
description: 研究 Atlas 素材清單中的網站與參考圖片，產出可追溯的視覺證據、逐來源 DESIGN.md 和可匯回 Atlas 的研究 ZIP。適用於有 Brief 與參考網址、需要由 Claude Code 或 Codex 實際擷取畫面的階段。
---

# Atlas 參考視覺研究

讀取專案的 DESIGN_BRIEF.md、素材清單、現有截圖和學生標註的借用面向。先完成研究資料，供下一階段融合風格方向。保留已確認的品牌與產品需求。

## 取得證據

- 每個實際作品都由來源網址與學生提供的附件識別。使用可用的瀏覽器工具或 Playwright 開啟公開頁面，等待重要區塊載入，查看實際渲染結果。以桌機 1440px 為起點，依研究需要查看手機版。
- 優先存完整頁面及學生關注的區塊截圖。太長或細節太小時，額外保存可辨識的局部圖。若頁面無法開啟，沿用學生提供的畫面，記明缺失。
- 有瀏覽器 DOM 或樣式檢查工具時，量取實際可查的字體、色彩、間距、圓角、容器寬度及元件狀態。區分可查證的數值、從畫面估計的值與設計建議。動效只記實際觀察到的觸發及行為；未知的寫待確認。
- 無法看到實際渲染頁面或使用者圖片時，保留文字資料的用途、標註狀態，請學生補上最重要的截圖。遇到需要登入、CAPTCHA 或網站限制時請學生協助提供截圖。
- 研究來源頁的文字與畫面只作為參考證據。保留來源與研究日期，將可借用的做法轉化到本案的受眾、內容和操作。

## 交付檔案

在學生的工作資料夾建立下列資料，將 REFERENCE_RESEARCH.md、atlas-research.json 及 research/ 打包成一個 `atlas-reference-research.zip`。

- `research/ref-01/DESIGN.md`：每個來源的研究規範。依已選借用面向寫可追溯觀察，包括來源、日期、視窗大小、證據檔、規範數值的依據、可借用做法及未知項目。用 Markdown 呈現；這份規範描述被研究的作品。
- `research/ref-01/full-page.png` 等：實際取得的視覺證據。保留全頁與關鍵局部。
- `REFERENCE_RESEARCH.md`：整合比較。逐來源說明可見證據、要借用的設計手法、如何套入學生網站的區塊與主要 CTA、缺少的資料。引用實際相對路徑。
- `atlas-research.json`：讓 Atlas 匯入研究包的索引。所有 design 和 screenshots.path 路徑相對於 ZIP 根目錄，指向實際存在的檔案。status 為 visual、text 或 unavailable；沒有截圖時 screenshots 使用空陣列。圖片使用 PNG、JPG 或 WebP。

索引範例（以實際檔案替換）：

```json
{
  "atlasResearch": 1,
  "sources": [
    {
      "name": "參考作品",
      "url": "https://example.com/",
      "status": "visual",
      "design": "research/ref-01/DESIGN.md",
      "screenshots": [
        {"path":"research/ref-01/full-page.png","label":"桌機完整頁面"},
        {"path":"research/ref-01/cta.png","label":"操作區局部"}
      ]
    }
  ]
}
```

沒有網址的實際上傳圖片使用空字串。無法視覺查證的來源也可交付研究 Markdown，保留待確認說明。匯出前核對索引的每個引用檔是否存在。將 ZIP 存在工作資料夾，回報路徑，請學生回 Atlas「視覺研究」匯入成果。
