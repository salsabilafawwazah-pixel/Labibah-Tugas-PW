
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import LoginView from './views/LoginView.vue'
import RegisterView from './views/RegisterView.vue'
import DashboardView from './views/DashboardView.vue'
import ReportView from './views/ReportView.vue'
import OfficerView from './views/OfficerView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/login', component: LoginView },
  { path: '/register', component: RegisterView },
  { path: '/dashboard', component: DashboardView },
  { path: '/report', component: ReportView },
  { path: '/officer', component: OfficerView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  let user = null

  try {
    user = JSON.parse(localStorage.getItem('user'))
  } catch {
    localStorage.removeItem('user')
  }

  // Pengguna belum login
  if (
    ['/dashboard', '/report', '/officer'].includes(to.path) &&
    !user
  ) {
    return '/login'
  }

  // Halaman petugas hanya untuk petugas
  if (to.path === '/officer' && user?.role !== 'petugas') {
    return '/dashboard'
  }

  // Pelapor tidak boleh membuka dashboard petugas
  if (
    ['/dashboard', '/report'].includes(to.path) &&
    user?.role === 'petugas'
  ) {
    return '/officer'
  }

  return true
})

export default router
