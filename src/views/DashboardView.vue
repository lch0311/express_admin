<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { Box, CircleCheck, Search, Van, Warning } from '@element-plus/icons-vue';
import { getDashboardSummary } from '@/services/api';
import type { DashboardSummary } from '@/types';

const summary = ref<DashboardSummary>();

const chartWidth = 720;
const chartHeight = 260;
const chartPadding = {
  top: 20,
  right: 24,
  bottom: 44,
  left: 56
};

const cards = computed(() => [
  { label: '总运单', value: summary.value?.totalShipments || 0, icon: Box, color: '#2563eb' },
  { label: '运输中', value: summary.value?.transporting || 0, icon: Van, color: '#0f766e' },
  { label: '已签收', value: summary.value?.signed || 0, icon: CircleCheck, color: '#16a34a' },
  { label: '异常件', value: summary.value?.exceptions || 0, icon: Warning, color: '#dc2626' },
  { label: '今日查询量', value: summary.value?.todayQueries || 0, icon: Search, color: '#9333ea' }
]);

const trendData = computed(() => summary.value?.trend || []);
const minTrend = computed(() => Math.min(...trendData.value.map((item) => item.value), 0));
const maxTrend = computed(() => Math.max(...trendData.value.map((item) => item.value), 1));
const yTicks = computed(() => {
  const max = maxTrend.value;
  return [max, Math.round(max * 0.75), Math.round(max * 0.5), Math.round(max * 0.25), minTrend.value];
});

function xFor(index: number) {
  const innerWidth = chartWidth - chartPadding.left - chartPadding.right;
  const denominator = Math.max(trendData.value.length - 1, 1);
  return chartPadding.left + (innerWidth / denominator) * index;
}

function yFor(value: number) {
  const innerHeight = chartHeight - chartPadding.top - chartPadding.bottom;
  const range = Math.max(maxTrend.value - minTrend.value, 1);
  return chartPadding.top + innerHeight - ((value - minTrend.value) / range) * innerHeight;
}

const linePoints = computed(() =>
  trendData.value.map((item, index) => `${xFor(index)},${yFor(item.value)}`).join(' ')
);

const areaPoints = computed(() => {
  if (!trendData.value.length) return '';
  const bottom = chartHeight - chartPadding.bottom;
  return `${chartPadding.left},${bottom} ${linePoints.value} ${chartWidth - chartPadding.right},${bottom}`;
});

onMounted(async () => {
  summary.value = await getDashboardSummary();
});
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div>
        <h1 class="page-title">数据统计</h1>
        <p class="page-subtitle">运单查询、签收、异常和今日查询量概览</p>
      </div>
    </div>

    <section class="metric-grid">
      <div v-for="card in cards" :key="card.label" class="metric-card">
        <div class="metric-icon" :style="{ color: card.color, backgroundColor: `${card.color}14` }">
          <el-icon><component :is="card.icon" /></el-icon>
        </div>
        <span>{{ card.label }}</span>
        <strong>{{ card.value.toLocaleString() }}</strong>
      </div>
    </section>

    <section class="panel">
      <div class="toolbar">
        <strong>近 7 日查询趋势</strong>
        <span class="muted">Mock 数据</span>
      </div>
      <div class="line-chart">
        <svg :viewBox="`0 0 ${chartWidth} ${chartHeight}`" role="img" aria-label="近 7 日查询趋势折线图">
          <defs>
            <linearGradient id="trendArea" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stop-color="#2563eb" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#2563eb" stop-opacity="0.02" />
            </linearGradient>
          </defs>
          <g class="grid-lines">
            <line
              v-for="tick in yTicks"
              :key="tick"
              :x1="chartPadding.left"
              :x2="chartWidth - chartPadding.right"
              :y1="yFor(tick)"
              :y2="yFor(tick)"
            />
          </g>
          <g class="axis-labels">
            <text
              v-for="tick in yTicks"
              :key="tick"
              :x="chartPadding.left - 12"
              :y="yFor(tick) + 4"
              text-anchor="end"
            >
              {{ tick }}
            </text>
            <text
              v-for="(item, index) in trendData"
              :key="item.label"
              :x="xFor(index)"
              :y="chartHeight - 16"
              text-anchor="middle"
            >
              {{ item.label }}
            </text>
          </g>
          <polygon v-if="areaPoints" class="trend-area" :points="areaPoints" />
          <polyline v-if="linePoints" class="trend-line" :points="linePoints" />
          <g class="point-layer">
            <g v-for="(item, index) in trendData" :key="item.label">
              <circle class="point-halo" :cx="xFor(index)" :cy="yFor(item.value)" r="8" />
              <circle class="point" :cx="xFor(index)" :cy="yFor(item.value)" r="4.5" />
              <text class="point-value" :x="xFor(index)" :y="yFor(item.value) - 14" text-anchor="middle">
                {{ item.value }}
              </text>
            </g>
          </g>
        </svg>
      </div>
    </section>
  </div>
</template>

<style scoped>
.metric-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 14px;
}

.metric-card {
  min-height: 132px;
  padding: 18px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}

.metric-icon {
  display: inline-grid;
  place-items: center;
  width: 38px;
  height: 38px;
  margin-bottom: 16px;
  border-radius: 8px;
  font-size: 20px;
}

.metric-card span,
.metric-card strong {
  display: block;
}

.metric-card span {
  color: #6b7280;
  font-size: 13px;
}

.metric-card strong {
  margin-top: 8px;
  font-size: 28px;
}

.line-chart {
  width: 100%;
  min-height: 320px;
  padding: 6px 0 0;
}

.line-chart svg {
  display: block;
  width: 100%;
  height: 320px;
}

.grid-lines line {
  stroke: #e5e7eb;
  stroke-width: 1;
}

.axis-labels text {
  fill: #6b7280;
  font-size: 12px;
}

.trend-area {
  fill: url("#trendArea");
}

.trend-line {
  fill: none;
  stroke: #2563eb;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 3;
}

.point-halo {
  fill: #dbeafe;
  opacity: 0.85;
}

.point {
  fill: #ffffff;
  stroke: #2563eb;
  stroke-width: 3;
}

.point-value {
  fill: #1f2937;
  font-size: 12px;
  font-weight: 700;
}
</style>
