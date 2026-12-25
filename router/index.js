import { createRouter, createWebHistory } from 'vue-router'

// 路由採懶載入（dynamic import），各頁面拆成獨立 chunk，首頁不需一次下載全部頁面程式碼
const routes = [
  {
    path: '/',
    component: () => import('../src/views/Door.vue'),
    meta: { title: '木門｜鼎揚匠心木作' }
  },
  {
    path: '/BigDoor',
    component: () => import('../src/views/BigDoor.vue'),
    meta: { title: '大門｜鼎揚匠心木作' }
  },
  {
    path: '/Design',
    component: () => import('../src/views/Design.vue'),
    meta: { title: '設計作品｜鼎揚匠心木作' }
  },
  {
    path: '/Construction',
    component: () => import('../src/views/Construction.vue'),
    meta: { title: '施工工法｜鼎揚匠心木作' }
  },
  {
    path: '/QA',
    component: () => import('../src/views/QA.vue'),
    meta: { title: '常見問題 Q&A｜鼎揚匠心木作' }
  },
  // 未知路徑一律導回首頁，避免空白頁
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})

// 依路由 meta 更新分頁標題
router.afterEach((to) => {
  document.title = to.meta.title || '鼎揚匠心木作'
})

export default router
