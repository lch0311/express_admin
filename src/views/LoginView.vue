<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Lock, User } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const route = useRoute();
const auth = useAuthStore();
const loading = ref(false);
const form = reactive({
  username: 'admin',
  password: '123456'
});

async function submit() {
  loading.value = true;
  try {
    await auth.login(form.username, form.password);
    ElMessage.success('登录成功');
    router.replace(String(route.query.redirect || '/dashboard'));
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <main class="login-page">
    <section class="login-visual">
      <div class="network">
        <span v-for="item in 18" :key="item" />
      </div>
      <div class="login-copy">
        <h1>快递查询后台</h1>
        <p>集中查询运单、异常件、客户和网点状态，快速定位包裹流转节点。</p>
      </div>
    </section>
    <section class="login-panel">
      <div class="login-card">
        <h2>账号登录</h2>
        <p>Mock 环境默认账号已填充</p>
        <el-form label-position="top" @submit.prevent="submit">
          <el-form-item label="用户名">
            <el-input v-model="form.username" size="large" placeholder="请输入用户名">
              <template #prefix><el-icon><User /></el-icon></template>
            </el-input>
          </el-form-item>
          <el-form-item label="密码">
            <el-input v-model="form.password" size="large" type="password" show-password placeholder="请输入密码">
              <template #prefix><el-icon><Lock /></el-icon></template>
            </el-input>
          </el-form-item>
          <el-button type="primary" size="large" :loading="loading" class="login-button" @click="submit">
            登录系统
          </el-button>
        </el-form>
      </div>
    </section>
  </main>
</template>

<style scoped>
.login-page {
  display: grid;
  grid-template-columns: minmax(620px, 1fr) 460px;
  min-height: 100vh;
  background: #eef2f7;
}

.login-visual {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: 100vh;
  padding: 64px;
  overflow: hidden;
  background:
    linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(30, 64, 175, 0.84)),
    url("https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80") center/cover;
}

.network {
  position: absolute;
  inset: 0;
  opacity: 0.34;
}

.network span {
  position: absolute;
  width: 8px;
  height: 8px;
  background: #93c5fd;
  border-radius: 50%;
}

.network span:nth-child(3n) {
  background: #fbbf24;
}

.network span:nth-child(1) { left: 12%; top: 18%; }
.network span:nth-child(2) { left: 24%; top: 35%; }
.network span:nth-child(3) { left: 46%; top: 21%; }
.network span:nth-child(4) { left: 68%; top: 28%; }
.network span:nth-child(5) { left: 78%; top: 47%; }
.network span:nth-child(6) { left: 34%; top: 58%; }
.network span:nth-child(7) { left: 15%; top: 72%; }
.network span:nth-child(8) { left: 55%; top: 70%; }
.network span:nth-child(9) { left: 86%; top: 76%; }
.network span:nth-child(10) { left: 42%; top: 84%; }

.login-copy {
  position: relative;
  max-width: 660px;
  color: #ffffff;
}

.login-copy h1 {
  margin: 0 0 18px;
  font-size: 48px;
  letter-spacing: 0;
}

.login-copy p {
  max-width: 560px;
  margin: 0;
  color: #dbeafe;
  font-size: 18px;
  line-height: 1.8;
}

.login-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 36px;
  background: #ffffff;
}

.login-card {
  width: 100%;
  max-width: 360px;
}

.login-card h2 {
  margin: 0 0 8px;
  font-size: 28px;
}

.login-card p {
  margin: 0 0 28px;
  color: #6b7280;
}

.login-button {
  width: 100%;
}
</style>
