<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getCustomers } from '@/services/api';
import type { Customer } from '@/types';

const loading = ref(false);
const rows = ref<Customer[]>([]);

onMounted(async () => {
  loading.value = true;
  try {
    rows.value = await getCustomers();
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div>
        <h1 class="page-title">客户管理</h1>
        <p class="page-subtitle">维护寄件客户信息并查看历史运单规模</p>
      </div>
      <el-button type="primary">新增客户</el-button>
    </div>
    <section class="panel">
      <el-table v-loading="loading" :data="rows" stripe height="560">
        <el-table-column prop="id" label="客户编号" width="110" />
        <el-table-column prop="name" label="客户名称" min-width="220" />
        <el-table-column prop="phone" label="联系电话" width="150" />
        <el-table-column prop="address" label="地址" min-width="260" />
        <el-table-column prop="shipmentCount" label="累计运单" width="120" sortable />
        <el-table-column prop="lastShipmentAt" label="最近寄件" width="160" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default>
            <el-button link type="primary">查看运单</el-button>
            <el-button link>编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
    </section>
  </div>
</template>
