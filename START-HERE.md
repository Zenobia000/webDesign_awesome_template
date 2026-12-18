# 啟動說明書：請 AI 幫你把 Atlas 跑起來

> **給同學：** 把這份檔案整份交給 Claude Code 或 Codex，然後說：「請照這份說明書幫我把專案跑起來。」接下來交給 AI 就好。
>
> **給 AI：** 以下是要你執行的步驟。照順序做，每一步確認成功再往下。對方沒有程式背景，回報時用白話，不要貼大段指令輸出。只在本機啟動，不要部署到任何雲端服務。

## 為什麼不能直接雙擊 HTML

用 `file:///…` 直接開啟時，瀏覽器不讓網頁讀取旁邊的檔案。Atlas 會讀不到 `atlas/skills/` 裡的 Skill，設計包也無法完整打包 Skills 與指令。

所以要在本機起一個小伺服器，用 `http://127.0.0.1` 開頭的網址打開。

## 1. 確認位置

目前資料夾要是專案根目錄：同一層看得到 `atlas/`、`02-website/`、`START-HERE.md`。

如果同學手上還沒有專案：

```bash
git clone https://github.com/Zenobia000/webDesign_awesome_template.git
cd webDesign_awesome_template
```

## 2. 確認 Skill 檔都在

```bash
ls atlas/skills
```

應該有八個資料夾：`atlas-asset-generation`、`atlas-brief-interview`、`atlas-build`、`atlas-design-prompt`、`atlas-design-system`、`atlas-reference-research`、`atlas-style-direction`、`atlas-ui-review`。少了任何一個，代表下載的版本太舊，請重新下載。

## 3. 啟動本機伺服器

在**專案根目錄**執行，挑一個能用的：

```bash
# Python 3（Windows 若 python 指令跳出 Microsoft Store，改用 py）
python -m http.server 8000 --bind 127.0.0.1

# 或 Node.js（不需全域安裝）
npx --yes serve -l 8000 .
```

規則：

- 伺服器要一直開著：用背景執行，或另開一個終端機。
- 不要用 `sudo`，不要全域安裝套件。
- 8000 被佔用就換 8001 或 8080，後面的網址跟著改。
- 電腦上 Python 和 Node.js 都沒有：停下來告訴同學，請同學到 <https://www.python.org/downloads/> 安裝 Python（安裝時勾選 Add python.exe to PATH），裝好再繼續。

## 4. 驗證

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8000/atlas/index.html
curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8000/atlas/skills/atlas-reference-research/SKILL.md
curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8000/02-website/guide/index.html
```

三個都要是 `200`。第二個不是 200，代表伺服器不是在專案根目錄啟動。

## 5. 開啟建站心法

先開啟 <http://127.0.0.1:8000/02-website/guide/index.html>（無法代為開啟時，把網址給同學）。

體驗三個好網站的觀念後，按「開始用 Atlas 做網站」，進入 Atlas 的咖啡店案例。同學可依 Atlas 的頁面引導走完需求、風格、設計與實作。跟不上時，按上方「課堂手冊」，即可複製已準備好的咖啡店範例並前往對應欄位。

## 6. 跟同學交代這三件事

1. 上課時跟著 Atlas 的工作流程操作即可；下次可直接開啟 <http://127.0.0.1:8000/atlas/index.html> 接續。
2. 之後使用相同的本機網址。換 port 時，之前存在瀏覽器裡的進度會看不到。
3. 上完課要關掉時，回到執行伺服器的終端機按 Ctrl+C。下次再請 AI 照這份說明書啟動一次。

## 確認設計包完整（選做）

在 Atlas 第 4 步按「下載設計包 .zip」，解壓縮 `atlas-design-kit.zip`，`prompts/` 裡應該有 `0-reference-research.txt` 和 `1-style-direction.txt`。另外應包含 `.agents/skills/` 與 `.claude/skills/` 中八個 Atlas Skill 資料夾。
