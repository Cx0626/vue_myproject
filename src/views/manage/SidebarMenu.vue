<!-- src/components/SidebarMenu.vue -->
<template>
  <el-scrollbar class="sidebar-scrollbar">
    <el-menu
        :default-active="activeMenu"
        class="el-menu-vertical-demo"
        @select="handleMenuSelect"
        background-color="#0f172a"
        text-color="#94a3b8"
        active-text-color="#38bdf8"
        unique-opened
        :collapse="isCollapse"
        :collapse-transition="false"
    >
      <!-- 仪表盘 -->
      <el-menu-item index="/admin/dashboard">
        <el-icon>
          <HomeFilled/>
        </el-icon>
        <span>仪表盘</span>
      </el-menu-item>

      <!-- 用户管理 -->
      <el-sub-menu index="user">
        <template #title>
          <el-icon>
            <UserFilled/>
          </el-icon>
          <span>系统管理</span>
        </template>
        <el-menu-item index="/admin/userinfoList">用户管理</el-menu-item>
        <el-menu-item index="/admin/NoticeinfoList">通知管理</el-menu-item>
        <el-menu-item index="/admin/CarouselList">轮播图管理</el-menu-item>
      </el-sub-menu>

      <!-- 内容管理  index="xxxx"  index中的值不能重复，否则会导致菜单错误  -->
      <el-sub-menu index="content">
        <template #title>
          <el-icon>
            <Document/>
          </el-icon>
          <span>内容管理</span>
        </template>
        <el-menu-item index='PaymentList'>缴费信息管理</el-menu-item>
        <el-menu-item index='RepairList'>报修信息管理</el-menu-item>
        <el-menu-item index='RoomList'>房间管理</el-menu-item>
        <el-menu-item index='CommunityList'>社区信息管理</el-menu-item>
        <el-menu-item index='BuildingList'>楼栋信息管理</el-menu-item>
      </el-sub-menu>


      <!-- 系统设置 -->
      <el-sub-menu index="charts">
        <template #title>
          <el-icon>
            <Setting/>
          </el-icon>
          <span>统计图管理</span>
        </template>
        <el-menu-item index="/admin/Echarts01">用户信息统计</el-menu-item>
        <el-menu-item index="/admin/Echarts02">公告信息统计</el-menu-item>
      </el-sub-menu>

      <!-- 退出登录 -->
      <el-menu-item index="logout" @click="handleLogout">
        <el-icon>
          <ArrowRight/>
        </el-icon>
        <span>退出登录</span>
      </el-menu-item>
    </el-menu>
  </el-scrollbar>
</template>

<script setup>


// 接收父组件传入的参数
const props = defineProps({
  isCollapse: {
    type: Boolean,
    default: false
  },
  activeMenu: {
    type: String,
    default: ''
  }
})

// 定义向父组件传递的事件
const emit = defineEmits(['menuSelect', 'logout'])

// 菜单选择事件（传递给父组件处理）
const handleMenuSelect = (key) => {
  emit('menuSelect', key)
}


// 退出登录事件（传递给父组件处理）
const handleLogout = () => {
  emit('logout')
}
</script>

<style scoped>
.sidebar-scrollbar {
  height: calc(100vh - 62px);
}

.el-menu-vertical-demo {
  border-right: none;
}

.el-menu-item, .el-sub-menu__title {
  height: 50px;
  line-height: 50px;
  padding: 0 16px;
  transition: all 0.2s ease;
}

.el-menu-item:hover, .el-sub-menu__title:hover {
  background-color: #1e293b !important;
}

.el-menu-item.is-active {
  background-color: #1e40af !important;
}
</style>