<script lang="ts" setup>
import { SmileOutlined } from '@ant-design/icons-vue'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { message } from 'ant-design-vue'
import dayjs from 'dayjs'
import { getSpaceById, getSpacePage, updateSpace } from '@/api/spaceController.ts'
import { SPACE_LEVEL_MAP, SPACE_LEVEL_OPTIONS, SPACE_LEVEL_DEFAULTS } from '@/constants/space.ts'
import { formatSize } from '@/utils'
import { deleteAllPictureInSpace } from '@/api/pictureController.ts'
import router from '@/router'
const columns = [
  {
    title: 'id',
    dataIndex: 'id',
    width: 80,
  },
  {
    title: '空间名称',
    dataIndex: 'spaceName',
  },
  {
    title: '空间级别',
    dataIndex: 'spaceLevel',
  },
  {
    title: '使用情况',
    dataIndex: 'spaceUseInfo',
  },
  {
    title: '用户 id',
    dataIndex: 'userId',
    width: 80,
  },
  {
    title: '创建时间',
    dataIndex: 'createTime',
  },
  {
    title: '编辑时间',
    dataIndex: 'editTime',
  },
  {
    title: '操作',
    key: 'action',
  },
]

// 数据
const dataList = ref([])
const total = ref(0)
const open = ref<boolean>(false)

// 编辑表单数据
const editForm = reactive<API.SpaceUpdateDTO>({
  id: undefined,
  spaceName: '',
  spaceLevel: undefined,
  maxSize: undefined,
  maxCount: undefined,
})

// 搜索条件
const searchParams = reactive<API.SpaceQueryDTO>({
  pageNum: 1,
  pageSize: 10,
  sortField: 'createTime',
  sortOrder: 'descend',
})

// 分页参数
const pagination = computed(() => {
  return {
    current: searchParams.pageNum ?? 1,
    pageSize: searchParams.pageSize ?? 10,
    total: total.value,
    showSizeChanger: true,
    showTotal: (total) => `共 ${total} 条`,
  }
})

// 获取数据
const fetchData = async () => {
  const res = await getSpacePage({
    ...searchParams,
  })
  if (res.data.code === 20000 && res.data.data) {
    dataList.value = res.data.data.records ?? []
    total.value = res.data.data.total ?? 0
  } else {
    message.error('获取数据失败，' + res.data.message)
  }
}

// 页面加载时请求一次
onMounted(() => {
  fetchData()
})

// 获取数据
const doSearch = () => {
  // 重置搜索条件
  searchParams.pageNum = 1
  fetchData()
}

// 表格变化处理
const doTableChange = (page: any) => {
  searchParams.pageNum = page.current
  searchParams.pageSize = page.pageSize
  fetchData()
}

// 删除数据
const doDelete = async (id: string) => {
  if (!id) {
    return
  }
  const res = await deleteAllPictureInSpace({ id })
  if (res.data.code === 20000) {
    message.success('清空成功')
    // 刷新数据
    await fetchData()
  } else {
    message.error('清空失败')
  }
}

// 编辑空间
const doEditSpace = async (id: string) => {
  if (!id) return
  const res = await getSpaceById({ id }) // 直接传递字符串以避免精度丢失
  if (res.data.code === 20000 && res.data.data) {
    editForm.id = id // 保持字符串以避免精度丢失
    editForm.spaceName = res.data.data.spaceName || ''
    editForm.spaceLevel = res.data.data.spaceLevel
    editForm.maxSize = res.data.data.maxSize
    editForm.maxCount = res.data.data.maxCount
    open.value = true
  } else {
    message.error('获取空间信息失败，' + res.data.message)
  }
}

const handleEditSpace = async () => {
  if (!editForm.id || !editForm.spaceName?.trim()) {
    message.error('请填写空间名称')
    return
  }
  const res = await updateSpace(editForm) // 忽略类型错误，因为 id 是字符串
  if (res.data.code === 20000) {
    message.success('编辑成功')
    open.value = false
    // 清空表单
    editForm.id = undefined
    editForm.spaceName = ''
    editForm.spaceLevel = undefined
    editForm.maxSize = undefined
    editForm.maxCount = undefined
    // 刷新数据
    await fetchData()
  } else {
    message.error('编辑失败，' + res.data.message)
  }
}

// 监听空间级别变化，自动更新 maxSize 和 maxCount
watch(
  () => editForm.spaceLevel,
  (newLevel) => {
    if (newLevel !== undefined && SPACE_LEVEL_DEFAULTS[newLevel]) {
      editForm.maxSize = SPACE_LEVEL_DEFAULTS[newLevel].maxSize
      editForm.maxCount = SPACE_LEVEL_DEFAULTS[newLevel].maxCount
    }
  },
)

// 计算属性：最大大小 MB
const maxSizeMB = computed({
  get: () => (editForm.maxSize ? editForm.maxSize / (1024 * 1024) : 0),
  set: (value: number) => {
    editForm.maxSize = value ? Math.round(value * 1024 * 1024) : 0
  },
})
</script>

<template>
  <div id="SpaceManagerPage">
    <a-flex justify="space-between">
      <h2>空间管理</h2>
      <a-space>
        <a-button type="primary" ghost @click="router.push(`/space/analyze?queryPublic=1`)">
          分析公共图库
        </a-button>
        <a-button type="primary" ghost @click="router.push(`/space/analyze?queryAll=1`)">
          分析全空间
        </a-button>
      </a-space>
    </a-flex>
    <a-divider style="height: 2px; background-color: #7cb305" />
    <a-form layout="inline" :model="searchParams" @finish="doSearch" class="search-form">
      <a-form-item label="空间名称" name="spaceName">
        <a-input v-model:value="searchParams.spaceName" placeholder="请输入空间名称" allow-clear />
      </a-form-item>
      <a-form-item label="空间级别" name="spaceLevel">
        <a-select
          v-model:value="searchParams.spaceLevel"
          :options="SPACE_LEVEL_OPTIONS"
          placeholder="请输入空间级别"
          style="min-width: 180px"
          allow-clear
        />
      </a-form-item>
      <a-form-item label="用户 id" name="userId">
        <a-input v-model:value="searchParams.userId" placeholder="请输入用户 id" allow-clear />
      </a-form-item>
      <a-form-item>
        <a-button type="primary" html-type="submit">搜索</a-button>
      </a-form-item>
    </a-form>

    <a-table
      :columns="columns"
      :data-source="dataList"
      :pagination="pagination"
      @change="doTableChange"
    >
      <template #headerCell="{ column }">
        <template v-if="column.key === 'name'">
          <span>
            <smile-outlined />
            Name
          </span>
        </template>
      </template>

      <template #bodyCell="{ column, record }">
        <!-- 空间级别 -->
        <template v-if="column.dataIndex === 'spaceLevel'">
          <a-tag>{{ SPACE_LEVEL_MAP[record.spaceLevel] }}</a-tag>
        </template>
        <!-- 使用情况 -->
        <template v-if="column.dataIndex === 'spaceUseInfo'">
          <div>大小：{{ formatSize(record.totalSize) }} / {{ formatSize(record.maxSize) }}</div>
          <div>数量：{{ record.totalCount }} / {{ record.maxCount }}</div>
        </template>
        <template v-else-if="column.dataIndex === 'createTime'">
          {{ dayjs(record.createTime).format('YYYY-MM-DD HH:mm:ss') }}
        </template>
        <template v-else-if="column.dataIndex === 'editTime'">
          {{ dayjs(record.editTime).format('YYYY-MM-DD HH:mm:ss') }}
        </template>
        <template v-else-if="column.key === 'action'">
          <a-space wrap>
            <a-button type="link" @click="doEditSpace(record.id)"> 编辑 </a-button>
            <a-button type="link" @click="router.push(`/space/analyze?spaceId=${record.id}`)">
              分析
            </a-button>
            <a-button type="link" danger @click="doDelete(record.id)">清空</a-button>
          </a-space>
        </template>
      </template>
    </a-table>

    <div id="editModel">
      <a-modal
        v-model:open="open"
        title="编辑空间信息"
        @ok="handleEditSpace"
        cancelText="取消"
        okText="提交"
      >
        <a-form layout="vertical" :model="editForm">
          <a-form-item label="空间名称" name="spaceName" required>
            <a-input v-model:value="editForm.spaceName" placeholder="请输入空间名称" allow-clear />
          </a-form-item>
          <a-form-item label="空间级别" name="spaceLevel">
            <a-select
              v-model:value="editForm.spaceLevel"
              :options="SPACE_LEVEL_OPTIONS"
              placeholder="请选择空间级别"
              allow-clear
            />
          </a-form-item>
          <a-form-item label="最大大小(MB)" name="maxSize">
            <a-input-number
              v-model:value="maxSizeMB"
              :min="0"
              placeholder="请输入最大大小"
              style="width: 100%"
            />
          </a-form-item>
          <a-form-item label="最大图片数量" name="maxCount">
            <a-input-number
              v-model:value="editForm.maxCount"
              :min="0"
              placeholder="请输入最大数量"
              style="width: 100%"
            />
          </a-form-item>
        </a-form>
      </a-modal>
    </div>
  </div>
</template>

<style scoped>
.search-form {
  margin-bottom: 16px;
}
</style>
