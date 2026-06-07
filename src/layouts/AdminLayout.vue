<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Box, DataAnalysis, House, Location, Setting, Tickets, User, Warning } from '@element-plus/icons-vue';
import { useAuthStore } from '@/stores/auth';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const activeMenu = computed(() => route.path);
const breadcrumbTitle = computed(() => String(route.meta.title || '数据统计'));

const menus = [
  { path: '/dashboard', title: '数据统计', icon: DataAnalysis },
  { path: '/shipments', title: '运单查询', icon: Tickets },
  { path: '/exceptions', title: '异常件查询', icon: Warning },
  { path: '/customers', title: '客户管理', icon: User },
  { path: '/outlets', title: '网点管理', icon: Location },
  { path: '/settings', title: '系统设置', icon: Setting }
];

function logout() {
  auth.logout();
  router.push('/login');
}
</script>

<template>
  <el-container class="admin-shell">
    <el-aside width="236px" class="admin-aside">
      <div class="brand">
        <el-icon :size="26"><Box /></el-icon>
        <div>
          <strong>快递查询后台</strong>
          <span>Express Admin</span>
        </div>
      </div>
      <el-menu :default-active="activeMenu" router class="side-menu">
        <el-menu-item v-for="item in menus" :key="item.path" :index="item.path">
          <el-icon><component :is="item.icon" /></el-icon>
          <span>{{ item.title }}</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="admin-header">
        <div>
          <el-breadcrumb separator="/">
            <el-breadcrumb-item>后台管理</el-breadcrumb-item>
            <el-breadcrumb-item>{{ breadcrumbTitle }}</el-breadcrumb-item>
          </el-breadcrumb>
          <div class="header-title">{{ breadcrumbTitle }}</div>
        </div>
        <el-dropdown>
          <button class="user-button" type="button">
            <el-avatar :size="32">{{ auth.user?.name.slice(0, 1) }}</el-avatar>
            <span>{{ auth.user?.name }}</span>
          </button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item disabled>{{ auth.user?.role }}</el-dropdown-item>
              <el-dropdown-item divided @click="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-header>
      <el-main class="admin-main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.admin-shell {
  min-height: 100vh;
}

.admin-aside {
  color: #ffffff;
  background: #172033;
  border-right: 1px solid #111827;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 72px;
  padding: 0 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.brand strong,
.brand span {
  display: block;
}

.brand strong {
  font-size: 17px;
}

.brand span {
  margin-top: 4px;
  color: #9ca3af;
  font-size: 12px;
}

.side-menu {
  border-right: 0;
  background: transparent;
}

.side-menu :deep(.el-menu-item) {
  height: 48px;
  color: #cbd5e1;
}

.side-menu :deep(.el-menu-item.is-active) {
  color: #ffffff;
  background: #2563eb;
}

.side-menu :deep(.el-menu-item:hover) {
  background: rgba(255, 255, 255, 0.08);
}

.admin-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
}

.header-title {
  margin-top: 8px;
  font-size: 18px;
  font-weight: 700;
}

.user-button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 8px;
  color: #111827;
  cursor: pointer;
  background: transparent;
  border: 0;
}

.admin-main {
  padding: 20px;
}
</style>
