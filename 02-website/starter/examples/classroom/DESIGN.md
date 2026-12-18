---
version: alpha
name: 巷口烘豆所
description: 虛構咖啡店的暖白森林綠設計系統，服務想在家沖咖啡的人。
colors:
  primary: "#243C2E"
  on-primary: "#FFFFFF"
  background: "#F8F5EE"
  surface: "#FFFDF8"
  on-surface: "#211D17"
  on-surface-variant: "#655C51"
  accent: "#8B3D25"
  outline: "#DED7CA"
typography:
  headline:
    fontFamily: Noto Serif TC
    fontSize: 94.4px
    fontWeight: 700
    lineHeight: 1.14
    letterSpacing: -0.045em
  title:
    fontFamily: Noto Serif TC
    fontSize: 52.8px
    fontWeight: 700
    lineHeight: 1.14
  body:
    fontFamily: Noto Sans TC
    fontSize: 16px
    lineHeight: 1.7
rounded:
  small: 4px
  card: 6px
spacing:
  small: 8px
  medium: 16px
  large: 24px
  section: 64px
components:
  primary-button:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.small}"
  product-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
---

# 巷口烘豆所｜設計系統

## Overview

一家每週小批烘焙的咖啡店。訪客要在手機或桌機上輕鬆比較口味與價格。用暖白、深綠、咖啡照片和清楚的文字建立信任。唯一主要行動是「看本週豆單」，按下後到同一頁豆單區。

本文件可作為課堂初版；示範定稿沿用相同規格。正式專案依核可的畫面與實際 CSS 核對。

## Colors

| 用途 | 色值 |
|---|---|
| 主按鈕、價格、頁尾 | #243C2E |
| 主按鈕文字 | #FFFFFF |
| 暖白背景 | #F8F5EE |
| 商品卡表面 | #FFFDF8 |
| 主要文字 | #211D17 |
| 次要文字 | #655C51 |
| 焦點、少量品牌記號 | #8B3D25 |
| 邊線 | #DED7CA |
| 按鈕 hover | #162C20 |

主按鈕使用深綠底白字；資訊以文字和順序呈現。卡片背景使用暖白搭配深墨色文字。

## Typography

- 標題採 Noto Serif TC、Songti TC、PMingLiU、Georgia、serif 的順序回退。內文使用 system-ui、Noto Sans TC、sans-serif，支援繁體中文。有需要時另附已授權的字型檔；本例使用系統回退。
- H1 使用 clamp(43.2px, 6.7vw, 94.4px)，行高 1.14，字距 -0.045em。
- H2 使用 clamp(32px, 4vw, 52.8px)，行高 1.14，字距 -0.035em。
- 內文 16px / 1.7。商品名、價格加粗，價格不以顏色單獨表示。

## Layout & Spacing

- 內容最大寬 1160px，左右各至少 20px。首屏桌機兩欄，左文右圖，段落間距使用 clamp(32px, 7vw, 96px)。
- 豆單桌機三張等寬卡，卡間距約 14px、內距約 18px；區塊上下間距 clamp(32px, 6vw, 72px)。
- 故事區左圖右文，並列或緊接選豆建議。頁尾深綠色。
- 730px 以下切換單欄，主要按鈕在主圖之前。手機容器與卡片不得水平溢出。

## Shape & Depth

圖片與按鈕圓角 4px，商品卡 6px。以 1px 暖灰邊線區隔；保持平面、避免重陰影。

## Components

- 導覽：店名及「本週豆單」連結，回到 #beans。
- 主按鈕：深綠底白字，最小高度 46px，按鈕文字「看本週豆單」，含向下箭頭。指向 #beans。Hover 變 #162C20；鍵盤焦點 3px #8B3D25，外距 4px。
- 商品卡：品名、風味與烘焙度、推薦喝法、粗體價格。每包 200 克。無購物車及付款狀態。
- 故事區：一張 roaster.jpg、標題、短文及三條挑豆建議。
- 頁尾：虛構店家說明與照片來源。

## Imagery

首屏 hero.jpg，桌機 5:4；故事 roaster.jpg，桌機 4:3；手機均採 16:10。使用 object-fit: cover，保留咖啡豆和機器主體。附替代文字及原始來源。

## Motion

本課堂採安靜、低干擾的互動。使用原生同頁錨點，hover 改變按鈕色；不必使用自動播放或大幅動畫。鍵盤與減少動態偏好均能使用。

## Content & Accessibility

繁體中文。價格、品名及口味依 content.md。唯一主要行動在首屏清楚可見。桌機 1440px 與手機 390px 核對閱讀順序、對比、鍵盤操作及圖片替代文字。此為靜態課堂示範；地址、購買方式等真實營運資訊待確認。避免折扣貼紙、無關漸層、假評價和過度動畫。
