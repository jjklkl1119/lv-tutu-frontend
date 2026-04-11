<script setup lang="ts">
import { useLoginUserStore } from '@/stores/useLoginUserStore.ts'
import { h, onMounted, reactive, ref } from 'vue'
import { message } from 'ant-design-vue'
import {
  getPictureVoPage,
  editPicture,
  getPictureTagAndCategory,
  deletePicture,
} from '@/api/pictureController.ts'
import { editSpace, getAllSpaceLevel } from '@/api/spaceController.ts'
import { formatSize } from '@/utils'
import PictureList from '@/components/PictureList.vue'
import { SPACE_LEVEL_MAP } from '@/constants/space.ts'
import PictureUpload from '@/components/PictureUpload.vue'
import UrlPictureUpload from '@/components/UrlPictureUpload.vue'
import { useMySpaceStore } from '@/stores/useMySpaceStore.ts'
import {
  CloudUploadOutlined,
  DownOutlined,
  EditOutlined,
  BarChartOutlined,
} from '@ant-design/icons-vue'
import EditPictureByBatchModal from '@/components/EditPictureByBatchModal.vue'
import router from '@/router'

const loginUserStore = useLoginUserStore()
const mySpaceStore = useMySpaceStore()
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
const dateFilter = ref<string>('')
// 选中的颜色
const selectedColor = ref<string>('')
const selectedColorName = ref<string>('')
// 分享弹窗引用
const batchEditPictureModalRef = ref()

// 搜索条件
const searchParams = reactive<any>({
  pageNum: 1,
  pageSize: 10,
  sortField: 'createTime',
  sortOrder: 'desc',
})

// 修改空间的表单
const editForm = ref({
  id: mySpaceStore.mySpace.id,
  spaceName: mySpaceStore.mySpace.spaceName,
})

// 分页参数
const onPageChange = (page, pageSize) => {
  searchParams.pageNum = page
  searchParams.pageSize = pageSize
  fetchData()
}

// 颜色选项
const colorOptions = [
  { value: '红色', color: '0xff4d4f' },
  { value: '橙色', color: '0xfa8c16' },
  { value: '黄色', color: '0xfadb14' },
  { value: '绿色', color: '0x52c41a' },
  { value: '青色', color: '0x13c2c2' },
  { value: '蓝色', color: '0x1890ff' },
  { value: '紫色', color: '0x722ed1' },
  { value: '粉色', color: '0xeb2f96' },
  { value: '棕色', color: '0x8b4513' },
  { value: '黑色', color: '0x000000' },
  { value: '灰色', color: '0xd9d9d9' },
  { value: '白色', color: '0xffffff' },
]

// 获取数据
const fetchData = async () => {
  loading.value = true
  const userId = loginUserStore.loginUser.id
  if (!userId) return
  // 转换搜索参数
  let startCreateTime: number | undefined
  const now = new Date()
  if (dateFilter.value === 'today') {
    startCreateTime = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  } else if (dateFilter.value === '7days') {
    startCreateTime = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).getTime()
  } else if (dateFilter.value === '30days') {
    startCreateTime = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).getTime()
  }
  //转换颜色搜索参数
  const params = {
    spaceId: mySpaceStore.mySpace.id,
    ...searchParams,
    ...(startCreateTime && { startCreateTime }),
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
    id: editForm.value.id,
    spaceName: editForm.value.spaceName,
  }
  openEdit.value = true
}

// 打开上传模态框
const openUploadModal = async () => {
  if (!mySpaceStore.mySpace.id) {
    message.error('空间信息未加载，请稍后再试')
    return
  }
  uploadedPicture.value = undefined
  pictureForm.name = ''
  pictureForm.introduction = ''
  pictureForm.category = ''
  pictureForm.tags = undefined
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
    await useMySpaceStore().fetchMySpace()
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
  pictureForm.tags = undefined
}

const doSearch = async () => {
  // 重置页码
  searchParams.pageNum = 1
  await fetchData()
}

// 清空搜索条件
const clearSearch = () => {
  searchParams.searchText = ''
  searchParams.category = ''
  searchParams.tags = []
  searchParams.picColor = ''
  dateFilter.value = ''
  selectedColor.value = ''
  selectedColorName.value = ''
  searchParams.pageNum = 1
  fetchData()
}
// 选择颜色
const selectColor = (colorValue: string, colorColor: string) => {
  selectedColor.value = colorValue
  searchParams.picColor = colorColor
  const color = colorOptions.find((c) => c.value === colorValue)
  selectedColorName.value = color ? color.value : ''
}

// 批量编辑成功后，刷新数据
const onBatchEditPictureSuccess = () => {
  fetchData()
}

// 打开批量编辑弹窗
const doBatchEdit = () => {
  if (batchEditPictureModalRef.value) {
    batchEditPictureModalRef.value.openModal()
  }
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
        <h2>
          {{ mySpaceStore.mySpace.spaceName }}（{{
            SPACE_LEVEL_MAP[mySpaceStore.mySpace.spaceLevel]
          }}）
        </h2>
        <a-space size="middle">
          <a-button type="primary" @click="openUploadModal" :icon="h(CloudUploadOutlined)">
            添加图片到空间
          </a-button>
          <a-button
            type="primary"
            ghost
            :icon="h(BarChartOutlined)"
            @click="router.push(`/space/analyze?spaceId=${mySpaceStore.mySpace.id}`)"
          >
            空间分析
          </a-button>

          <a-button @click="openEditModal" :icon="h(EditOutlined)"> 修改空间 </a-button>
          <a-tooltip
            :title="`占用空间 ${formatSize(mySpaceStore.mySpace.totalSize)} / ${formatSize(mySpaceStore.mySpace.maxSize)}`"
          >
            <a-progress
              type="circle"
              :percent="
                Number(
                  ((mySpaceStore.mySpace.totalSize * 100) / mySpaceStore.mySpace.maxSize).toFixed(
                    2,
                  ),
                )
              "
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
            <a-form-item label="创建日期">
              <a-select v-model:value="dateFilter" placeholder="请选择" style="min-width: 110px">
                <a-select-option value="">全部</a-select-option>
                <a-select-option value="today">今日</a-select-option>
                <a-select-option value="7days">最近7天</a-select-option>
                <a-select-option value="30days">最近一个月</a-select-option>
              </a-select>
            </a-form-item>

            <!-- 颜色选择器 -->
            <a-form-item label="颜色">
              <a-dropdown :trigger="['click']">
                <div class="color-selector-trigger">
                  <span class="selected-color-text">{{ selectedColorName || '全部' }}</span>
                  <DownOutlined />
                </div>
                <template #overlay>
                  <div class="color-selector-dropdown">
                    <div class="color-option-text" @click="selectColor('')">全部</div>
                    <div class="color-grid">
                      <div
                        v-for="color in colorOptions"
                        :key="color.value"
                        class="color-square"
                        :style="{ backgroundColor: color.color.replace('0x', '#') }"
                        :class="{ 'color-square-selected': selectedColor === color.value }"
                        @click="selectColor(color.value, color.color)"
                      ></div>
                    </div>
                  </div>
                </template>
              </a-dropdown>
            </a-form-item>
            <a-form-item>
              <a-button type="primary" html-type="submit" style="margin-right: 8px">搜索</a-button>
              <a-button @click="clearSearch" style="margin-right: 8px">清空</a-button>
              <a-tooltip :title="`可以对筛选结果进行批量编辑哦`">
                <a-button :icon="h(EditOutlined)" @click="doBatchEdit"> 批量编辑</a-button>
              </a-tooltip>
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
          :show-total="() => `图片总数 ${total} / ${mySpaceStore.mySpace.maxCount}`"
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
            <span> 没找到您的私有图片，快来创建第一张图片吧！ </span>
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
        当前空间等级：{{ SPACE_LEVEL_MAP[mySpaceStore.mySpace.spaceLevel] }}（ 大小
        {{ formatSize(mySpaceStore.mySpace.maxSize) }}， 数量 {{ mySpaceStore.mySpace.maxCount }}）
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
          :spaceId="mySpaceStore.mySpace.id"
          @uploadSuccess="onUploadSuccess"
        />
      </a-tab-pane>
      <a-tab-pane key="url" tab="URL 上传" force-render>
        <UrlPictureUpload
          :picture="uploadedPicture"
          :spaceId="mySpaceStore.mySpace.id"
          @uploadSuccess="onUploadSuccess"
        />
      </a-tab-pane>
      <a-tab-pane key="ai" tab="AI 生成" force-render>
        <p>这里是ai生成图片界面</p>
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
  <EditPictureByBatchModal
    ref="batchEditPictureModalRef"
    :pictureList="dataList"
    :onSuccess="onBatchEditPictureSuccess"
  />
</template>

<style scoped>
.color-selector-trigger {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  padding: 4px 8px;
  border: 1px solid #d9d9d9;
  border-radius: 2px;
  min-width: 120px;
  background: #fff;
  transition: all 0.3s;
}

.color-selector-trigger:hover {
  border-color: #40a9ff;
  box-shadow: 0 2px 0 rgba(24, 144, 255, 0.2);
}

.selected-color-text {
  flex: 1;
  font-size: 14px;
}

.color-selector-dropdown {
  padding: 12px;
  min-width: 220px;
  background: #fff;
}

.color-option-text {
  font-size: 14px;
  color: #333;
  text-align: center;
}

.color-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-top: 12px;
  padding: 8px;
  background: #fafafa;
  border-radius: 4px;
}

.color-square {
  width: 36px;
  height: 36px;
  border-radius: 4px;
  cursor: pointer;
  border: 2px solid transparent;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.2s;
}

.color-square:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.color-square-selected {
  border-color: #1890ff;
  box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.3);
}
</style>
