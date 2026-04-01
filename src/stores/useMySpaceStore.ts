import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getMySpaceVo } from '@/api/spaceController.ts'

export const useMySpaceStore = defineStore(
  'mySpace',
  () => {
    const mySpace = ref<API.SpaceVO>({
      spaceName: '未设置',
    })

    /**
     * 获取当前登录用户的空间信息
     */
    async function fetchMySpace() {
      const res = await getMySpaceVo()
      if (res.data.code === 20000 && res.data.data) {
        mySpace.value = res.data.data
      }
      else if(res.data.code === 40100){
        clearMySpace();
      }
    }

    function setMyspace(newSpaceVO: API.SpaceVO) {
      mySpace.value = newSpaceVO
    }

    function clearMySpace() {
      mySpace.value = {
        spaceName: '未设置',
      }
      localStorage.removeItem('mySpace')
    }

    return { mySpace, setMyspace, fetchMySpace, clearMySpace }
  },
  {
    persist: {
      key: 'mySpace',
      storage: localStorage,
    },
  },
)
