<script setup lang="ts">
import { useRouter } from 'vue-router'

interface Props {
  dataList?: API.PictureVO[]
  loading?: boolean
}
withDefaults(defineProps<Props>(), {
  dataList: () => [],
  loading: false,
})
// 跳转至图片详情
const router = useRouter()

const doClickPicture = (picture) => {
  router.push({
    path: `/picture/detail/${picture.id}`,
  })
}
</script>

<template>
  <div class="picture-list" id="pictureList">
    <!-- 图片列表 -->
    <a-list
      :grid="{ gutter: 16, xs: 1, sm: 2, md: 3, lg: 4, xl: 5, xxl: 5 }"
      :data-source="dataList"
      :loading="loading"
    >
      <template #renderItem="{ item: picture }">
        <a-list-item style="padding: 0">
          <!-- 单张图片 -->
          <a-card hoverable @click="doClickPicture(picture)">
            <template #cover>
              <img
                style="height: 180px; object-fit: cover"
                :alt="picture.name"
                :src="picture.thumbnailUrl ?? picture.url"
                loading="lazy"
              />
            </template>
            <a-card-meta :title="picture.name">
              <template #description>
                <a-flex>
                  <a-tag color="green">
                    {{ picture.category ?? '默认' }}
                  </a-tag>
                  <a-tag v-for="tag in picture.tags.slice(0, 4)" :key="tag">
                    {{ tag }}
                  </a-tag>
                  <a-tooltip
                    v-if="picture.tags.length > 4"
                    :title="picture.tags.slice(4).join(', ')"
                    autoAdjustOverflow
                  >
                    ...
                  </a-tooltip>
                </a-flex>
              </template>
            </a-card-meta>
          </a-card>
        </a-list-item>
      </template>
    </a-list>
  </div>
</template>

<style>
.ant-tooltip .ant-tooltip-inner {
  background-color: #ffffff !important; /* 白色背景 */
  color: #000000 !important; /* 黑色字体 */
}

.ant-tooltip {
  --antd-arrow-background-color: #ffffff !important; /* 白色箭头 */
}
</style>
