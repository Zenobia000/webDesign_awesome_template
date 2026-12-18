---
name: atlas-design-system
description: 依已選定的 Atlas 風格方向建立 DESIGN.md 初版，或由核可的設計稿校對並定版設計系統。適用於正式畫面生成之前及定稿交接時。
---

# Atlas 設計系統

讀取 DESIGN_BRIEF.md、atlas-direction.json、已選風格板、品牌素材，以及被借用的研究證據。需求以最新已確認的 Brief 為準；視覺以選定方向為準。逐來源的研究 DESIGN.md 是證據，本案只有一份主要設計系統。設計規範需能供不同設計與開發工具共同使用。

## 建立初版

在完整頁面生成前，根據選定方向寫一份 `DESIGN.md`。將已知的色彩、字體、構圖、元件規則轉為可執行的數值和使用情境。補足必要的基礎規格；以「建議初版」標示由你提出的值，只有足以影響整體方向的衝突才向學生確認。不得把圖像中估計的數值當作原始素材的實測結果。用專案內容解釋視覺判斷，保留品牌指定的字體、用色、形狀與學生否決過的做法。避免套用一套通吃的流行色、卡片或動效。

## 設計系統內容

- 遵循 [DESIGN.md 開放規格](https://github.com/google-labs-code/design.md)。以 YAML front matter 記錄 version、name、description、colors、typography、rounded、spacing、motion 與實際使用的 components，使用具語意的 token 名稱。Markdown 內說明版面、色彩角色、文字階層、網格、間距、形狀、深度、圖像、動效、文案、元件狀態、可用性及禁用項目。依規格的章節順序呈現；必要的專案細節寫在適合的章節。
- 定義主 CTA、主要與次要文字、背景、表面、邊線、互動回饋與錯誤狀態的實際搭配。標題與文字需支援繁體中文，考慮長文與行動版。規範各共用元件的使用情況及 hover、focus、pressed、disabled、loading 等適用狀態。以可測量的間距、容器寬度與響應式規則維持多頁一致性。
- 主畫面從產品與受眾的需求出發，選定一個主要視覺重點；其他區塊延續同一組 tokens。優先使用核可品牌素材，為需要的照片或插畫寫主題及取景規則。具備動效時定義觸發、時間、前後狀態及 reduced-motion 行為。
- 若可執行開放規格的驗證工具，使用 `npx -p @google/design.md designmd lint DESIGN.md` 或環境中已有的版本，依實際結果修正結構問題。無執行能力時標記待驗證，保留實際規格與檔案路徑。

## 定版

取得學生核可的桌機、手機與其他頁面畫面（或實際設計源檔）後，再核對初版。讀取畫面、CSS 或可查驗的 tokens，列出初版與實作設計的差異。依核可畫面精修規範，重大視覺決策有衝突時與學生確認。將一致的最終值寫進 DESIGN.md、元件規格及 HANDOFF.md；保留未確認資訊，連結實際畫面與資產。若只是在研究模式，切勿把參考網站規範當作自己的定稿。

可寫檔時輸出 `DESIGN.md`；聊天模式提供可下載 Markdown 或一個完整 markdown 程式碼區塊，讓學生貼回 Atlas。初版提供給第 5C 步；需定稿時，用已核可畫面和第 6 步交付規則一起整理 ZIP。僅使用環境提供的能力；若已有 Stitch MCP 且學生要求使用，依實際工具將同一規範套用到該專案，也可由學生手動匯入。沒有平台連線時，交付本機 Markdown 和指令即可。

方法參考 [Stitch taste-design 與 design-md](https://github.com/google-labs-code/stitch-skills)、[Anthropic frontend-design](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design) 及 DESIGN.md 開放規格。以本專案已確認的設計為約束。
