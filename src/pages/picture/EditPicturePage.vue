<script setup lang="ts">
import PictureUpload from '@/components/PictureUpload.vue'
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { editPicture, getPictureTagAndCategory, getPictureVoById } from '@/api/pictureController.ts'

const picture = ref<API.PictureVO>()
const onSuccess = (newPicture: API.PictureVO) => {
  picture.value = newPicture
  pictureForm.name = newPicture.name
}
const pictureForm = reactive<API.PictureEditDTO>({})
const router = useRouter()
const route = useRoute()
const categoryOptions = ref<{ value: string; label: string }[]>([])
const tagOptions = ref<{ value: string; label: string }[]>([])
/**
 * 提交表单
 * @param values
 */
const handleSubmit = async (values: any) => {
  const pictureId = picture?.value?.id
  if (!pictureId) {
    return
  }
  const res = await editPicture({
    id: pictureId,
    ...values,
  })
  if (res.data.code === 20000 && res.data.data) {
    message.success('修改成功')
    router.back()
  } else {
    message.error('修改失败，' + res.data.message)
  }
}

// 获取老数据
const getOldPicture = async () => {
  // 获取数据
  const id = route.query?.id
  if (id) {
    const res = await getPictureVoById({
      id: id,
    })
    if (res.data.code === 20000 && res.data.data) {
      const data = res.data.data
      picture.value = data
      pictureForm.name = data.name
      pictureForm.introduction = data.introduction
      pictureForm.category = data.category
      pictureForm.tags = data.tags
    }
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

onMounted(() => {
  getOldPicture()
  getTagCategoryOptions()
})
</script>

<template>
  <div id="EditPicturePage">
    <div class="header-section">
      <a-button @click="router.back()">返回</a-button>
    </div>
    <div class="main-section">
      <h2>修改图片</h2>
      <PictureUpload :picture="picture" :on-success="onSuccess" />
      <a-form layout="vertical" :model="pictureForm" @finish="handleSubmit">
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
        <a-form-item>
          <a-button type="primary" html-type="submit" style="width: 100%">修改</a-button>
        </a-form-item>
      </a-form>
    </div>
  </div>
</template>

<style scoped>
.main-section {
  max-width: 720px;
  margin: 0 auto;
}

.header-section {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 0 auto 16px auto;
}

</style>
