import type { RouteRecordRaw } from 'vue-router'

const dashboardRoutes: RouteRecordRaw[] = [
  {
    path: '',
    name: 'dashboard',
    component: () => import('./pages/DashboardPage.vue'),
  }, 
]

export default dashboardRoutes
