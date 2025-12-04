import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import LoginView from '../views/LoginView.vue'
import EmployeeListView from '../views/EmployeeListView.vue'
import EmployeeDetailView from '../views/EmployeeDetailView.vue'
import ChangePasswordView from '../views/ChangePasswordView.vue'
import NewEmployeeRegistrationView from '../views/NewEmployeeRegistrationView.vue'
import EmployeeEditView from '../views/EmployeeEditView.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'Login', component: LoginView },
  { path: '/employees', name: 'EmployeeList', component: EmployeeListView, meta: { requiresAuth: true } },
  { path: '/employee/detail', name: 'EmployeeDetail', component: EmployeeDetailView, meta: { requiresAuth: true } },
  { path: '/change-password', name: 'ChangePassword', component: ChangePasswordView, meta: { requiresAuth: true } },
  { path: '/newEmployeeRegistration', name: 'NewEmployeeRegistration', component: NewEmployeeRegistrationView, meta: { requiresAuth: true } },
  { path: '/employees/:empNumber/edit', name: 'EmployeeEdit', component: EmployeeEditView, meta: { requiresAuth: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 未ログインの状態、権限必須の画面にアクセスできない
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  if (to.meta.requiresAuth && !authStore.token) {
    next({ name: 'Login' })
  } else {
    next()
  }
})

export default router
