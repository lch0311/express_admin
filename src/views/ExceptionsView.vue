<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { getExceptions } from '@/services/api';
import type { ExceptionShipment } from '@/types';
import StatusTag from '@/components/StatusTag.vue';

const loading = ref(false);
const rows = ref<ExceptionShipment[]>([]);

const highCount = computed(() => rows.value.filter((item) => item.level === 'high').length);

function levelType(level: ExceptionShipment['level']) {
  return level === 'high' ? 'danger' : level === 'medium' ? 'warning' : 'info';
}

onMounted(async () => {
  loading.value = true;
  try {
    rows.value = await getExceptions();
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div>
        <h1 class="page-title">异常件查询</h1>
        <p class="page-subtitle">跟进延误、派送失败、地址异常等问题件</p>
      </div>
      <el-alert :closable="false" type="warning" show-icon :title="`高优先级异常 ${highCount} 条`" />
    </div>
    <section class="panel">
      <el-table v-loading="loading" :data="rows" stripe height="560">
        <el-table-column prop="trackingNo" label="运单号" width="170" />
        <el-table-column prop="type" label="异常类型" width="130" />
        <el-table-column label="级别" width="100">
          <template #default="{ row }">
            <el-tag :type="levelType(row.level)" round>{{ row.level }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="reason" label="原因" min-width="220" />
        <el-table-column prop="owner" label="责任网点" min-width="160" />
        <el-table-column prop="createdAt" label="创建时间" width="160" />
        <el-table-column label="处理状态" width="120">
          <template #default="{ row }">
            <StatusTag :status="row.status" />
          </template>
        </el-table-column>
      </el-table>
    </section>
  </div>
</template>
