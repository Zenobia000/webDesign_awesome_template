/* Immersive demo page for the Atlas studio (DNA / Color / Design system).
 * A fictional DTC single-product page (霧嶺咖啡), modelled on the structure of
 * modern product pages — not a copy of any real brand.
 *
 * Colours come only from role tokens set by design():
 * --bg-demo --surface --text --muted --border --primary --onPrimary --secondary
 * --onSecondary --accent --success --warning --error --info, plus --gap --radius
 * --shadow --speed --title-font --weight --body-font.
 *
 * data-part    → colour role, inspected by index.html
 * data-anatomy → page element, explained by demo/immersive.js (X-ray mode)
 */
(() => {
  let h;
  const IMG = "img/pdp/";

  function Button({ text, ghost, inverse, part }) {
    const cls = "action" + (ghost ? " ghost" : "") + (inverse ? " inverse" : "");
    return h("a", { className: cls, "data-part": part || (ghost ? "border" : "primary"), href: "#buy" }, text);
  }
  function Badge({ text, tone }) {
    return h("span", { className: "badge " + tone, "data-part": tone }, text);
  }
  function Stars() {
    return h("span", { className: "stars", "data-part": "accent", "aria-label": "5 顆星" }, "★★★★★");
  }
  function Announcement({ data }) {
    return h("div", { className: "notice", "data-part": "secondary", "data-anatomy": "announcement" }, data);
  }
  function Nav({ data, brand }) {
    return h("header", { className: "nav", "data-part": "border", "data-anatomy": "nav" },
      h("b", { className: "brandname" }, h("i", { "data-part": "primary" }), brand),
      h("nav", {}, ...data.links.map((x, i) => h("span", { key: i }, x))),
      h("div", { className: "navicons" }, h("span", {}, "搜尋"), h("span", {}, "帳戶"),
        h("span", { className: "cart" }, "購物車 ", h("b", { "data-part": "primary" }, "2"))));
  }
  function Gallery({ images, main }) {
    return h("div", { className: "gallery", "data-anatomy": "gallery" },
      h("div", { className: "mainimg", "data-part": "secondary" },
        h("img", { src: IMG + main, alt: "霧嶺季節單品豆", "data-gallery-main": "" }),
        h("span", { className: "tag", "data-part": "surface" }, "2026 春季批次")),
      h("div", { className: "thumbs" }, ...images.map((src, i) =>
        h("button", { key: i, type: "button", "data-thumb": IMG + src, "aria-pressed": String(src === main), "aria-label": "看第 " + (i + 1) + " 張" },
          h("img", { src: IMG + src, alt: "" })))));
  }
  function Options({ data }) {
    return h("div", { className: "options", "data-anatomy": "variant" }, ...data.map((g, i) =>
      h("div", { key: i, className: "optgroup" }, h("small", { "data-part": "muted" }, g[0]),
        h("div", { className: "seg", "data-group": g[0] }, ...g[1].map((o, j) =>
          h("button", { key: j, type: "button", "data-choice": "", "aria-pressed": String(j === 0), "data-part": j === 0 ? "text" : "border" }, o))))));
  }
  function Purchase({ data }) {
    return h("div", { className: "purchase", "data-group": "purchase", "data-anatomy": "purchase" }, ...data.map((p, i) =>
      h("button", { key: i, type: "button", className: "plan", "data-choice": "", "data-price": p.price, "aria-pressed": String(i === 0), "data-part": "surface" },
        h("span", { className: "radio", "data-part": "primary" }),
        h("span", { className: "plantext" }, h("strong", {}, p.name), h("small", { "data-part": "muted" }, p.note)),
        h("span", { className: "planprice" }, p.save ? h(Badge, { text: p.save, tone: "success" }) : null,
          p.was ? h("s", { "data-part": "muted" }, p.was) : null, h("strong", {}, p.price)))));
  }
  function BuyBox({ p }) {
    return h("div", { className: "buybox", id: "buy", "data-anatomy": "buybox" },
      h("small", { className: "crumbs", "data-part": "muted", "data-anatomy": "breadcrumb" }, "商店　/　咖啡豆　/　季節單品"),
      h("h1", { className: "headline", "data-part": "text" }, p.title),
      h("div", { className: "rating", "data-anatomy": "rating" }, h(Stars, {}), h("strong", {}, p.rating), h("span", { "data-part": "muted" }, "（" + p.reviews + " 則評價）")),
      h("p", { className: "description", "data-part": "muted" }, p.desc),
      h("div", { className: "notes" }, ...p.notes.map((n, i) => h("span", { key: i, className: "note", "data-part": "secondary" }, n))),
      h(Options, { data: p.options }),
      h(Purchase, { data: p.purchase }),
      h("div", { className: "cartrow", "data-anatomy": "cta" },
        h("div", { className: "qty", "data-part": "border" }, h("button", { type: "button", "data-qty": "-1" }, "−"), h("output", { "data-qty-out": "" }, "1"), h("button", { type: "button", "data-qty": "1" }, "+")),
        h("a", { className: "action wide", "data-part": "primary", href: "#buy" }, "加入購物車　·　", h("span", { "data-price-out": "" }, p.purchase[0].price))),
      h("blockquote", { className: "pull", "data-part": "surface" }, h("p", {}, p.quote[0]), h("small", { "data-part": "muted" }, p.quote[1])),
      h("div", { className: "trust", "data-anatomy": "trust" }, ...p.trust.map((t, i) => h("span", { key: i }, h("i", { "data-part": "success" }, "✓"), t))),
      h("div", { className: "accordion", "data-anatomy": "accordion" }, ...p.details.map((d, i) =>
        h("details", { key: i, "data-part": "border" }, h("summary", {}, d[0]), h("p", { "data-part": "muted" }, d[1])))));
  }
  function Head({ eyebrow, title, desc }) {
    return h("div", { className: "shead" }, h("small", { className: "pill", "data-part": "border" }, eyebrow), h("h2", { "data-part": "text" }, title), desc ? h("p", { "data-part": "muted" }, desc) : null);
  }
  function Origins({ data }) {
    return h("section", { className: "sec origins", "data-anatomy": "origins" },
      h(Head, data.head),
      h("div", { className: "orgrid" },
        h("ol", { className: "orlist" }, ...data.items.map((o, i) =>
          h("li", { key: i, "data-origin": String(i), className: i === 0 ? "on" : "", "data-part": "border" },
            h("small", { "data-part": "accent" }, "0" + (i + 1)), h("strong", {}, o.name), h("span", { "data-part": "muted" }, o.region)))),
        h("div", { className: "orstage", "data-part": "secondary" }, ...data.items.map((o, i) =>
          h("figure", { key: i, "data-origin-panel": String(i), className: i === 0 ? "on" : "" },
            h("img", { src: IMG + o.img, alt: o.name + " 產區", loading: "lazy" }),
            h("figcaption", { "data-part": "surface" }, h("strong", {}, o.name + "　" + o.region), h("p", { "data-part": "muted" }, o.text),
              h("div", { className: "notes" }, ...o.notes.map((n, j) => h("span", { key: j, className: "note" }, n)))))))));
  }
  function Included({ data }) {
    return h("section", { className: "sec included", "data-anatomy": "included" }, h(Head, data.head),
      h("div", { className: "incgrid" },
        h("div", { className: "incimg", "data-part": "secondary" }, h("img", { src: IMG + data.img, alt: "訂閱禮盒內容", loading: "lazy" })),
        h("div", { className: "inclist" }, ...data.items.map((c, i) =>
          h("article", { key: i, className: "tile", "data-part": "surface" }, h("small", { "data-part": "accent" }, "0" + (i + 1)), h("strong", {}, c[0]), h("p", { "data-part": "muted" }, c[1]))))));
  }
  function Process({ data }) {
    return h("section", { className: "sec process", "data-anatomy": "process" }, h(Head, data.head),
      h("div", { className: "prgrid" },
        h("div", { className: "prtabs" }, ...data.items.map((s, i) =>
          h("button", { key: i, type: "button", "data-step-tab": String(i), "aria-pressed": String(i === 0) }, h("small", { "data-part": "accent" }, "0" + (i + 1)), s[0]))),
        h("div", { className: "prstage", "data-part": "secondary" },
          h("img", { src: IMG + data.img, alt: "沖煮流程", loading: "lazy" }),
          ...data.items.map((s, i) => h("p", { key: i, "data-step-panel": String(i), className: "prtext" + (i === 0 ? " on" : ""), "data-part": "surface" }, s[1])))));
  }
  function Report({ data }) {
    return h("section", { className: "sec report", "data-anatomy": "report" },
      h("div", { className: "rpcopy" }, h(Head, data.head), h(Button, { text: "下載風味卡 PDF", ghost: true })),
      h("div", { className: "rpcard", "data-part": "surface" },
        h("div", { className: "rptop" }, h("div", {}, h("small", { "data-part": "muted" }, "風味分數"), h("strong", { className: "score", "data-part": "primary" }, data.score, h("span", { "data-part": "muted" }, " / 10"))),
          h(Badge, { text: "本季推薦", tone: "info" })),
        h("div", { className: "bars" }, ...data.bars.map((b, i) =>
          h("div", { key: i, className: "bar" }, h("span", {}, b[0]), h("i", { "data-part": "border" }, h("b", { style: { width: b[1] * 10 + "%" }, "data-part": i === 0 ? "primary" : "accent" })), h("strong", {}, String(b[1])))))));
  }
  function Reviews({ data }) {
    return h("section", { className: "sec reviews", "data-anatomy": "reviews" }, h(Head, data.head),
      h("div", { className: "rvgrid" },
        h("div", { className: "rvsum", "data-part": "surface" }, h("strong", { className: "big" }, data.score), h(Stars, {}), h("small", { "data-part": "muted" }, data.count + " 則評價"),
          ...data.dist.map((d, i) => h("div", { key: i, className: "dist" }, h("span", {}, (5 - i) + " ★"), h("i", { "data-part": "border" }, h("b", { style: { width: d + "%" }, "data-part": "accent" })), h("small", { "data-part": "muted" }, d + "%")))),
        h("div", { className: "rvlist" }, ...data.items.map((r, i) =>
          h("blockquote", { key: i, "data-part": "surface" },
            h("div", { className: "rvhead" }, h(Stars, {}), h(Badge, { text: "已購買", tone: "success" })),
            h("strong", {}, r[0]), h("p", { "data-part": "muted" }, r[1]), h("small", { "data-part": "muted" }, r[2]))))));
  }
  function Faq({ data }) {
    return h("section", { className: "sec faq", "data-anatomy": "faq" }, h(Head, data.head),
      h("div", {}, ...data.items.map((f, i) => h("details", { key: i, "data-part": "border" }, h("summary", {}, f[0]), h("p", { "data-part": "muted" }, f[1])))));
  }
  function Band({ data }) {
    return h("section", { className: "band", "data-part": "primary", "data-anatomy": "band" },
      h("div", {}, h("h2", {}, data.title), h("p", {}, data.text)), h(Button, { text: data.cta, inverse: true, part: "onPrimary" }));
  }
  function Footer({ data, brand }) {
    return h("footer", { className: "foot", "data-part": "border", "data-anatomy": "footer" },
      h("div", { className: "fcols" },
        h("div", {}, h("b", { className: "brandname" }, h("i", { "data-part": "primary" }), brand), h("p", { "data-part": "muted" }, data.about),
          h("div", { className: "subscribe", "data-anatomy": "newsletter" }, h("span", { "data-part": "border" }, "你的 Email"), h(Button, { text: "訂閱" }))),
        ...data.cols.map((c, i) => h("div", { key: i }, h("strong", {}, c[0]), ...c[1].map((x, j) => h("span", { key: j, "data-part": "muted" }, x))))),
      h("small", { "data-part": "muted" }, data.legal));
  }
  function StickyBar({ p, img }) {
    return h("div", { className: "stickybar", "data-part": "surface", "data-anatomy": "sticky" },
      h("img", { src: IMG + img, alt: "" }),
      h("div", {}, h("strong", {}, p.title.replace("\n", "")), h("small", { "data-part": "muted" }, "訂閱每 2 週　·　", h("span", { "data-price-out": "" }, p.purchase[0].price))),
      h("a", { className: "action", "data-part": "primary", href: "#buy" }, "加入購物車"));
  }
  function Example({ site, design, thumb = false }) {
    const d = site.page;
    const main = { hills: "morning.webp", print: "beans.webp", chart: "hero.webp" }[design.art] || "hero.webp";
    const images = [main, ...d.gallery.filter(x => x !== main)].slice(0, 5);
    return h("div", { className: "demo", style: design.vars },
      h("div", { className: ["page", "pdp", thumb ? "thumb" : "", ...design.effects].join(" ") },
        h(Announcement, { data: d.announcement }),
        h(Nav, { data: d.nav, brand: d.brand }),
        h("section", { className: "pdpmain", "data-part": "bg", "data-anatomy": "pdp" }, h(Gallery, { images, main }), h(BuyBox, { p: d.product })),
        ...(thumb ? [] : [
          h(Origins, { data: d.origins }), h(Included, { data: d.included }), h(Process, { data: d.process }),
          h(Report, { data: d.report }), h(Reviews, { data: d.reviews }), h(Faq, { data: d.faq }),
          h(Band, { data: d.band }), h(Footer, { data: d.footer, brand: d.brand }), h(StickyBar, { p: d.product, img: "hero.webp" })])));
  }

  const page = {
    brand: "霧嶺咖啡",
    announcement: "滿 NT$1,200 免運　·　每週二新鮮烘焙、隔日出貨",
    nav: { links: ["商店", "產地故事", "沖煮指南", "訂閱方案"] },
    gallery: ["hero.webp", "beans.webp", "brew.webp", "kit.webp", "morning.webp"],
    product: {
      title: "霧嶺季節單品豆", rating: "4.9", reviews: "312",
      desc: "每季從四個高海拔產區挑一支最好的批次，小量烘焙後 3 天內寄到你家。明亮的柑橘酸、茉莉花香，尾韻像蜂蜜。",
      notes: ["柑橘", "茉莉", "蜂蜜", "淺中焙"],
      options: [["烘焙度", ["淺焙", "淺中焙", "中焙"]], ["研磨", ["原豆", "手沖", "義式"]], ["重量", ["200g", "500g"]]],
      purchase: [{ name: "訂閱　每 2 週", note: "隨時暫停或取消", price: "NT$468", was: "NT$550", save: "省 15%" }, { name: "單次購買", note: "嘗鮮一包", price: "NT$550" }],
      quote: ["「打開袋子那一刻的香氣，是超市咖啡給不了的。」", "— 陳小姐，訂閱 14 個月"],
      trust: ["烘焙後 3 天內送達", "免運費", "不滿意免費換豆"],
      details: [["你會收到什麼", "一包季節單品豆、風味卡與沖煮參數，訂閱另附每季產區故事。"], ["配送與退換", "每週二烘焙、週三出貨。收到 7 天內不滿意，可免費換豆一次。"], ["保存方式", "開封後擠出空氣封緊，放在陰涼處，建議 4 週內喝完。"]]
    },
    origins: {
      head: { eyebrow: "ORIGINS", title: "一杯咖啡，從哪裡來。", desc: "四個產區輪流登場。移到產區名稱上，看看它的風土與風味。" },
      items: [
        { name: "衣索比亞", region: "耶加雪菲", img: "ethiopia.webp", text: "海拔 2,000 公尺的小農合作社，日曬處理帶出明亮果香。", notes: ["檸檬", "茉莉", "紅茶"] },
        { name: "哥倫比亞", region: "薇拉", img: "colombia.webp", text: "雨季與旱季分明，咖啡櫻桃熟成慢，甜感飽滿。", notes: ["焦糖", "紅蘋果", "可可"] },
        { name: "肯亞", region: "涅里", img: "kenya.webp", text: "高架棚日曬，人工翻豆，酸質鮮明有層次。", notes: ["黑醋栗", "葡萄柚", "番茄"] },
        { name: "台灣", region: "阿里山", img: "alishan.webp", text: "霧氣籠罩的山坡，與茶園相鄰，風味乾淨柔和。", notes: ["烏龍", "桂圓", "蜂蜜"] }]
    },
    included: { head: { eyebrow: "WHAT'S INCLUDED", title: "一盒，三樣東西。", desc: "從打開到沖好第一杯，需要的都在裡面。" }, img: "kit.webp",
      items: [["新鮮咖啡豆", "烘焙日期印在袋上，最晚 3 天內寄出。"], ["風味卡", "產區、處理法、建議水溫與粉水比。"], ["沖煮指南", "手沖、法壓、冷萃三種方法，附影片連結。"]] },
    process: { head: { eyebrow: "HOW IT WORKS", title: "小小一包，完整的旅程。" }, img: "brew.webp",
      items: [["選豆", "每季試喝 40 支樣品，只留下一支。"], ["烘焙", "週二小量烘焙，每批 12 公斤。"], ["出貨", "烘焙隔日出貨，2 天內送達。"], ["沖煮", "照風味卡的參數，第一杯就好喝。"], ["調整", "回報喜好，下一季幫你換更合適的豆子。"]] },
    report: { head: { eyebrow: "FLAVOR PROFILE", title: "每一包都附風味檔案。", desc: "用分數說明這支豆子的個性，幫你找到下一包想喝的味道。" }, score: "8.6",
      bars: [["酸質", 8], ["甜感", 7], ["醇厚", 5], ["香氣", 9], ["餘韻", 7]] },
    reviews: { head: { eyebrow: "REVIEWS", title: "喝過的人怎麼說" }, score: "4.9", count: "312", dist: [86, 10, 3, 1, 0],
      items: [["終於喝懂什麼是花香", "照風味卡沖，第一次喝到茉莉的味道，很驚喜。", "林先生　·　訂閱 6 個月"], ["上班族的早晨儀式", "每兩週準時收到，再也不用想要買哪一包。", "王小姐　·　訂閱 1 年"], ["送禮也很體面", "禮盒質感好，朋友收到都問在哪買。", "張先生　·　單次購買"]] },
    faq: { head: { eyebrow: "FAQ", title: "常見問題" },
      items: [["訂閱可以隨時取消嗎？", "可以。在帳戶頁面隨時暫停、改期或取消，不收手續費。"], ["我沒有磨豆機怎麼辦？", "下單時選擇研磨方式，我們會依你的器具磨好再寄出。"], ["可以寄到公司嗎？", "可以，週一到週五皆可收件，也能指定超商取貨。"]] },
    band: { title: "這週二，為你烘一包。", text: "首次訂閱享 85 折，隨時可以取消。", cta: "開始訂閱 ↗" },
    footer: { about: "從四個產區帶來季節的味道。", legal: "© 2026 霧嶺咖啡　示範網站，品牌、商品與評價皆為虛構",
      cols: [["商店", ["季節單品", "配方豆", "器具"]], ["了解", ["產地故事", "沖煮指南", "訂閱說明"]], ["服務", ["配送與退換", "聯絡我們", "企業訂購"]]] }
  };

  // [中文名, 英文名, 這個元素的作用, 設計重點]
  const anatomy = {
    announcement: ["公告列", "Announcement bar", "用一行字傳達全站最重要的優惠或規則。", "只放一則訊息，字要短；不要跟主按鈕搶顏色。"],
    nav: ["導覽列", "Navigation", "讓訪客知道自己在哪、還能去哪。購物車數字提醒還有東西沒結帳。", "左邊品牌、中間主要分類、右邊工具，是最常見也最好懂的排法。"],
    pdp: ["產品主區", "Product hero", "首屏就把「看得到的商品」和「可以買的地方」並排放，減少捲動。", "左圖右文是電商的慣例；手機上改成圖在上、購買區在下。"],
    gallery: ["商品圖庫", "Product gallery", "用多張照片補足文字講不清楚的：包裝、質地、使用情境。", "第一張決定第一印象；縮圖讓訪客自己選想看的角度。點縮圖試試。"],
    breadcrumb: ["麵包屑", "Breadcrumb", "告訴訪客這個商品在網站的哪一層，也方便退回分類。", "字級小、顏色淡，只當路標不搶戲。"],
    rating: ["星等摘要", "Rating summary", "標題下方的星等是最快的社會證明。", "附上評價數量，數字比形容詞更有說服力。"],
    buybox: ["購買區", "Buy box", "把做決定需要的資訊集中在一欄：名稱、價格、規格、按鈕。", "由上到下照決策順序排：這是什麼 → 適合我嗎 → 選規格 → 買。"],
    variant: ["規格選擇", "Variant picker", "讓訪客選出適合自己的版本。", "選中的狀態要一眼看出；選項少時用按鈕，多時才用下拉選單。點點看。"],
    purchase: ["購買方式", "Purchase options", "訂閱與單次購買並排，用「省 15%」引導選擇。", "預設選中你最希望訪客選的方案，並把差價講清楚。點另一個方案，看按鈕價格跟著變。"],
    cta: ["主要行動", "Primary CTA", "整頁最重要的按鈕。數量與價格放在旁邊，按下前就知道要付多少。", "全頁只有一種主按鈕顏色，訪客才找得到下一步。"],
    trust: ["信任標記", "Trust signals", "在按鈕下方回答最後的疑慮：多久到、要運費嗎、不滿意怎麼辦。", "用勾勾與短句，三個以內最好讀。"],
    accordion: ["摺疊說明", "Accordion", "把次要但必要的資訊收起來，讓購買區保持簡潔。", "標題寫成問題或名詞，讓人掃一眼就知道要不要點開。"],
    origins: ["互動清單", "Interactive list", "左邊清單、右邊大圖，移動游標就換內容，讓故事可以被探索。", "適合 4–8 個並列項目；清單要有明顯的選中狀態。移到產區上試試。"],
    included: ["內容物", "What's included", "具體列出會收到什麼，降低「買了才知道」的不確定感。", "配一張實拍圖，比條列文字更有說服力。"],
    process: ["流程步驟", "How it works", "把服務拆成幾個步驟，讓訪客想像使用的過程。", "步驟控制在 3–5 個；點左邊的步驟切換內容。"],
    report: ["數據視覺", "Data visual", "用分數和長條圖把抽象的風味變成看得懂的資訊。", "數字要大、標籤要短；顏色只用主色和一個強調色。"],
    reviews: ["評價區", "Reviews", "別人的經驗比品牌自己說的更可信。", "平均分數＋分布＋幾則代表性評價是最完整的組合；標示「已購買」增加可信度。"],
    faq: ["常見問題", "FAQ", "先回答客服最常被問的問題，減少結帳前的猶豫。", "問題用訪客的口吻寫，答案第一句就給結論。"],
    band: ["行動色帶", "CTA band", "在頁面尾端再給一次行動機會，接住看完整頁才決定的人。", "大面積使用主色時，按鈕改成反白才看得出來。"],
    footer: ["頁尾", "Footer", "收納次要連結、聯絡方式與法律資訊。", "分欄整理；常放電子報訂閱，留住還沒準備購買的人。"],
    newsletter: ["電子報訂閱", "Newsletter signup", "給還沒準備購買的人一個留下聯絡方式的理由。", "一個欄位、一個按鈕，說清楚訂閱後會收到什麼。"],
    sticky: ["浮動購買列", "Sticky add-to-cart", "往下捲時購買區看不到了，浮動列讓按鈕一直在手邊。", "只放商品名、價格、按鈕；捲回購買區時自動隱藏。"]
  };

  const css = String.raw`
.demo{container-type:inline-size;background:var(--bg-demo);color:var(--text);font-family:var(--body-font);line-height:1.6;overflow-wrap:anywhere}
.demo *{box-sizing:border-box}
.demo footer{padding:0;margin:0;border:0;font:inherit;color:inherit}
.demo details[open]>summary{margin-bottom:0}
.demo small{color:inherit;font-size:inherit}
.demo h1,.demo h2,.demo p,.demo figure,.demo dl,.demo dd,.demo ol,.demo ul,.demo blockquote{margin:0}
.demo button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
.demo img{display:block;max-width:100%}
.demo .page{font-size:clamp(13px,1.35cqw,16px);padding:0 4cqw}
.demo .notice{margin:0 -4cqw;padding:.55em 4cqw;background:var(--secondary);color:var(--onSecondary);font-size:.8em;text-align:center;letter-spacing:.02em}
.demo .nav{display:flex;align-items:center;gap:2em;padding:1.1em 0;border-bottom:1px solid var(--border);font-size:.9em}
.demo .nav nav{display:flex;gap:1.6em;flex:1}
.demo .navicons{display:flex;gap:1.3em;color:var(--muted)}
.demo .cart b{display:inline-grid;place-items:center;width:1.5em;height:1.5em;border-radius:50%;background:var(--primary);color:var(--onPrimary);font-size:.8em}
.demo .brandname{display:flex;align-items:center;gap:.45em;font:var(--weight) 1.25em/1 var(--title-font);letter-spacing:-.02em}
.demo .brandname i{width:.85em;height:.85em;border-radius:50% 50% 50% 0;background:var(--primary);display:inline-block}
.demo .action{display:inline-flex;align-items:center;justify-content:center;gap:.4em;font-size:.95em;font-weight:650;text-decoration:none;background:var(--primary);color:var(--onPrimary);padding:.85em 1.4em;border-radius:var(--radius);border:1px solid var(--primary);white-space:nowrap;transition:transform var(--speed),filter var(--speed)}
.demo .action:hover{filter:brightness(.92)}
.demo .action.ghost{background:transparent;color:var(--text);border-color:var(--border)}
.demo .action.inverse{background:var(--onPrimary);color:var(--primary);border-color:var(--onPrimary)}
.demo .action.wide{flex:1}
.demo .badge{display:inline-block;font-size:.76em;font-weight:650;padding:.2em .7em;border-radius:99px;white-space:nowrap;color:var(--tone);background:color-mix(in srgb,var(--tone) 14%,transparent)}
.demo .badge.success{--tone:var(--success)}.demo .badge.warning{--tone:var(--warning)}.demo .badge.error{--tone:var(--error)}.demo .badge.info{--tone:var(--info)}
.demo .stars{color:var(--accent);letter-spacing:.08em}
.demo .pdpmain{display:grid;grid-template-columns:1.15fr 1fr;gap:calc(var(--gap) * 1.8);padding:calc(var(--gap) * 1.4) 0 calc(var(--gap) * 2.2);align-items:start}
.demo .gallery{display:grid;grid-template-columns:minmax(0,1fr);gap:.8em;position:sticky;top:1em}
.demo .mainimg{position:relative;border-radius:calc(var(--radius) * 1.3);overflow:hidden;background:var(--secondary);aspect-ratio:4/5;transition:transform var(--speed)}
.demo .mainimg img{width:100%;height:100%;object-fit:cover;transition:opacity var(--speed)}
.demo .mainimg .tag{position:absolute;left:1em;top:1em;font:600 .78em/1.4 var(--body-font);border:0;background:var(--surface);color:var(--text);padding:.35em .8em;border-radius:99px;font-size:.78em;font-weight:600}
.demo .thumbs{display:grid;grid-template-columns:repeat(5,1fr);gap:.6em}
.demo .thumbs button{border-radius:calc(var(--radius) * .7);overflow:hidden;aspect-ratio:1;outline:2px solid transparent;outline-offset:2px;opacity:.7;transition:opacity var(--speed)}
.demo .thumbs button[aria-pressed=true]{outline-color:var(--text);opacity:1}
.demo .thumbs img{width:100%;height:100%;object-fit:cover}
.demo .buybox{display:grid;gap:1.05em;align-content:start}
.demo .crumbs{color:var(--muted);font-size:.8em}
.demo .headline{font:var(--weight) clamp(28px,4.2cqw,58px)/1.1 var(--title-font);letter-spacing:-.03em;white-space:pre-line;text-wrap:balance}
.demo .rating{display:flex;align-items:center;gap:.5em;font-size:.9em}
.demo .description{color:var(--muted)}
.demo .notes{display:flex;flex-wrap:wrap;gap:.45em}
.demo .note{font-size:.8em;padding:.25em .75em;border-radius:99px;background:var(--secondary);color:var(--onSecondary)}
.demo .options{display:grid;gap:.8em}
.demo .optgroup small{display:block;color:var(--muted);font-size:.8em;margin-bottom:.35em}
.demo .seg{display:flex;flex-wrap:wrap;gap:.45em}
.demo .seg button{padding:.5em 1.05em;border:1px solid var(--border);border-radius:var(--radius);font-size:.9em;transition:all var(--speed)}
.demo .seg button[aria-pressed=true]{border-color:var(--text);background:var(--text);color:var(--bg-demo);font-weight:600}
.demo .purchase{display:grid;gap:.55em}
.demo .plan{display:grid;grid-template-columns:auto 1fr auto;gap:.9em;align-items:center;text-align:left;padding:.9em 1em;border:1px solid var(--border);border-radius:var(--radius);background:var(--surface);transition:border-color var(--speed)}
.demo .plan[aria-pressed=true]{border:2px solid var(--primary);padding:calc(.9em - 1px) calc(1em - 1px)}
.demo .radio{width:1.1em;height:1.1em;border-radius:50%;border:2px solid var(--border)}
.demo .plan[aria-pressed=true] .radio{border:5px solid var(--primary)}
.demo .plantext{display:grid}.demo .plantext small{color:var(--muted);font-size:.8em}
.demo .planprice{display:flex;align-items:center;gap:.5em}
.demo .planprice s{color:var(--muted);font-size:.85em}
.demo .cartrow{display:flex;gap:.6em}
.demo .qty{display:flex;align-items:center;border:1px solid var(--border);border-radius:var(--radius)}
.demo .qty button{width:2.4em;height:100%;font-size:1.1em}
.demo .qty output{min-width:1.6em;text-align:center;font-weight:600}
.demo .pull{display:grid;gap:.3em;padding:1em 1.1em;background:var(--surface);border-left:3px solid var(--accent);border-radius:calc(var(--radius) * .6);font-size:.9em}
.demo .pull small{color:var(--muted);font-size:.85em}
.demo .trust{display:flex;flex-wrap:wrap;gap:.4em 1.2em;font-size:.82em;color:var(--muted);letter-spacing:.02em}
.demo .trust i{font-style:normal;color:var(--success);margin-right:.35em;font-weight:700}
.demo .accordion details,.demo .faq details{border-top:1px solid var(--border);padding:.85em 0}
.demo .accordion details:last-child,.demo .faq details:last-child{border-bottom:1px solid var(--border)}
.demo summary{font-weight:600;cursor:pointer;list-style:none;display:flex;justify-content:space-between}
.demo summary::-webkit-details-marker{display:none}
.demo summary:after{content:"+";color:var(--muted)}
.demo details[open] summary:after{content:"−"}
.demo details p{color:var(--muted);margin-top:.5em;font-size:.92em}
.demo .sec{padding:calc(var(--gap) * 2.6) 0;border-top:1px solid var(--border)}
.demo .shead{display:grid;gap:.6em;justify-items:start;margin-bottom:calc(var(--gap) * 1.3);max-width:38em}
.demo .pill{font-size:.7em;font-weight:700;letter-spacing:.14em;border:1px solid var(--border);border-radius:99px;padding:.3em .9em;color:var(--muted)}
.demo .shead h2{font:var(--weight) clamp(24px,3.4cqw,48px)/1.15 var(--title-font);letter-spacing:-.03em}
.demo .shead p{color:var(--muted)}
.demo .orgrid{display:grid;grid-template-columns:1fr 1.5fr;gap:calc(var(--gap) * 1.5);align-items:stretch}
.demo .orlist{list-style:none;padding:0;display:grid;align-content:start}
.demo .orlist li{display:grid;grid-template-columns:2.6em 1fr;align-items:baseline;padding:.75em 0;border-bottom:1px solid var(--border);cursor:pointer;opacity:.45;transition:opacity var(--speed),padding var(--speed)}
.demo .orlist li.on{opacity:1;padding-left:.4em}
.demo .orlist small{color:var(--accent);font-size:.8em;font-weight:700}
.demo .orlist strong{font:var(--weight) clamp(22px,3.6cqw,50px)/1.1 var(--title-font);letter-spacing:-.03em}
.demo .orlist span{grid-column:2;color:var(--muted);font-size:.85em}
.demo .orstage{position:relative;border-radius:calc(var(--radius) * 1.3);overflow:hidden;min-height:24em;background:var(--secondary)}
.demo .orstage figure{position:absolute;inset:0;opacity:0;transition:opacity calc(var(--speed) * 2)}
.demo .orstage figure.on{opacity:1}
.demo .orstage img{width:100%;height:100%;object-fit:cover}
.demo .orstage figcaption{position:absolute;left:1.2em;right:1.2em;bottom:1.2em;background:var(--surface);color:var(--text);border-radius:var(--radius);padding:1em 1.2em;display:grid;gap:.4em;box-shadow:var(--shadow);max-width:26em}
.demo .orstage figcaption p{color:var(--muted);font-size:.9em}
.demo .incgrid{display:grid;grid-template-columns:1.3fr 1fr;gap:calc(var(--gap) * 1.2);align-items:center}
.demo .incimg{border-radius:calc(var(--radius) * 1.3);overflow:hidden;background:var(--secondary)}
.demo .incimg img{width:100%;aspect-ratio:3/2;object-fit:cover}
.demo .inclist{display:grid;gap:calc(var(--gap) * .6)}
.demo .tile{display:grid;gap:.3em;padding:calc(var(--gap) * .8);background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow);transition:transform var(--speed)}
.demo .tile small{color:var(--accent);font-weight:700;font-size:.8em}
.demo .tile p{color:var(--muted);font-size:.9em}
.demo .prgrid{display:grid;grid-template-columns:1fr 1.6fr;gap:calc(var(--gap) * 1.5);align-items:center}
.demo .prtabs{display:grid}
.demo .prtabs button{display:flex;gap:.8em;align-items:baseline;text-align:left;padding:.4em 0;font:var(--weight) clamp(20px,3cqw,42px)/1.25 var(--title-font);letter-spacing:-.02em;opacity:.3;transition:opacity var(--speed)}
.demo .prtabs button[aria-pressed=true]{opacity:1}
.demo .prtabs small{font:700 .35em var(--body-font);color:var(--accent)}
.demo .prstage{position:relative;border-radius:calc(var(--radius) * 1.3);overflow:hidden;aspect-ratio:4/3;background:var(--secondary)}
.demo .prstage img{width:100%;height:100%;object-fit:cover}
.demo .prtext{position:absolute;left:1.2em;bottom:1.2em;max-width:22em;background:var(--surface);color:var(--text);padding:.9em 1.1em;border-radius:var(--radius);opacity:0;transform:translateY(8px);transition:all var(--speed)}
.demo .prtext.on{opacity:1;transform:none}
.demo .report{display:grid;grid-template-columns:1fr 1.1fr;gap:calc(var(--gap) * 1.5);align-items:center}
.demo .rpcopy{display:grid;justify-items:start}
.demo .rpcard{background:var(--surface);border:1px solid var(--border);border-radius:calc(var(--radius) * 1.3);padding:calc(var(--gap) * 1.2);box-shadow:var(--shadow);display:grid;gap:1.2em}
.demo .rptop{display:flex;justify-content:space-between;align-items:start}
.demo .rptop small{color:var(--muted);font-size:.8em}
.demo .score{display:block;font:var(--weight) clamp(40px,6cqw,80px)/1 var(--title-font);color:var(--primary);letter-spacing:-.04em}
.demo .score span{font-size:.3em;color:var(--muted);letter-spacing:0}
.demo .bars{display:grid;gap:.7em}
.demo .bar{position:static;z-index:auto;background:none;backdrop-filter:none}
.demo .bar,.demo .dist{display:grid;grid-template-columns:3.5em 1fr 2.5em;gap:.8em;align-items:center;font-size:.88em}
.demo .bar i,.demo .dist i{height:.5em;border-radius:99px;background:var(--border);overflow:hidden;display:block}
.demo .bar b,.demo .dist b{display:block;height:100%;background:var(--accent);border-radius:99px}
.demo .bar:first-child b{background:var(--primary)}
.demo .rvgrid{display:grid;grid-template-columns:1fr 2.4fr;gap:var(--gap)}
.demo .rvsum{display:grid;gap:.5em;align-content:start;padding:var(--gap);background:var(--surface);border:1px solid var(--border);border-radius:var(--radius)}
.demo .rvsum .big{font:var(--weight) 3em/1 var(--title-font)}
.demo .rvsum>small{color:var(--muted);margin-bottom:.6em}
.demo .dist small{color:var(--muted)}
.demo .rvlist{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--gap) * .7)}
.demo .rvlist blockquote{display:grid;gap:.5em;align-content:start;padding:calc(var(--gap) * .9);background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);transition:transform var(--speed)}
.demo .rvhead{display:flex;justify-content:space-between;align-items:center}
.demo .rvlist p{color:var(--muted);font-size:.9em}
.demo .rvlist small{color:var(--muted);font-size:.8em}
.demo .faq>div{max-width:48em}
.demo .band{display:flex;justify-content:space-between;align-items:center;gap:var(--gap);flex-wrap:wrap;margin:calc(var(--gap) * 1.4) 0;padding:calc(var(--gap) * 1.8);background:var(--primary);color:var(--onPrimary);border-radius:calc(var(--radius) * 1.4)}
.demo .band h2{font:var(--weight) clamp(22px,3.2cqw,44px)/1.2 var(--title-font);letter-spacing:-.03em}
.demo .band p{opacity:.85;margin-top:.4em}
.demo .foot{border-top:1px solid var(--border);padding:calc(var(--gap) * 1.5) 0 calc(var(--gap) * 4);display:grid;gap:calc(var(--gap) * 1.2);font-size:.88em}
.demo .fcols{display:grid;grid-template-columns:1.8fr repeat(3,1fr);gap:var(--gap)}
.demo .fcols>div{display:grid;align-content:start;gap:.5em}
.demo .fcols p,.demo .fcols span,.demo .foot>small{color:var(--muted)}
.demo .subscribe{display:flex;gap:.5em;margin-top:.6em}
.demo .subscribe>span{flex:1;border:1px solid var(--border);border-radius:var(--radius);padding:.7em 1em;color:var(--muted)}
.demo .subscribe .action{padding:.7em 1.1em}
.demo .stickybar{position:sticky;bottom:1em;z-index:4;display:flex;align-items:center;gap:1em;margin:0 auto;width:min(40em,100%);padding:.6em .7em .6em .6em;background:var(--surface);border:1px solid var(--border);border-radius:calc(var(--radius) * 1.2 + .4em);box-shadow:0 12px 30px #0003;transform:translateY(160%);opacity:0;pointer-events:none;transition:transform calc(var(--speed) + 150ms),opacity calc(var(--speed) + 150ms)}
.demo .stickybar.show{transform:none;opacity:1;pointer-events:auto}
.demo .stickybar img{width:3em;height:3em;object-fit:cover;border-radius:calc(var(--radius) * .8)}
.demo .stickybar div{flex:1;display:grid;font-size:.9em}
.demo .stickybar small{color:var(--muted);font-size:.85em}
.demo .center .pdpmain{grid-template-columns:1fr;max-width:48em;margin:auto}
.demo .center .gallery{position:static}
.demo .center .mainimg{aspect-ratio:16/10}
.demo .center .buybox{text-align:center;justify-items:center}
.demo .center .seg,.demo .center .notes,.demo .center .trust{justify-content:center}
.demo .center .purchase,.demo .center .cartrow,.demo .center .accordion,.demo .center .pull{width:100%;text-align:left}
.demo .reverse .pdpmain{grid-template-columns:1fr 1.15fr}
.demo .reverse .gallery{order:2}
.demo .lift .tile:hover,.demo .lift .action:hover,.demo .lift .rvlist blockquote:hover{transform:translateY(-3px)}
.demo .tilt .mainimg:hover{transform:perspective(900px) rotateY(-6deg) rotateX(3deg)}
.demo .enter .buybox>*{animation:atlasEnter calc(var(--speed) * 2) ease-out both}
.demo .enter .buybox>*:nth-child(2){animation-delay:calc(var(--speed) * .3)}
.demo .enter .buybox>*:nth-child(n+3){animation-delay:calc(var(--speed) * .6)}
@keyframes atlasEnter{from{opacity:0;transform:translateY(12px)}}
.demo .marked{outline:2px dashed var(--text);outline-offset:3px}
.demo [data-part]{scroll-margin:25px}
@container(max-width:700px){
.demo .page:not(.thumb) .nav nav,.demo .page:not(.thumb) .navicons>span:not(.cart){display:none}
.demo .page:not(.thumb) .nav{justify-content:space-between}
.demo .page:not(.thumb) :is(.pdpmain,.orgrid,.incgrid,.prgrid,.report,.rvgrid,.rvlist){grid-template-columns:1fr}
.demo .page:not(.thumb) .gallery{position:static;order:0}
.demo .page:not(.thumb) .orstage{min-height:18em}
.demo .page:not(.thumb) .fcols{grid-template-columns:1fr 1fr}
}
.demo .thumb{font-size:1.5cqw;--gap:2.5cqw}
@media(prefers-reduced-motion:reduce){.demo *{animation:none!important;transition:none!important;transform:none!important}}
`;

  window.AtlasDemo = {
    init(renderer) {
      h = renderer;
      const style = document.getElementById("demoStyles");
      if (style) style.textContent = css;
    },
    page,
    anatomy,
    Example
  };
})();
