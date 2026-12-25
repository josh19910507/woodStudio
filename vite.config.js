import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    // Build 時用 sharp / svgo 重新壓縮輸出的圖片，repo 內的原圖不更動。
    // 選樣圖多為照片，JPEG quality 78 + mozjpeg 在畫質與流量間取平衡；
    // 若壓縮後反而變大，plugin 會自動保留原檔。
    ViteImageOptimizer({
      cache: true,
      // 必須指定 cacheLocation，否則 plugin 會把快取寫進專案根目錄
      cacheLocation: 'node_modules/.cache/vite-plugin-image-optimizer',
      jpg: { quality: 78, mozjpeg: true },
      jpeg: { quality: 78, mozjpeg: true },
      png: { quality: 80, compressionLevel: 9 },
      webp: { quality: 78 },
    }),
  ],
})
