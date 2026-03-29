<script setup lang="ts">
import GlobalHeader from '@/components/GlobalHeader.vue'
import GlobalSider from '@/components/GlobalSider.vue'
</script>

<template>
  <div id="basicLayout">
    <a-layout>
      <a-layout-header class="header">
        <GlobalHeader />
      </a-layout-header>
      <a-layout class="main">
        <GlobalSider class="sider" />
        <a-layout-content class="content">
          <router-view />
        </a-layout-content>
      </a-layout>
      <a-layout-footer class="footer"> Lv Tutu ©2026 Created by jjklkl </a-layout-footer>
    </a-layout>
  </div>
</template>

<style scoped>
#basicLayout .header {
  background: linear-gradient(to right, #fefefe, #fff);
  color: unset;
  padding-inline: 20px;
  margin-bottom: 2px;
}

#basicLayout .content {
  background: linear-gradient(to right, #fefefe, #fff);
  min-height: calc(100vh - 140px);
  padding: 20px 20px 40px;
}
#basicLayout .footer {
  text-align: center;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 10px;
}
#basicLayout .header {
  margin-bottom: 1px;
}

#basicLayout .sider {
  background: #fff;
  padding-top: 20px;
  border-right: 0.5px solid #eee;
}

#basicLayout :deep(.ant-menu-root) {
  border-bottom: none !important;
  border-inline-end: none !important;
}

#basicLayout :deep(.ant-layout-sider) {
  background: none;
}

#basicLayout :deep(.ant-layout-sider-zero-width-trigger){
  top: 20px;
  background: #eeeeee;
  color: #f093fb;
}
</style>
