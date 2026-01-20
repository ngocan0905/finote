import authRoutes from '../modules/auth/auth.routes'
import dashboardRoutes from '../modules/dashboard/dashboard.routes'
const routes = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [...dashboardRoutes],
  },
  {
    path: '/auth',
    component: () => import('../layouts/AuthLayout.vue'),
    children: [...authRoutes], 
  }
]

export default routes
