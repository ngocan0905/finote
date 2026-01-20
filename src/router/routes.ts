import authRoutes from '../modules/auth/auth.routes'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },

  ...authRoutes,
]

export default routes
