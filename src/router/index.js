import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
import Dashboard from '../pages/Dashboard.vue'
import TicketManagement from '../pages/TicketManagement.vue'
import ProtectedRoute from '../components/ProtectedRoute.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/auth/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../pages/Dashboard.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/tickets',
    name: 'TicketManagement',
    component: () => import('../pages/TicketManagement.vue'),
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Global guard
import { getCurrentUser } from '../utils/auth'

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
  const user = getCurrentUser()
    if (!user) {
    // Session expired or not logged in
      next('/auth/login')
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router
