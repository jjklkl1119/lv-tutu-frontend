import { useLoginUserStore } from '@/stores/useLoginUserStore.ts'
import { message } from 'ant-design-vue'
import router from '@/router'
import { useMySpaceStore } from '@/stores/useMySpaceStore.ts'

/**
 * 全局权限校验
 */
router.beforeEach(async (to, from) => {
  const loginUserStore = useLoginUserStore()
  let loginUser = loginUserStore.loginUser
  const mySpaceStore = useMySpaceStore()
  let mySpace = mySpaceStore.mySpace
  // 确保页面刷新，首次加载时，能够等后端返回用户信息后再校验权限
  await loginUserStore.fetchLoginUser()
  loginUser = loginUserStore.loginUser
  if (loginUser.id){
    await mySpaceStore.fetchMySpace()
    mySpace = mySpaceStore.mySpace
  }
  const toUrl = to.fullPath
  // 可以自定义权限校验规则
  if (toUrl.startsWith('/admin')) {
    if (!loginUser || loginUser.userRole !== 'admin') {
      message.error('没有权限')
      return `/user/login?redirect=${to.fullPath}`
    }
  }
  return true
})
