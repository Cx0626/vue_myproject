<template>
  <el-container class="admin-container" style="height: 100vh; overflow: hidden;">
    <!-- 侧边栏（引入独立菜单组件） -->
    <el-aside
        :width="isCollapse ? '64px' : '220px'"
        class="sidebar-container"
        :class="{ 'sidebar-collapsed': isCollapse }"
    >
      <div class="sidebar-header">
        <div class="logo" v-if="!isCollapse">
          <el-icon class="logo-icon">
            <Management/>
          </el-icon>
          <span>后台管理系统</span>
        </div>
        <el-icon class="logo-icon" v-else>
          <Management/>
        </el-icon>

        <el-button
            icon="Expand"
            circle
            size="small"
            class="collapse-btn"
            @click="isCollapse = !isCollapse"
        />
      </div>

      <!-- 引入侧边栏菜单组件 -->
      <SidebarMenu
          :is-collapse="isCollapse"
          :active-menu="activeMenu"
          @menu-select="handleMenuSelect"
          @logout="handleLogout"
      />
    </el-aside>

    <!-- 主内容区 -->
    <el-container class="main-container" style="flex-direction: column;">
      <!-- 头部 -->
      <el-header class="main-header">
        <div class="header-left">
          <el-icon
              class="menu-toggle"
              @click="isCollapse = !isCollapse"
          >
            <Menu/>
          </el-icon>
          <el-breadcrumb separator="/" class="breadcrumb">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item>{{ currentPageName }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>

        <div class="header-right">
          <el-dropdown placement="bottom-end">
            <div class="user-info" @click.stop>
              <el-avatar :size="36" class="user-avatar">
                <img :src="userInfo.picurl" alt="用户头像">
              </el-avatar>
              <span class="username">{{ username }}</span>
              <el-icon class="arrow-down">
                <ArrowDown/>
              </el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item icon="Setting" @click="goToAdminCenter">账号设置</el-dropdown-item>
                <el-dropdown-item icon="Help" @click="showHelp">帮助中心</el-dropdown-item>
                <el-dropdown-item icon="CaretRight" @click="handleLogout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 页面内容 -->
      <el-main class="main-content">
        <router-view/>
      </el-main>

      <!-- 底部 -->
      <el-footer class="main-footer">
        <div class="footer-content">
          <p>© {{$MySystemName}} 后台管理 | 版本 v1.0.0</p>
          <div class="footer-links">
            <a href="#" target="_blank">使用文档</a>
            <a href="#" target="_blank">隐私政策</a>
            <a href="#" target="_blank">联系我们</a>
          </div>
        </div>
      </el-footer>
    </el-container>
  </el-container>
</template>

<script setup>
import {ref, computed, watch} from 'vue'
import {useRouter, useRoute} from 'vue-router'
import {ElMessage, ElNotification} from 'element-plus'
// 导入侧边栏菜单组件
import SidebarMenu from './SidebarMenu.vue'

// 状态管理
const isCollapse = ref(false)
const username = ref(localStorage.getItem('username') || '管理员')
const userInfo = ref(JSON.parse(sessionStorage.getItem("userInfo")));
const router = useRouter()
const route = useRoute()

// 计算当前激活的菜单
const activeMenu = computed(() => {
  const path = route.path
  if (path.includes('/user')) return 'user'
  if (path.includes('/content')) return 'content'
  if (path.includes('/system')) return 'system'
  return path
})

// 计算当前页面名称
const currentPageName = computed(() => {
  return route.meta.title?route.meta.title : "首页02";
})

// 监听路由变化，显示页面切换通知
watch(
    () => route.path,
    (newPath) => {
      //不显示页面切换通知框
     /* ElNotification({
        title: '页面切换',
        message: `已进入 ${currentPageName.value}`,
        duration: 1000,
        position: 'top-right'
      })
      */
    }
)

// 处理菜单选择（接收自子组件）
const handleMenuSelect = (key) => {
  if (key !== 'logout') {
    router.push(key)
  }
}

// 退出登录（接收自子组件）
const handleLogout = () => {
  sessionStorage.removeItem('token')
  sessionStorage.removeItem('loginRole')
  sessionStorage.removeItem('username')
  sessionStorage.removeItem('userInfo')
  ElMessage.success('退出登录成功')
  router.push('/login')
}

// 个人中心跳转
const goToAdminCenter = () => {
  router.push('/admin/AdminCenter')
}

// 设置页面跳转
const goToSettings = () => {
  router.push('/admin/basic-settings')
}

// 显示帮助
const showHelp = () => {
  ElMessage.info('帮助中心开发中...')
}
</script>

<style scoped>
.admin-container {
  background-color: #f1f5f9;
}

/* 侧边栏样式 */
.sidebar-container {
  background-color: #0f172a;
  transition: width 0.3s ease;
  box-shadow: 2px 0 6px rgba(0, 0, 0, 0.1);
  z-index: 10;
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  height: 60px;
  border-bottom: 1px solid #1e293b;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #e2e8f0;
  font-weight: 600;
  font-size: 18px;
}

.logo-icon {
  color: #38bdf8;
  font-size: 22px;
}

.collapse-btn {
  color: #94a3b8;
  background-color: transparent;
  transition: transform 0.3s ease;
}

.collapse-btn:hover {
  color: #e2e8f0;
  transform: rotate(90deg);
}

/* 主内容区样式 */
.main-header {
  background-color: #fff;
  height: 60px !important;
  padding: 0 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 5;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.menu-toggle {
  color: #64748b;
  cursor: pointer;
  font-size: 20px;
  transition: color 0.2s;
}

.menu-toggle:hover {
  color: #334155;
}

.breadcrumb {
  font-size: 14px;
}

.header-right {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 5px 10px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.user-info:hover {
  background-color: #f1f5f9;
}

.user-avatar {
  border: 2px solid #e2e8f0;
}

.username {
  font-size: 14px;
  font-weight: 500;
  color: #334155;
}

.arrow-down {
  color: #94a3b8;
  font-size: 16px;
}

.main-content {
  padding: 20px;
  overflow-y: auto;
  flex: 1;
}

.main-footer {
  height: 50px !important;
  background-color: #fff;
  border-top: 1px solid #e2e8f0;
  padding: 0 20px;
}

.footer-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  font-size: 12px;
  color: #94a3b8;
}

.footer-links {
  display: flex;
  gap: 15px;
}

.footer-links a {
  color: #94a3b8;
  text-decoration: none;
  transition: color 0.2s;
}

.footer-links a:hover {
  color: #38bdf8;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .sidebar-container {
    position: fixed;
    height: 100vh;
    left: -220px;
    transition: left 0.3s ease;
  }

  .sidebar-container.sidebar-collapsed {
    left: 0;
  }

  .main-container {
    width: 100%;
  }
}
</style>