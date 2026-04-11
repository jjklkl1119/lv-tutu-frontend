<script setup lang="ts">
import SpaceUsageAnalyze from '@/components/analyze/SpaceUsageAnalyze.vue'
import SpaceCategoryAnalyze from '@/components/analyze/SpaceCategoryAnalyze.vue'
import SpaceTagsAnalyze from '@/components/analyze/SpaceTagsAnalyze.vue'
import SpacePicSizeAnalyze from '@/components/analyze/SpacePicSizeAnalyze.vue'
import SpaceUserAnalyze from '@/components/analyze/SpaceUserAnalyze.vue'
import SpaceRankAnalyze from '@/components/analyze/SpaceRankAnalyze.vue'
import { useRoute } from 'vue-router'
import { computed, onMounted, ref } from 'vue'
import { useMySpaceStore } from '@/stores/useMySpaceStore.ts'
import { useLoginUserStore } from '@/stores/useLoginUserStore.ts'
import router from '@/router'
import { getSpaceVoById } from '@/api/spaceController.ts'

const route = useRoute()
const mySpaceStore = useMySpaceStore()
const mySpace = mySpaceStore.mySpace
const loginUserStore = useLoginUserStore()
const loginUser = loginUserStore.loginUser
const spaceName = ref<string | undefined>("")

const isAdmin = computed(() => {
  return loginUser.userRole === 'admin'
})

// 空间 id
const spaceId = computed(() => {
  return route.query?.spaceId as string
})
// 是否查询所有空间
const queryAll = computed(() => {
  return !!route.query?.queryAll
})
// 是否查询公共空间
const queryPublic = computed(() => {
  return !!route.query?.queryPublic
})

//查询空间名称
const getSpaceName = async () => {
  if (!spaceId.value) return
  const res = await getSpaceVoById({
    id: spaceId.value
  })
  if(res.data?.code === 20000){
    spaceName.value = res.data?.data.spaceName
  }
  else{
    spaceName.value = '未知'
  }
}

onMounted(() => {
  getSpaceName()
})
</script>

<template>
  <div id="spaceAnalyzePage">
    <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px">
      <a-button @click="router.back()">返回</a-button>
      <h2 style="margin: 0">
        空间图库分析 -
        <span v-if="queryAll"> 全部空间 </span>
        <span v-else-if="queryPublic"> 公共图库 </span>
        <span v-else>
          <a :href="`/my`" target="_blank">空间名称：{{spaceName}}</a>
        </span>
      </h2>
    </div>

    <a-row :gutter="[16, 16]">
      <!-- 空间使用分析 -->
      <a-col :xs="24" :md="12">
        <SpaceUsageAnalyze :spaceId="spaceId" :queryAll="queryAll" :queryPublic="queryPublic" />
      </a-col>
      <!-- 空间分类分析 -->
      <a-col :xs="24" :md="12">
        <SpaceCategoryAnalyze :spaceId="spaceId" :queryAll="queryAll" :queryPublic="queryPublic" />
      </a-col>
      <!-- 标签分析 -->
      <a-col :xs="24" :md="12">
        <SpaceTagsAnalyze :spaceId="spaceId" :queryAll="queryAll" :queryPublic="queryPublic" />
      </a-col>
      <!-- 图片大小分段分析 -->
      <a-col :xs="24" :md="12">
        <SpacePicSizeAnalyze :spaceId="spaceId" :queryAll="queryAll" :queryPublic="queryPublic" />
      </a-col>
      <!-- 用户上传行为分析 -->
      <a-col :xs="24" :md="12">
        <SpaceUserAnalyze :spaceId="spaceId" :queryAll="queryAll" :queryPublic="queryPublic" />
      </a-col>
      <!-- 空间使用排行分析 -->
      <a-col :xs="24" :md="12">
        <SpaceRankAnalyze
          v-if="isAdmin && !spaceId"
          :spaceId="spaceId"
          :queryAll="queryAll"
          :queryPublic="queryPublic"
        />
      </a-col>
    </a-row>
  </div>
</template>

<style scoped></style>
