# 在瀏覽器啟動 Atlas（交給 AI 執行）

> 給學生：把這份檔案整份貼給 Claude Code 或 Codex，說「請照這份文件幫我把 Atlas 跑起來」。
> 給 AI：以下是要你執行的步驟。照順序做，每一步確認成功再往下。

## 為什麼不能直接雙擊 index.html

用 `file:///…/atlas/index.html` 開啟時，瀏覽器不允許頁面讀取旁邊的檔案。Atlas 讀不到 `atlas/skills/` 裡的 Skill，下載的設計包就會少了 `prompts/0-reference-research.txt` 等指令檔，複製指令的按鈕也會提示讀不到 Skill 檔。

所以 Atlas 一定要用 `http://` 網址開啟：用線上版，或在本機起一個靜態伺服器。

## 最快：直接用線上版

老師的正式站：<https://sds-design-atlas.web.app/atlas/index.html>

AI 先檢查這個網址（`curl -s -o /dev/null -w "%{http_code}" <網址>`）。回應 `200` 就直接請學生用它，不用做下面的步驟。不是 `200`，或學生要用自己改過的版本，再在本機啟動。

## 本機啟動（AI 執行）

### 1. 取得專案

- 學生已經有解壓縮的資料夾：直接在該資料夾工作。
- 還沒有：

  ```bash
  git clone https://github.com/Zenobia000/webDesign_awesome_template.git
  cd webDesign_awesome_template
  ```

確認目前位置是專案根目錄：同一層要看得到 `atlas/`、`styles/`、`index.html`。

### 2. 確認 Skill 檔存在

```bash
ls atlas/skills
```

應該看到五個資料夾：`atlas-asset-generation`、`atlas-brief-interview`、`atlas-design-prompt`、`atlas-reference-research`、`atlas-style-direction`。缺少的話代表下載的版本太舊，請重新 clone。

### 3. 啟動靜態伺服器

在**專案根目錄**執行（不是在 `atlas/` 裡面，Atlas 會連到上一層的 `02-website/`）。挑一個能用的：

```bash
# Python 3（多數電腦已內建；Windows 若 python 指令跳出 Microsoft Store，改用 py）
python -m http.server 8000 --bind 127.0.0.1

# 或 Node.js（不需全域安裝）
npx --yes serve -l 8000 .
```

規則：

- 伺服器要一直開著，用背景執行或另開終端機，不要關掉。
- 不要用 `sudo`，不要全域安裝套件。
- 8000 被佔用就換 8001、8080，後面的網址跟著改。

### 4. 驗證

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8000/atlas/index.html
curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8000/atlas/skills/atlas-reference-research/SKILL.md
```

兩個都要是 `200`。第二個不是 200，代表伺服器不是在專案根目錄啟動。

### 5. 開啟

用瀏覽器開 <http://127.0.0.1:8000/atlas/landing.html>（介紹頁）或 <http://127.0.0.1:8000/atlas/index.html>（工作臺）。

把網址告訴學生，並提醒：

- 之後都用這個 `http://` 網址，不要再雙擊 HTML 檔。
- 素材和進度存在這個瀏覽器裡，換網址（例如換 port）會看不到之前的資料。
- 上完課要關掉伺服器時，在執行它的終端機按 Ctrl+C。

## 確認設計包完整

在 Atlas 第 4 步按「下載設計包 .zip」，解壓縮 `atlas-design-kit.zip`，`prompts/` 裡應該要有 `0-reference-research.txt` 和 `1-style-direction.txt`。有這兩個檔，就代表 Skill 讀取正常。

## 想放上網給別人看（選用）

需要學生自己的帳號，登入和授權都由學生在瀏覽器完成，AI 不代為登入。

1. 產生要上線的檔案：`bash scripts/build-site.sh`，結果在 `_site/`。
2. 打開 [Netlify Drop](https://app.netlify.com/drop)，把 `_site` 資料夾拖進去，取得網址。
3. 開啟 `網址/atlas/index.html` 確認能用。

`firebase.json`、`.firebaserc` 和 `.github/workflows/firebase-deploy.yml` 是老師的正式站設定，學生不要修改，也不要用它們部署。
