<script setup lang="ts">
import type { ShipmentStatus } from '@/types';

const props = defineProps<{
  status: ShipmentStatus | 'active' | 'paused' | 'pending' | 'processing' | 'closed';
}>();

const statusMap: Record<string, { label: string; type: 'primary' | 'success' | 'warning' | 'danger' | 'info' }> = {
  created: { label: '已揽收', type: 'info' },
  transporting: { label: '运输中', type: 'primary' },
  delivering: { label: '派送中', type: 'warning' },
  signed: { label: '已签收', type: 'success' },
  exception: { label: '异常', type: 'danger' },
  active: { label: '启用', type: 'success' },
  paused: { label: '暂停', type: 'warning' },
  pending: { label: '待处理', type: 'danger' },
  processing: { label: '处理中', type: 'warning' },
  closed: { label: '已关闭', type: 'success' }
};
</script>

<template>
  <el-tag :type="statusMap[props.status]?.type || 'info'" effect="light" round>
    {{ statusMap[props.status]?.label || props.status }}
  </el-tag>
</template>
