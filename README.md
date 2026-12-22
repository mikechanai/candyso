# Candy 信箱 — candyso.com

Candy SO 同米米嘅黑白漫畫小站：睇《辦公室 IT 怪談》連載，投稿 IT 煩惱，Candy 用漫畫答你。
純靜態網站（HTML/CSS/JS），唔需要 build step，GitHub Pages 直接部署。

## 本地預覽

```bash
cd candyso-site
python3 -m http.server 8000
# 開 http://localhost:8000
```

## 結構

- `index.html` 首頁
- `comics.html` 漫畫庫
- `read.html?ep=mm-c002&p=1` 逐頁閱讀
- `mailbox.html` 投稿表
- `characters.html` 角色介紹（Candy SO、米米）
- `about.html` 關於／聯絡
- `assets/comics/mm-c001…mm-c005/` 漫畫頁圖（WebP）
- `js/config.js` 投稿設定（見下）
- `js/comics-data.js` 漫畫清單，加新話喺度加一項加圖就得

## 投稿表點運作

而家未接後端：提交會開 mailto 電郵草稿，寄去 `js/config.js` 入面嘅 `contactEmail`（請改成真實信箱）。
之後接真後端（Formspree / Google Apps Script / 自家 API）時，將 endpoint 填入 `formEndpoint`，
表格會自動改用 POST JSON 提交，唔使改其他 code。

## 部署去 GitHub Pages + candyso.com

1. 喺 GitHub 開新 repo（例如 `candyso-site`），將呢個 folder push 上去（branch `main`）。
2. Repo → Settings → Pages → Source 揀「Deploy from a branch」，Branch 揀 `main` / `(root)`，Save。
3. 等一兩分鐘，`https://<username>.github.io/candyso-site/` 應該開到。
4. 自訂 domain：repo 根目錄已有 `CNAME` 檔寫住 `candyso.com`；
   喺 Pages 設定 Custom domain 填 `candyso.com`。
5. 去 domain DNS 加記錄：
   - Apex（candyso.com）加四條 A record 指向 GitHub Pages：
     `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`
   - `www` 加 CNAME 指向 `<username>.github.io`
6. DNS 生效後返 Pages 設定，剔「Enforce HTTPS」。

© 2026 MM Technology Limited
