import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/pages/HomePage.vue'),
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('@/views/AboutView.vue'),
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
      name: '管理图片',
      component: () => import('@/pages/admin/ManagerPicturePage.vue'),
    },
    {
      path: '/picture/detail/:id',
      name: '图片详情',
      component: () => import('@/pages/picture/PictureDetailPage.vue'),
      props: true,
    },
  ],
})

export default router
