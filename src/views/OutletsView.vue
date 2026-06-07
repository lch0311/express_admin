<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getOutlets } from '@/services/api';
import type { Outlet } from '@/types';
import StatusTag from '@/components/StatusTag.vue';

const loading = ref(false);
const rows = ref<Outlet[]>([]);

onMounted(async () => {
  loading.value = true;
  try {
    rows.value = await getOutlets();
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div>
        <h1 class="page-title">网点管理</h1>
        <p class="page-subtitle">查看各区域网点服务状态和当日进出港量</p>
      </div>
    </div>
    <section class="outlet-grid">
      <article v-for="item in rows" :key="item.id" class="outlet-card">
        <div class="outlet-card__head">
          <div>
            <h2>{{ item.name }}</h2>
            <span>{{ item.area }}</span>
          </div>
          <StatusTag :status="item.status" />
        </div>
        <el-divider />
        <div class="outlet-meta">
          <span>联系人</span><strong>{{ item.contact }}</strong>
          <span>电话</span><strong>{{ item.phone }}</strong>
          <span>今日进港</span><strong>{{ item.todayInbound }}</strong>
          <span>今日出港</span><strong>{{ item.todayOutbound }}</strong>
        </div>
      </article>
    </section>
  </div>
</template>

<style scoped>
.outlet-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.outlet-card {
  padding: 18px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}

.outlet-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.outlet-card h2 {
  margin: 0 0 8px;
  font-size: 18px;
}

.outlet-card span {
  color: #6b7280;
}

.outlet-meta {
  display: grid;
  grid-template-columns: 90px 1fr;
  gap: 12px;
}
</style>
