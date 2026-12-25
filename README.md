# 鼎揚匠心木作（woodStudio）

鼎揚匠心木作的官方網站，介紹木門、大門（鑄鋁門、玄關門）選品與顏色選樣、室內設計作品、後製門框施工工法，以及常見問題。

線上網站：https://dingyang.netlify.app/

## 技術棧

- [Vue 3](https://vuejs.org/)（`<script setup>` SFC）
- [Vue Router 4](https://router.vuejs.org/)（history 模式，各頁面懶載入）
- [Vite](https://vite.dev/)（rolldown-vite）建置
- [Bootstrap 5](https://getbootstrap.com/) CSS
- [@vueuse/head](https://github.com/vueuse/head) 管理 head

## 開發

```bash
npm install   # 安裝相依套件
npm run dev   # 啟動開發伺服器
npm run build # 建置正式版到 dist/
npm run preview # 本機預覽建置結果
```

## 專案結構

```
index.html          入口頁（含 SEO / Open Graph meta）
router/index.js     路由設定（懶載入、頁面標題、捲動行為）
src/
  main.js           應用程式進入點
  App.vue           版面外框（Header / Footer、滑動與鍵盤切頁）
  components/       Header.vue、Footer.vue
  views/            Door（木門，首頁）、BigDoor（大門）、Design（設計）、
                    Construction（工法）、QA（常見問題）
  assets/images/    產品與選樣圖片（依 wood/、bigDoor/、construction/ 分類）
public/             robots.txt、sitemap.xml
```

## 部署

正式站部署於 Netlify，建置指令為 `npm run build`，發佈目錄為 `dist/`。
因使用 Vue Router history 模式，伺服器需將未知路徑 rewrite 到 `index.html`（Netlify 可用 `_redirects` 設定 `/* /index.html 200`），否則直接開啟子頁面網址會 404。
