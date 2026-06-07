import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/',
    component: () => import('@/layouts/AdminLayout.vue'),
    redirect: '/dashboard',
    children: [
      { path: 'dashboard', name: 'dashboard', component: () => import('@/views/DashboardView.vue'), meta: { title: '数据统计' } },
      { path: 'shipments', name: 'shipments', component: () => import('@/views/ShipmentsView.vue'), meta: { title: '运单查询' } },
      { path: 'exceptions', name: 'exceptions', component: () => import('@/views/ExceptionsView.vue'), meta: { title: '异常件查询' } },
      { path: 'customers', name: 'customers', component: () => import('@/views/CustomersView.vue'), meta: { title: '客户管理' } },
      { path: 'outlets', name: 'outlets', component: () => import('@/views/OutletsView.vue'), meta: { title: '网点管理' } },
      { path: 'settings', name: 'settings', component: () => import('@/views/SettingsView.vue'), meta: { title: '系统设置' } }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to) => {
  const auth = useAuthStore();
  if (to.name !== 'login' && !auth.isLoggedIn) {
    return { name: 'login', query: { redirect: to.fullPath } };
  }
  if (to.name === 'login' && auth.isLoggedIn) {
    return { name: 'dashboard' };
  }
  return true;
});

export default router;
