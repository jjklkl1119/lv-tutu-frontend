<script setup lang="ts">
import { useLoginUserStore } from '@/stores/useLoginUserStore.ts'
import { onMounted, reactive, ref } from 'vue'
import { message } from 'ant-design-vue'
import { getPictureVoPage } from '@/api/pictureController.ts'
import { getSpaceVoById, getSpaceVoPage } from '@/api/spaceController.ts'
import { formatSize } from '@/utils'
import PictureList from '@/components/PictureList.vue'

const loginUserStore = useLoginUserStore()
const space = ref<API.SpaceVO>({})
// 数据
const dataList = ref([])
const total = ref(0)
const loading = ref(true)

// 搜索条件
const searchParams = reactive<API.PictureQueryDTO>({
  pageNum: 1,
  pageSize: 10,
  sortField: 'createTime',
  sortOrder: 'desc',
})

// 分页参数
const onPageChange = (page, pageSize) => {
  searchParams.pageNum = page
  searchParams.pageSize = pageSize
  fetchData()
}

// 获取数据
const fetchData = async () => {
  loading.value = true
  const userId = loginUserStore.loginUser.id
  if (!userId) return
  try {
    const res = await getSpaceVoPage({
      userId: userId,
      pageNum: 1,
      pageSize: 1,
    })
    if (res.data.code === 20000) {
      if (res.data.data?.records?.length > 0) {
        space.value = res.data.data.records[0]
      }
    } else {
      message.error('获取空间详情失败，' + res.data.message)
    }
  } catch (e: any) {
    message.error('获取空间详情失败：' + e.message)
  }
  console.log(space.value.id)
  // 转换搜索参数
  const params = {
    spaceId: space.value.id,
    ...searchParams,
  }
  const res = await getPictureVoPage(params)
  if (res.data.data) {
    dataList.value = res.data.data.records ?? []
    total.value = res.data.data.total ?? 0
  } else {
    message.error('获取数据失败，' + res.data.message)
  }
  loading.value = false
}

onMounted(() => {
  fetchData()
})
</script>

<template>
  <div id="mySpacePage">
    <div v-if="loginUserStore.loginUser.id">
      <!-- 空间信息 -->
      <a-flex justify="space-between">
        <h2>{{ space.spaceName }}（私有空间）</h2>
        <a-space size="middle">
          <a-button type="primary" :href="`/add_picture?spaceId=${space.id}`">
            + 创建图片
          </a-button>
          <a-button> 修改空间信息 </a-button>
          <a-tooltip
            :title="`占用空间 ${formatSize(space.totalSize)} / ${formatSize(space.maxSize)}`"
          >
            <a-progress
              type="circle"
              :percent="((space.totalSize * 100) / space.maxSize).toFixed(2)"
              :size="42"
            />
          </a-tooltip>
        </a-space>
      </a-flex>

      <a-divider style="height: 2px; background-color: #7cb305" />
      <!-- 图片列表 -->
      <div v-if="dataList.values.length > 0">
        <PictureList :dataList="dataList" :loading="loading" />
        <a-pagination
          style="text-align: right"
          v-model:current="searchParams.pageNum"
          v-model:pageSize="searchParams.pageSize"
          :total="total"
          :show-total="() => `图片总数 ${total} / ${space.maxCount}`"
          @change="onPageChange"
        />
      </div>
      <div v-else>
        </div>
    </div>
  </div>
</template>

<style scoped></style>
