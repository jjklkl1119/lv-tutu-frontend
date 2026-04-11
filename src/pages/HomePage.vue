<script setup lang="ts">
// 数据
import { onMounted, reactive, ref } from 'vue'
import { message } from 'ant-design-vue'
import { getPictureTagAndCategory, getPictureVoPage } from '@/api/pictureController.ts'
import PictureList from '@/components/PictureList.vue'

const dataList = ref<API.PictureVO[]>([])
const total = ref(0)
const loading = ref(true)
const categoryList = ref<string[]>([])
const selectedCategory = ref<string>('all')
const tagList = ref<string[]>([])
const selectedTagList = ref<string[]>([])
const selectedDateFilter = ref<string>('')

// 搜索条件
const searchParams = reactive<API.PictureQueryDTO>({
  pageNum: 1,
  pageSize: 10,
  sortField: 'createTime',
  sortOrder: 'descend',
})

// 切换页号时，会修改搜索参数并获取数据
const onPageChange = (page: number, pageSize: number) => {
  searchParams.pageNum = page
  searchParams.pageSize = pageSize
  fetchData()
}

// 获取数据
const fetchData = async () => {
  loading.value = true
  // 转换搜索参数
  let startCreateTime: number | undefined
  const now = new Date()
  if (selectedDateFilter.value === 'today') {
    startCreateTime = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  } else if (selectedDateFilter.value === '7days') {
    startCreateTime = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).getTime()
  } else if (selectedDateFilter.value === '30days') {
    startCreateTime = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).getTime()
  }
  const params: any = {
    ...searchParams,
    tags: [],
    ...(startCreateTime && { startCreateTime }),
  }
  if (selectedCategory.value !== 'all') {
    params.category = selectedCategory.value
  }
  selectedTagList.value.forEach((useTag, index) => {
    if (useTag && tagList.value[index] !== undefined) {
      ;(params.tags as string[]).push(tagList.value[index] as string)
    }
  })
  const res = await getPictureVoPage(params)
  if (res.data.code === 20000 && res.data.data) {
    dataList.value = res.data.data.records ?? []
    total.value = Number(res.data.data.total ?? 0)
  } else {
    message.error('获取数据失败，' + res.data.message)
  }
  loading.value = false
}

const doSearch = () => {
  // 重置搜索条件
  searchParams.pageNum = 1
  fetchData()
}

// 获取标签和分类选项
const getTagCategoryOptions = async () => {
  const res = await getPictureTagAndCategory()
  if (res.data.code === 20000 && res.data.data) {
    // 转换成下拉选项组件接受的格式
    categoryList.value = res.data.data.categories ?? []
    tagList.value = res.data.data.tags ?? []
  } else {
    message.error('加载分类标签失败，' + res.data.message)
  }
}

// 页面加载时请求一次
onMounted(() => {
  fetchData()
  getTagCategoryOptions()
})
</script>

<template>
  <div id="homePage">
    <!-- 搜索框 -->
    <div class="search-bar">
      <a-input-search
        placeholder="从海量图片中搜索"
        v-model:value="searchParams.searchText"
        enter-button="搜索"
        size="large"
        @search="doSearch"
      />
    </div>
    <!-- 分类 + 时间 -->
    <div class="filter-bar">
      <a-tabs v-model:activeKey="selectedCategory" @change="doSearch">
        <a-tab-pane key="all" tab="全部" />
        <a-tab-pane v-for="category in categoryList" :key="category" :tab="category" />
      </a-tabs>
      <div class="date-filter">
        <span style="margin-right: 8px">时间：</span>
        <a-select
          v-model:value="selectedDateFilter"
          placeholder="请选择时间"
          style="min-width: 120px"
          @change="doSearch"
        >
          <a-select-option value="">全部</a-select-option>
          <a-select-option value="today">今日</a-select-option>
          <a-select-option value="7days">最近7天</a-select-option>
          <a-select-option value="30days">最近一个月</a-select-option>
        </a-select>
      </div>
    </div>
    <div class="tag-bar">
      <span style="margin-right: 8px">标签：</span>
      <a-space :size="[0, 8]" wrap>
        <a-checkable-tag
          v-for="(tag, index) in tagList"
          :key="tag"
          v-model:checked="selectedTagList[index]"
          @change="doSearch"
        >
          {{ tag }}
        </a-checkable-tag>
      </a-space>
    </div>

    <a-divider style="height: 2px; background-color: #7cb305" />

    <!-- 图片列表 -->
    <PictureList :dataList="dataList" :loading="loading" />
    <a-pagination
      style="text-align: right"
      v-model:current="searchParams.pageNum"
      v-model:pageSize="searchParams.pageSize"
      :total="total"
      :showSizeChanger="false"
      @change="onPageChange"
    />
  </div>
</template>

<style scoped>
#homePage .search-bar {
  max-width: 560px;
  margin: 0 auto 16px;
}
.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.filter-bar .date-filter {
  width: 15%; /* 右侧占 15% */
}

#homePage .ant-tabs {
  width: 85%; /* 左侧占 85% */
}
</style>
