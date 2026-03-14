<script setup lang="ts">
import BasicLayout from '@/layouts/BasicLayout.vue'
import { test } from '@/api/testController.ts'

test().then(res => {
  console.log(res)
})

</script>

<template>
  <div id="app">
    <basic-layout></basic-layout>
  </div>
</template>

<style scoped>
</style>
