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

## 圖片優化

圖片在 build 時由 `vite-plugin-image-optimizer`（sharp / svgo）自動重新壓縮（JPEG quality 78 + mozjpeg、PNG quality 80），repo 內的原圖不需事先處理；壓縮後反而變大的檔案會自動保留原檔。首次 build 約需 1 分鐘，之後有快取會快很多。部署環境（Netlify）安裝相依套件時，sharp 會下載對應平台的預編譯 binary，不需額外設定。

注意：`src/assets/images/backGround.jpg`（約 32 MB）目前未被任何程式碼引用，建議直接從 repo 刪除，減少 repo 體積與 clone 時間。新增圖片時也請避免用 `new URL('../assets/images/${name}')` 這類涵蓋整個目錄的動態路徑，否則 Vite 會把目錄內所有圖片都打包進 `dist/`；請改用範圍明確的 `import.meta.glob`（參考 `src/views/Design.vue`）。

## 部署

正式站部署於 Netlify，建置指令為 `npm run build`，發佈目錄為 `dist/`。
因使用 Vue Router history 模式，伺服器需將未知路徑 rewrite 到 `index.html`（Netlify 可用 `_redirects` 設定 `/* /index.html 200`），否則直接開啟子頁面網址會 404。
