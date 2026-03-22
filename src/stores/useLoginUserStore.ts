import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getLoginUser } from '@/api/userController.ts'
import { message } from 'ant-design-vue'

export const useLoginUserStore = defineStore(
  'loginUser',
  () => {
    const loginUser = ref<API.LoginUserVO>({
      userName: '未登录',
    })

    /**
     * 获取登录用户信息
     */
    async function fetchLoginUser() {
      const res = await getLoginUser()
      if (res.data.code === 20000 && res.data.data) {
        loginUser.value = res.data.data
      }
      else if(res.data.code === 40100){
        clearLoginUser();
      }
    }

    function setLoginUser(newLoginUser: API.LoginUserVO) {
      loginUser.value = newLoginUser
    }

    function clearLoginUser() {
      loginUser.value = {
        userName: '未登录',
      }
      localStorage.removeItem('loginUser')
    }

    return { loginUser, setLoginUser, fetchLoginUser, clearLoginUser }
  },
  {
    persist: {
      key: 'loginUser',
      storage: localStorage,
    },
  },
)
