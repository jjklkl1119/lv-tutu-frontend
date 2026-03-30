<template>
  <div class="picture-upload">
    <a-upload
      list-type="picture-card"
      :show-upload-list="false"
      :before-upload="beforeUpload"
      :custom-request="handleUpload"
    >
      <img v-if="picture?.url" :src="picture?.url" alt="avatar" />
      <div v-else>
        <loading-outlined v-if="loading"></loading-outlined>
        <plus-outlined v-else></plus-outlined>
        <div class="ant-upload-text">点击上传图片</div>
      </div>
    </a-upload>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { PlusOutlined, LoadingOutlined } from '@ant-design/icons-vue'
import { message } from 'ant-design-vue'
import type { UploadProps } from 'ant-design-vue'
import { uploadPicture } from '@/api/pictureController.ts'

interface Props {
  picture?: API.PictureVO
  onSuccess?: (newPicture: API.PictureVO) => void
  spaceId?: string | number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  uploadSuccess: [picture: API.PictureVO]
}>()

const loading = ref<boolean>(false)

const beforeUpload = (file: UploadProps['fileList'][number]) => {
  const isJpgOrPng =
    file.type === 'image/jpeg' ||
    file.type === 'image/png' ||
    file.type === 'image/webp' ||
    file.type === 'image/jpg' ||
    file.type === 'image/gif'
  if (!isJpgOrPng) {
    message.error('不支持上传该文件格式')
  }
  const isLt2M = file.size / 1024 / 1024 < 5
  if (!isLt2M) {
    message.error('图片最大不能超过5MB!')
  }
  return isJpgOrPng && isLt2M
}

/**
 * 上传图片操作
 */
const handleUpload = async ({ file }: any) => {
  loading.value = true
  try {
    const params = {
      ...(props.picture?.id ? { id: props.picture.id } : {}),
      ...(props.spaceId ? { spaceId: props.spaceId } : {}),
    }
    const res = await uploadPicture(params, {}, file)
    if (res.data.code == 20000 && res.data.data) {
      message.success('上传成功')
      props.onSuccess?.(res.data.data)
      emit('uploadSuccess', res.data.data)
    } else if (res.data.code != 20000 && res.data.code != 40100) {
      message.error('图片上传失败:' + res.data.message)
    }
  } catch (error) {
    message.error('图片上传失败:' + error)
  } finally {
    loading.value = false
  }
}
</script>
<style scoped>
.picture-upload :deep(.ant-upload) {
  width: 100% !important;
  height: 100% !important;
  min-height: 152px;
  min-width: 152px;
}

.picture-upload img {
  max-width: 100%;
  max-height: 480px;
  border-radius: 20px;
}

.ant-upload-select-picture-card i {
  font-size: 32px;
  color: #999;
}
</style>
