<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { Refresh, Search } from '@element-plus/icons-vue';
import { getShipmentDetail, getShipments, type ShipmentQuery } from '@/services/api';
import type { Shipment, ShipmentStatus } from '@/types';
import StatusTag from '@/components/StatusTag.vue';

const loading = ref(false);
const tableData = ref<Shipment[]>([]);
const selectedShipment = ref<Shipment | null>(null);
const detailVisible = ref(false);

const query = reactive<ShipmentQuery>({
  keyword: '',
  phone: '',
  status: '',
  dateRange: ''
});

const statusOptions: Array<{ label: string; value: ShipmentStatus }> = [
  { label: '已揽收', value: 'created' },
  { label: '运输中', value: 'transporting' },
  { label: '派送中', value: 'delivering' },
  { label: '已签收', value: 'signed' },
  { label: '异常', value: 'exception' }
];

async function fetchData() {
  loading.value = true;
  try {
    tableData.value = await getShipments(query);
  } finally {
    loading.value = false;
  }
}

function resetQuery() {
  query.keyword = '';
  query.phone = '';
  query.status = '';
  query.dateRange = '';
  fetchData();
}

async function openDetail(row: Shipment) {
  selectedShipment.value = await getShipmentDetail(row.id);
  detailVisible.value = true;
}

onMounted(fetchData);
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div>
        <h1 class="page-title">运单查询</h1>
        <p class="page-subtitle">按运单号、手机号、状态和时间范围快速检索包裹</p>
      </div>
    </div>

    <section class="panel">
      <el-form :model="query" inline class="query-form">
        <el-form-item label="关键词">
          <el-input v-model="query.keyword" clearable placeholder="运单号 / 快递公司" />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="query.phone" clearable placeholder="寄件人 / 收件人手机号" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="query.status" clearable placeholder="全部状态" style="width: 140px">
            <el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="时间范围">
          <el-date-picker v-model="query.dateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" />
        </el-form-item>
        <el-form-item class="query-actions">
          <el-button type="primary" :icon="Search" @click="fetchData">查询</el-button>
          <el-button :icon="Refresh" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </section>

    <section class="panel">
      <div class="toolbar">
        <strong>运单列表</strong>
        <span class="muted">共 {{ tableData.length }} 条</span>
      </div>
      <el-table v-loading="loading" :data="tableData" stripe height="520">
        <el-table-column prop="trackingNo" label="运单号" width="170" fixed />
        <el-table-column prop="company" label="快递公司" width="120" />
        <el-table-column label="状态" width="110">
          <template #default="{ row }">
            <StatusTag :status="row.status" />
          </template>
        </el-table-column>
        <el-table-column label="寄件人" min-width="160">
          <template #default="{ row }">{{ row.sender.name }} / {{ row.sender.phone }}</template>
        </el-table-column>
        <el-table-column label="收件人" min-width="160">
          <template #default="{ row }">{{ row.receiver.name }} / {{ row.receiver.phone }}</template>
        </el-table-column>
        <el-table-column prop="currentOutlet" label="当前网点" min-width="150" />
        <el-table-column prop="updatedAt" label="更新时间" width="160" />
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="openDetail(row)">详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </section>

    <el-dialog v-model="detailVisible" title="运单详情" width="780px">
      <template v-if="selectedShipment">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="运单号">{{ selectedShipment.trackingNo }}</el-descriptions-item>
          <el-descriptions-item label="快递公司">{{ selectedShipment.company }}</el-descriptions-item>
          <el-descriptions-item label="状态"><StatusTag :status="selectedShipment.status" /></el-descriptions-item>
          <el-descriptions-item label="当前网点">{{ selectedShipment.currentOutlet }}</el-descriptions-item>
          <el-descriptions-item label="寄件人">{{ selectedShipment.sender.name }} / {{ selectedShipment.sender.phone }}</el-descriptions-item>
          <el-descriptions-item label="收件人">{{ selectedShipment.receiver.name }} / {{ selectedShipment.receiver.phone }}</el-descriptions-item>
          <el-descriptions-item label="寄件地址" :span="2">{{ selectedShipment.sender.address }}</el-descriptions-item>
          <el-descriptions-item label="收件地址" :span="2">{{ selectedShipment.receiver.address }}</el-descriptions-item>
        </el-descriptions>
        <h3 class="detail-title">物流轨迹</h3>
        <el-timeline>
          <el-timeline-item v-for="event in selectedShipment.events" :key="event.time" :timestamp="event.time" placement="top">
            <strong>{{ event.status }} · {{ event.location }}</strong>
            <p>{{ event.description }}</p>
          </el-timeline-item>
        </el-timeline>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.query-form {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 12px 16px;
}

.query-form :deep(.el-form-item) {
  margin-right: 0;
  margin-bottom: 0;
}

.query-actions {
  flex: 0 0 auto;
}

.query-actions :deep(.el-form-item__content) {
  flex-wrap: nowrap;
}

.detail-title {
  margin: 22px 0 14px;
  font-size: 16px;
}
</style>
