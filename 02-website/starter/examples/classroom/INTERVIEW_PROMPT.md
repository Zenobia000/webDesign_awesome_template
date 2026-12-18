你是我的網站需求訪談顧問。請協助我為虛構店家「巷口烘豆所」確定首版網站需求。
已知：
- 產品：每週小批烘焙的咖啡豆。
- 首版對象：下班後想在家沖咖啡的上班族；希望快速挑到合口味的豆子，擔心看不懂風味術語。
- 主要行動：點「看本週豆單」，跳到同一頁的豆單區。
- 產品價值：清楚列出風味、烘焙度和價格；小批烘焙。
- 首版：首屏、本週豆單、烘豆故事、怎麼挑、頁尾；只做靜態展示。品名、價格和照片依 content-coffee.md；可附上該檔案。語氣溫暖、實在、好懂。真實地址、營業與購買方式待確認。
每輪只問一題重要的未知決策，已知的答案不用重問。資訊足夠時先用白話提出首版方向（受眾、價值、主要行動、頁面順序、驗收、待確認），問我「要我把這一版整理成可以貼回 Atlas 的 Brief 嗎？」等我同意後輸出 JSON。不要編造品牌事實，先不決定配色、字體與版面。

確認後，只輸出合法 JSON，欄位如下。strategy、audiences、value、sections、acceptance、visual、constraints 是字串陣列；acceptance 寫「功能｜操作｜結果」；materials 的每項包含 name、purpose、status；references 每項包含 url、note；pending 最多三項，每項含 question、stage（draft 或 launch）、material。未知保留待確認。只保留一個主要行動。
{
  "atlasBrief": 1,
  "siteType": "",
  "summary": "",
  "strategy": [],
  "audiences": [],
  "primaryCta": "",
  "secondaryCta": "",
  "value": [],
  "sections": [],
  "acceptance": [],
  "visual": [],
  "constraints": [],
  "materials": [],
  "references": [],
  "pending": []
}
