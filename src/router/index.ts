import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/pages/HomePage.vue'),
    },
    {
      path: '/user/login',
      name: '用户登录',
      component: () => import('@/pages/user/UserLoginPage.vue'),
    },
    {
      path: '/user/register',
      name: '用户注册',
      component: () => import('@/pages/user/UserRegisterPage.vue'),
    },
    {
      path: '/admin/user/manager',
      name: '用户管理',
      component: () => import('@/pages/admin/ManagerUserPage.vue'),
    },
    {
      path: '/picture/upload',
      name: '上传图片',
      component: () => import('@/pages/picture/UploadPicturePage.vue'),
    },
    {
      path: '/picture/upload/batch',
      name: '批量创建图片',
      component: () => import('@/pages/picture/UploadPictureByBatchPage.vue'),
    },
    {
      path: '/picture/edit',
      name: '修改图片',
      component: () => import('@/pages/picture/EditPicturePage.vue'),
    },
    {
      path: '/admin/picture/manager',
      name: '图片管理',
      component: () => import('@/pages/admin/ManagerPicturePage.vue'),
    },
    {
      path: '/picture/detail/:id',
      name: '图片详情',
      component: () => import('@/pages/picture/PictureDetailPage.vue'),
      props: true,
    },
    {
      path: '/admin/space/manager',
      name: '空间管理',
      component: () => import('@/pages/admin/ManagerSpacePage.vue'),
    },
    {
      path: '/my',
      name: '我的空间',
      component: () => import('@/pages/MySpacePage.vue'),
    },
    {
      path: '/space/analyze',
      name: '空间分析',
      component: () => import('@/pages/analyze/SpaceAnalyzePage.vue'),
    },
  ],
})

export default router
