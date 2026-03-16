<script setup lang="ts">
import GlobalHeader from '@/components/GlobalHeader.vue'
</script>

<template>
  <div id="basicLayout">
    <a-layout>
      <a-layout-header class="header">
        <GlobalHeader />
      </a-layout-header>
      <a-layout-content class="content">
        <router-view />
      </a-layout-content>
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
  padding: 20px 20px 30px;
}
#basicLayout .footer {
  text-align: center;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 10px;
}
</style>
