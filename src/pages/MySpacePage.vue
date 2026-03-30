<script setup lang="ts">
import { useLoginUserStore } from '@/stores/useLoginUserStore.ts'
import { onMounted, reactive, ref } from 'vue'
import { message } from 'ant-design-vue'
import {
  getPictureVoPage,
  editPicture,
  getPictureTagAndCategory,
  deletePicture,
} from '@/api/pictureController.ts'
import { editSpace, getAllSpaceLevel, getSpaceVoPage } from '@/api/spaceController.ts'
import { formatSize } from '@/utils'
import PictureList from '@/components/PictureList.vue'
import { SPACE_LEVEL_MAP } from '@/constants/space.ts'
import PictureUpload from '@/components/PictureUpload.vue'
import UrlPictureUpload from '@/components/UrlPictureUpload.vue'
import { PIC_REVIEW_STATUS_OPTIONS } from '@/constants/picture.ts'

const loginUserStore = useLoginUserStore()
const space = ref<API.SpaceVO>({})
// 数据
const dataList = ref([])
const total = ref(0)
const loading = ref(true)
const openEdit = ref(false)
const spaceLevelList = ref<API.SpaceLevelVO[]>([])
const openUpload = ref(false)
const uploadedPicture = ref<API.PictureVO>()
const uploadType = ref<'file' | 'url'>('file')
const categoryOptions = ref<{ value: string; label: string }[]>([])
const tagOptions = ref<{ value: string; label: string }[]>([])
const pictureForm = reactive<API.PictureEditDTO>({})
const activeKey = ref([])

// 搜索条件
const searchParams = reactive<API.PictureQueryDTO>({
  pageNum: 1,
  pageSize: 10,
  sortField: 'createTime',
  sortOrder: 'desc',
})

// 修改空间的表单
const editForm = ref({
  id: space.value.id,
  spaceName: space.value.spaceName,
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
  // 转换搜索参数
  const params = {
    spaceId: space.value.id,
    ...searchParams,
  }
  try {
    const res = await getPictureVoPage(params)
    if (res.data.data) {
      dataList.value = res.data.data.records ?? []
      total.value = Number(res.data.data.total ?? 0)
    } else {
      message.error('获取数据失败，' + res.data.message)
    }
  } catch (e: any) {
    message.error('获取数据失败：' + e.message)
  }
  loading.value = false
}

// 打开编辑模态框
const openEditModal = () => {
  editForm.value = {
    id: space.value.id,
    spaceName: space.value.spaceName,
  }
  openEdit.value = true
}

// 打开上传模态框
const openUploadModal = async () => {
  if (!space.value.id) {
    await fetchData()
    message.error('空间信息未加载，请稍后再试')
    return
  }
  uploadedPicture.value = undefined
  pictureForm.name = ''
  pictureForm.introduction = ''
  pictureForm.category = ''
  pictureForm.tags = []
  openUpload.value = true
}

// 上传成功回调
const onUploadSuccess = (newPicture: API.PictureVO) => {
  uploadedPicture.value = newPicture
  pictureForm.name = newPicture.name
}

// 提交上传
const handleUploadSubmit = async () => {
  if (!uploadedPicture.value) return
  const pictureId = uploadedPicture.value.id
  if (!pictureId) return
  const res = await editPicture({
    id: pictureId,
    ...pictureForm,
  })
  if (res.data.code === 20000 && res.data.data) {
    message.success('图片添加成功')
    await fetchData()
    openUpload.value = false
  } else {
    message.error('添加失败，' + res.data.message)
  }
}

// 提交编辑
const handleEditSpace = async () => {
  const res = await editSpace({
    id: editForm.value.id,
    spaceName: editForm.value.spaceName,
  })
  if (res.data.code === 20000) {
    message.success('修改成功')
    // 重新获取空间信息
    await fetchData()
    openEdit.value = false
  } else {
    message.error('修改失败，' + res.data.message)
  }
}

// 获取空间级别
const fetchSpaceLevelList = async () => {
  const res = await getAllSpaceLevel()
  if (res.data.code === 20000 && res.data.data) {
    spaceLevelList.value = res.data.data
  } else {
    message.error('加载空间级别失败，' + res.data.message)
  }
}

// 获取标签和分类选项
const getTagCategoryOptions = async () => {
  const res = await getPictureTagAndCategory()
  if (res.data.code === 20000 && res.data.data) {
    // 转换成下拉选项组件接受的格式
    tagOptions.value = (res.data.data.tags ?? []).map((data: string) => {
      return {
        value: data,
        label: data,
      }
    })
    categoryOptions.value = (res.data.data.categories ?? []).map((data: string) => {
      return {
        value: data,
        label: data,
      }
    })
  } else {
    message.error('加载选项失败，' + res.data.message)
  }
}

const handleUploadCancel = async () => {
  if (uploadedPicture.value && uploadedPicture.value.id) {
    try {
      await deletePicture({ id: uploadedPicture.value.id })
    } catch (e: any) {
      message.error('撤销上传失败：' + (e.message || ''))
    }
  }
  uploadedPicture.value = undefined
  openUpload.value = false
  // 重置表单
  pictureForm.name = ''
  pictureForm.introduction = ''
  pictureForm.category = ''
  pictureForm.tags = []
}

const doSearch = async () => {
  message.info('正在搜索...')
  // 重置页码
  searchParams.pageNum = 1
  await fetchData()
}

onMounted(() => {
  fetchSpaceLevelList()
  getTagCategoryOptions()
  fetchData()
})
</script>

<template>
  <div id="mySpacePage">
    <div v-if="loginUserStore.loginUser.id">
      <!-- 空间信息 -->
      <a-flex justify="space-between">
        <h2>{{ space.spaceName }}（{{ SPACE_LEVEL_MAP[space.spaceLevel] }}）</h2>
        <a-space size="middle">
          <a-button type="primary" @click="openUploadModal"> 添加图片到空间 </a-button>
          <a-button @click="openEditModal"> 修改空间 </a-button>
          <a-tooltip
            :title="`占用空间 ${formatSize(space.totalSize)} / ${formatSize(space.maxSize)}`"
          >
            <a-progress
              type="circle"
              :percent="Number(((space.totalSize * 100) / space.maxSize).toFixed(2))"
              :size="42"
            />
          </a-tooltip>
        </a-space>
      </a-flex>

      <a-divider style="height: 2px; background-color: #7cb305" />
      <a-collapse
        v-model:activeKey="activeKey"
        :bordered="false"
        style="background: #fefefe; margin-bottom: 4px"
      >
        <a-collapse-panel key="1" header="筛选器">
          <a-form layout="inline" :model="searchParams" @finish="doSearch" class="search-form">
            <a-form-item label="关键词">
              <a-input
                v-model:value="searchParams.searchText"
                placeholder="输入图片名称或简介"
                allow-clear
              />
            </a-form-item>
            <a-form-item label="类型">
              <a-input
                v-model:value="searchParams.category"
                placeholder="输入图片类型"
                allow-clear
              />
            </a-form-item>
            <a-form-item label="标签" name="tags">
              <a-select
                v-model:value="searchParams.tags"
                mode="tags"
                placeholder="请输入标签"
                style="min-width: 180px"
                allowClear
              />
            </a-form-item>
            <a-form-item>
              <a-button type="primary" html-type="submit">搜索</a-button>
            </a-form-item>
          </a-form>
        </a-collapse-panel>
      </a-collapse>
      <!-- 图片列表 -->
      <div v-if="dataList.length > 0">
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
        <a-empty
          image="https://gw.alipayobjects.com/mdn/miniapp_social/afts/img/A*pevERLJC9v0AAAAAAAAAAABjAQAAAQ/original"
          :image-style="{
            height: '120px',
          }"
        >
          <template #description>
            <span> 你还没有创建任何图片，快来创建第一张图片吧！ </span>
          </template>
          <a-button type="primary">添加图片</a-button>
        </a-empty>
      </div>
    </div>
  </div>

  <!-- 编辑空间模态框 -->
  <a-modal
    v-model:open="openEdit"
    title="修改空间"
    @ok="handleEditSpace"
    cancelText="取消"
    okText="确定"
  >
    <a-form>
      <a-form-item label="空间名称">
        <a-input v-model:value="editForm.spaceName" />
      </a-form-item>
      <a-typography-paragraph>
        当前空间等级：{{ SPACE_LEVEL_MAP[space.spaceLevel] }}（ 大小
        {{ formatSize(space.maxSize) }}， 数量 {{ space.maxCount }}）
      </a-typography-paragraph>
    </a-form>

    <a-card title="空间级别介绍">
      <a-typography-paragraph>
        * 目前仅支持开通普通版，如需升级空间，请联系管理员
        <a href="" @click.prevent>jjklkl</a>
      </a-typography-paragraph>
      <a-typography-paragraph v-for="spaceLevel in spaceLevelList">
        {{ spaceLevel.text }}： 大小 {{ formatSize(spaceLevel.maxSize) }}， 数量
        {{ spaceLevel.maxCount }}
      </a-typography-paragraph>
    </a-card>
  </a-modal>

  <!-- 上传图片模态框 -->
  <a-modal
    v-model:open="openUpload"
    title="上传图片"
    @ok="handleUploadSubmit"
    @cancel="handleUploadCancel"
    cancelText="取消"
    okText="确定"
  >
    <!-- 选择上传方式 -->
    <a-tabs v-model:activeKey="uploadType">
      <a-tab-pane key="file" tab="文件上传">
        <PictureUpload
          :picture="uploadedPicture"
          :spaceId="space.id"
          @uploadSuccess="onUploadSuccess"
        />
      </a-tab-pane>
      <a-tab-pane key="url" tab="URL 上传" force-render>
        <UrlPictureUpload
          :picture="uploadedPicture"
          :spaceId="space.id"
          @uploadSuccess="onUploadSuccess"
        />
      </a-tab-pane>
    </a-tabs>
    <a-form
      v-if="uploadedPicture"
      layout="vertical"
      :model="pictureForm"
      @finish="handleUploadSubmit"
    >
      <a-form-item label="名称" name="name">
        <a-input v-model:value="pictureForm.name" placeholder="请输入名称" />
      </a-form-item>
      <a-form-item label="简介" name="introduction">
        <a-textarea
          v-model:value="pictureForm.introduction"
          placeholder="请输入简介"
          :auto-size="{ minRows: 1, maxRows: 5 }"
          allowClear
        />
      </a-form-item>
      <a-form-item label="分类" name="category">
        <a-auto-complete
          v-model:value="pictureForm.category"
          placeholder="请输入分类"
          allowClear
          :options="categoryOptions"
        />
      </a-form-item>
      <a-form-item label="标签" name="tags">
        <a-select
          v-model:value="pictureForm.tags"
          mode="tags"
          placeholder="请输入标签"
          allowClear
          :options="tagOptions"
        />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<style scoped></style>
