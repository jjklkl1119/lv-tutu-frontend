<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { uploadPictureByBatch } from '@/api/pictureController.ts'
import { getPictureTagAndCategory } from '@/api/pictureController.ts'
import { onMounted } from 'vue'

const router = useRouter()
const formData = reactive<API.PictureUploadByBatchDTO>({
  count: 10,
  introduction: '',
  category: '',
  tags: [],
})
const categoryOptions = ref<{ value: string; label: string }[]>([])
const tagOptions = ref<{ value: string; label: string }[]>([])
const loading = ref(false)

/**
 * 提交表单
 * @param values
 */
const handleSubmit = async (values: any) => {
  loading.value = true
  const res = await uploadPictureByBatch({
    ...formData,
  })
  if (res.data.code === 20000 && res.data.data) {
    message.success(`创建成功，共 ${res.data.data} 条`)
    router.back()
  } else {
    message.error('创建失败，' + res.data.message)
  }
  loading.value = false
}

const getTagCategoryOptions = async () => {
  const res = await getPictureTagAndCategory()
  if (res.data.code === 20000 && res.data.data) {
    categoryOptions.value = (res.data.data.categories ?? []).map((data: string) => {
      return { value: data, label: data }
    })
    tagOptions.value = (res.data.data.tags ?? []).map((data: string) => {
      return { value: data, label: data }
    })
  }
}

onMounted(() => {
  getTagCategoryOptions()
})
</script>

<template>
  <div id="uploadPictureByBatchPage">
    <h2 style="margin-bottom: 16px">批量创建图片</h2>
    <a-form layout="vertical" :model="formData" @finish="handleSubmit">
      <a-form-item label="关键词" name="searchText">
        <a-input v-model:value="formData.searchText" placeholder="请输入关键词" />
      </a-form-item>
      <a-form-item label="抓取数量" name="count">
        <a-input-number
          v-model:value="formData.count"
          placeholder="请输入数量"
          style="min-width: 180px"
          :min="1"
          :max="30"
          allow-clear
        />
      </a-form-item>
      <a-form-item label="名称前缀" name="picName">
        <a-input v-model:value="formData.picName" placeholder="请输入图片名称，会自动补充序号" />
      </a-form-item>
      <!-- 简介 -->
      <a-form-item label="简介" name="introduction">
        <a-textarea
          v-model:value="formData.introduction"
          placeholder="请输入简介"
          :auto-size="{ minRows: 1, maxRows: 5 }"
          allowClear
        />
      </a-form-item>
      <!-- 分类 -->
      <a-form-item label="分类" name="category">
        <a-auto-complete
          v-model:value="formData.category"
          placeholder="请输入分类"
          allowClear
          :options="categoryOptions"
        />
      </a-form-item>
      <!-- 标签 -->
      <a-form-item label="标签" name="tags">
        <a-select
          v-model:value="formData.tags"
          mode="tags"
          placeholder="请输入标签"
          allowClear
          :options="tagOptions"
        />
      </a-form-item>
      <a-form-item>
        <a-button type="primary" html-type="submit" style="width: 100%; margin-bottom: 8px;" :loading="loading">
          执行任务
        </a-button>
        <a-button style="margin-bottom: 12px;width: 100%;" @click="router.back()"> 返回 </a-button>
      </a-form-item>
    </a-form>
  </div>
</template>

<style scoped>
#uploadPictureByBatchPage {
  max-width: 720px;
  margin: 0 auto;
}
</style>
