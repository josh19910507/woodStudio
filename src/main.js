import { createApp } from 'vue'
import { createHead } from '@vueuse/head'
import './assets/styles.css'
import App from './App.vue'
import router from '../router'
// Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css'
// 未使用 Bootstrap JS 元件（無 data-bs 屬性），僅保留 CSS，避免多餘的 JS 體積
const head = createHead()
createApp(App).use(router).use(head).mount('#app')
