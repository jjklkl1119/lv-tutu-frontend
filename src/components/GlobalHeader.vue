<template>
  <div>
    <a-modal v-model:open="open" title="个人信息" @ok="handleEdit">
      <a-form>
        <a-form-item label="用户名">
          <a-input v-model:value="userInfo.userName" />
        </a-form-item>
        <a-form-item label="简介">
          <a-textarea v-model:value="userInfo.userProfile" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>

  <div id="globalHeader">
    <a-row :wrap="false">
      <a-col flex="200px">
        <div class="title-bar">
          <router-link to="/">
            <img src="../assets/logo.jpg" alt="logo" class="logo" />
            <span class="title">LV图图</span>
          </router-link>
        </div>
      </a-col>
      <a-col flex="auto">
        <a-menu
          v-model:selectedKeys="current"
          mode="horizontal"
          :items="items"
          @click="doMenuClick"
        />
      </a-col>
      <a-col flex="200px">
        <div class="user-login-status">
          <div v-if="loginUserStore.loginUser.id">
            <a-dropdown>
              <ASpace>
                <a-avatar :src="loginUserStore.loginUser.userAvatar" />
                {{ loginUserStore.loginUser.userName ?? '无名' }}
              </ASpace>
              <template #overlay>
                <a-menu>
                  <a-menu-item @click="doEdit">
                    <EditOutlined />
                    编辑个人信息
                  </a-menu-item>
                  <a-menu-item @click="doLogout">
                    <LogoutOutlined />
                    退出登录
                  </a-menu-item>
                </a-menu>
              </template>
            </a-dropdown>
          </div>
          <div v-else>
            <router-link to="/user/login">
              <a-button type="primary">登录</a-button>
            </router-link>
          </div>
        </div>
      </a-col>
    </a-row>
  </div>
</template>
<script lang="ts" setup>
import { computed, h, ref } from 'vue'
import {
  HomeOutlined,
  LogoutOutlined,
  EditOutlined,
  CloudUploadOutlined,
} from '@ant-design/icons-vue'
import { type MenuProps, message } from 'ant-design-vue'
import router from '@/router'
import { useLoginUserStore } from '@/stores/useLoginUserStore.ts'
import { editUser, userLogout } from '@/api/userController.ts'
const current = ref<string[]>([])
const loginUserStore = useLoginUserStore()
const open = ref<boolean>(false)

const originItems = [
  {
    key: '/',
    icon: () => h(HomeOutlined),
    label: '主页',
    title: '主页',
  },
  {
    key: '/picture/upload',
    icon: () => h(CloudUploadOutlined),
    label: '图片上传',
    title: '图片上传',
  },
  {
    key: '/admin/user/manager',
    label: '用户管理',
    title: '用户管理',
  },
  {
    key: '/admin/picture/manager',
    label: '图片管理',
    title: '图片管理',
  },
  {
    key: '/admin/space/manager',
    label: '空间管理',
    title: '空间管理',
  },
]

const userInfo = ref({
  id: loginUserStore.loginUser.id,
  userName: loginUserStore.loginUser.userName,
  avatar: loginUserStore.loginUser.userAvatar,
  userProfile: loginUserStore.loginUser.userProfile,
})

const filterMenus = (menus = [] as MenuProps['items']) => {
  return menus?.filter((menu) => {
    if (String(menu?.key)?.startsWith('/admin')) {
      const loginUser = loginUserStore.loginUser
      if (!loginUser || loginUser.userRole !== 'admin') {
        return false
      }
    }
    return true
  })
}

const items = computed(() => filterMenus(originItems))

const doMenuClick = ({ key }: { key: string }) => {
  router.push({
    path: key,
  })
}

router.afterEach((to) => {
  current.value = [to.path]
})

// 用户退出登录
const doLogout = async () => {
  const res = await userLogout()
  console.log(res)
  if (res.data.code === 20000) {
    loginUserStore.clearLoginUser()
    message.success('退出登录成功')
    await router.push('/user/login')
  } else {
    message.error('退出登录失败，' + res.data.message)
  }
}

const doEdit = () => {
  userInfo.value = {
    id: loginUserStore.loginUser.id,
    userName: loginUserStore.loginUser.userName,
    avatar: loginUserStore.loginUser.userAvatar,
    userProfile: loginUserStore.loginUser.userProfile,
  }
  open.value = true
}

const handleEdit = async () => {
  const res = await editUser(userInfo.value)
  if (res.data.code === 20000 && res.data.data) {
    await loginUserStore.fetchLoginUser()
    userInfo.value = {
      id: loginUserStore.loginUser.id,
      userName: loginUserStore.loginUser.userName,
      avatar: loginUserStore.loginUser.userAvatar,
      userProfile: loginUserStore.loginUser.userProfile,
    }
  } else {
    message.error('编辑用户信息失败，' + res.data.message)
  }
  open.value = false
}
</script>

<style scoped>
#globalHeader .title-bar {
  display: flex;
  align-items: center;
}
#globalHeader .title-bar .logo {
  height: 50px;
  border-radius: 12px;
  object-fit: cover;
}
#globalHeader .title-bar .title {
  margin-left: 10px;
  font-size: 22px;
  font-weight: 600;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 2px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
}

#globalHeader .user-login-status .ant-space {
  font-size: 16px;
  color: #333;
}

#globalHeader .user-login-status .ant-avatar {
  width: 40px;
  height: 40px;
  margin-right: 8px;
}
</style>
