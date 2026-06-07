<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div>
        <h1 class="page-title">系统设置</h1>
        <p class="page-subtitle">账号信息、角色占位和基础配置</p>
      </div>
    </div>
    <section class="panel settings">
      <el-descriptions title="当前账号" :column="2" border>
        <el-descriptions-item label="用户名">{{ auth.user?.name }}</el-descriptions-item>
        <el-descriptions-item label="角色">{{ auth.user?.role }}</el-descriptions-item>
        <el-descriptions-item label="接口模式">Mock</el-descriptions-item>
        <el-descriptions-item label="权限策略">登录态校验，角色字段预留</el-descriptions-item>
      </el-descriptions>
      <el-divider />
      <el-form label-width="120px" class="settings-form">
        <el-form-item label="默认查询范围">
          <el-radio-group model-value="7">
            <el-radio-button label="3">近 3 天</el-radio-button>
            <el-radio-button label="7">近 7 天</el-radio-button>
            <el-radio-button label="30">近 30 天</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="异常提醒">
          <el-switch model-value active-text="开启" inactive-text="关闭" />
        </el-form-item>
        <el-form-item label="刷新频率">
          <el-select model-value="manual" style="width: 180px">
            <el-option label="手动刷新" value="manual" />
            <el-option label="每 5 分钟" value="5m" />
            <el-option label="每 15 分钟" value="15m" />
          </el-select>
        </el-form-item>
      </el-form>
    </section>
  </div>
</template>

<style scoped>
.settings {
  max-width: 860px;
}

.settings-form {
  max-width: 560px;
}
</style>
