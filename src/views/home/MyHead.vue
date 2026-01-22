<template>
  <header class="header-container">
    <div class="header-content">
      <!-- 左侧Logo -->
      <div class="logo" @click="$router.push('/')">
        <el-icon class="logo-icon">
          <House/>
        </el-icon>
        <span class="logo-text">{{ $MySystemName }}</span>
      </div>

      <!-- 中间导航（根据登录状态显示不同菜单） -->
      <nav class="main-nav">
        <el-menu
            mode="horizontal"
            :default-active="activeNav"
            @select="handleNavSelect"
            background-color="transparent"
            text-color="#333"
            active-text-color="#409eff"
        >
          <el-menu-item index="/index">首页</el-menu-item>
          <el-menu-item index="/indexNotice">通知公告</el-menu-item>
          <!-- 未登录状态显示 -->
          <template v-if="!isLogin">
            <el-menu-item index="/login">登录</el-menu-item>
            <el-menu-item index="/register">注册</el-menu-item>
          </template>

          <!-- 已登录状态显示 -->
          <template v-if="isLogin">
            <el-menu-item index="/user/UserBuilding">楼栋信息</el-menu-item>
            <el-menu-item index="/user/UserPayment">缴费信息</el-menu-item>
            <el-menu-item index="/user/UserRepair">报修</el-menu-item>
          </template>
        </el-menu>
      </nav>

      <!-- 右侧操作区（根据登录状态显示不同内容） -->
      <div class="header-actions">

        <!-- 已登录显示用户信息 -->
        <el-dropdown v-if="isLogin" placement="bottom-end" trigger="click">
          <div class="user-info" style="cursor: pointer; display: flex; align-items: center; gap: 8px;">
            <el-avatar :src="userInfo.picurl" class="user-avatar"/>
            <div style="display: flex; align-items: center; gap: 4px;">
              <span class="user-name">{{ userInfo.name }} {{ userInfo.role }}</span>
              <el-icon size="14" style="transition: transform 0.2s;">
                <ArrowDown/>
              </el-icon>
            </div>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="toUserCenter" class="dropdown-item-hover">
                <User style="margin-right: 8px;"/>
                个人中心
              </el-dropdown-item>
              <el-dropdown-item @click="toPageJump('/user/MyFavorite')" class="dropdown-item-hover">
                <StarFilled style="margin-right: 8px;"/>
                我的收藏
              </el-dropdown-item>
              <el-dropdown-item @click="toPageJump('/user/MyOrdersList')" class="dropdown-item-hover">
                <ShoppingCartFull style="margin-right: 8px;"/>
                我的订单
              </el-dropdown-item>
              <el-dropdown-item @click="toPageJump('/user/IndexAddress')" class="dropdown-item-hover">
                <UserFilled style="margin-right: 8px;"/>
                我的地址
              </el-dropdown-item>
              <el-dropdown-item divided @click="handleLogout" class="dropdown-item-hover">
                <el-icon style="margin-right: 8px;">
                  <CaretRight/>
                </el-icon>
                退出登录
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  </header>
</template>

<script setup>
import {ref, watch, onMounted} from 'vue'
import {Film, Search, User, Setting, House, StarFilled, ShoppingCartFull, UserFilled} from '@element-plus/icons-vue'
import {useRoute, useRouter} from 'vue-router'
import {ElMessage} from 'element-plus'

const route = useRoute()
const router = useRouter()
const activeNav = ref(route.path)
const isLogin = ref(false)
const userInfo = ref(null)

// 初始化登录状态
const initLoginStatus = () => {
  const storedUser = sessionStorage.getItem('userInfo')
  if (storedUser) {
    userInfo.value = JSON.parse(storedUser)
    isLogin.value = userInfo.value ? true : false;
  } else {
    isLogin.value = false
    userInfo.value = null
  }
}

// 页面加载时初始化
onMounted(() => {
  initLoginStatus()

})

// 关键：监听路由变化时，重新检查登录状态
watch(
    () => route.path, // 监听路由路径变化
    () => {
      initLoginStatus() // 路由变化后重新读取sessionStorage
      activeNav.value = route.path
    },
    {immediate: true} // 初始加载时立即执行
)

// 导航切换
const handleNavSelect = (path) => {
  router.push(path)
}

// 退出登录
const toUserCenter = () => {
  router.push('/user/UserCenter')
}
const toPageJump = (url) => {
  router.push(url)
}

// 退出登录
const handleLogout = () => {
  sessionStorage.removeItem('token')
  sessionStorage.removeItem('loginRole')
  sessionStorage.removeItem('username')
  sessionStorage.removeItem('userInfo')
  ElMessage.success('退出登录成功')
  router.push('/login')
}
</script>

<style scoped>
/* 样式保持不变 */
.header-container {
  background-color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  height: 64px;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.logo-icon {
  font-size: 24px;
  color: #409eff;
}

.logo-text {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.main-nav {
  flex: 1;
  margin: 0 40px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.search-input {
  width: 200px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.user-avatar {
  width: 36px;
  height: 36px;
}

.user-name {
  font-size: 14px;
  color: #666;
}
</style>