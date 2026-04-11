<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import { getSpaceCategoryAnalyze, getSpaceUserAnalyze } from '@/api/spaceAnalyzeController.ts'
import { message } from 'ant-design-vue'
import VChart from 'vue-echarts'
import 'echarts'

interface Props {
  queryAll?: boolean
  queryPublic?: boolean
  spaceId?: string | number
}

const props = withDefaults(defineProps<Props>(), {
  queryAll: false,
  queryPublic: false,
})
const loading = ref(false)
// 图表数据
const dataList = ref<API.SpaceUserAnalyzeVO[]>([])
// 时间维度
const timeDimension = ref<string>('day')
// 用户id，可选参数
const userId = ref<string>()
const timeDimensionOptions = [
  {
    label: '日',
    value: 'day',
  },
  {
    label: '周',
    value: 'week',
  },
  {
    label: '月',
    value: 'month',
  },
]

const doSearch = (value: string) => {
  userId.value = value
}

/**
 * 加载数据
 */
const fetchData = async () => {
  loading.value = true
  const res = await getSpaceUserAnalyze({
    queryAll: props.queryAll,
    queryPublic: props.queryPublic,
    spaceId: props.spaceId,
    timeDimension: timeDimension.value,
    userId: userId.value,
  })
  if (res.data.code === 20000) {
    dataList.value = res.data.data ?? []
  } else {
    message.error('获取数据失败，' + res.data.message)
  }
  loading.value = false
}

/**
 * 监听变量，改变时触发数据的重新加载
 */
watchEffect(() => {
  fetchData()
})

const options = computed(() => {
  const periods = dataList.value.map((item) => item.period) // 时间区间
  const counts = dataList.value.map((item) => item.count) // 上传数量

  return {
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: periods, name: '时间区间' },
    yAxis: { type: 'value', name: '上传数量' },
    series: [
      {
        name: '上传数量',
        type: 'line',
        data: counts,
        smooth: true, // 平滑折线
        emphasis: {
          focus: 'series',
        },
      },
    ],
  }
})
</script>

<template>
  <a-card title="用户上传分析">
    <v-chart :option="options" style="height: 320px" />
    <template #extra>
      <a-space>
        <a-segmented v-model:value="timeDimension" :options="timeDimensionOptions" />
        <a-input-search v-if="!spaceId" placeholder="请输入用户 id" enter-button="搜索用户" @search="doSearch" />
      </a-space>
    </template>
  </a-card>
</template>

<style scoped></style>
