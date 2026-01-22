<template>
  <el-container style="height: 100vh; flex-direction: column;">
    <MyHead></MyHead>
    <router-view/>
    <MyFoot></MyFoot>
  </el-container>
</template>

<script setup>
import {ref, computed} from 'vue'
import {useRouter} from 'vue-router'
import {ElMessage} from 'element-plus'
import {House, User, ArrowLeft} from '@element-plus/icons-vue'
import MyHead from "./MyHead.vue";
import MyFoot from "./MyFoot.vue";


const router = useRouter()
const username = ref(localStorage.getItem('username') || '')

const activeMenu = computed(() => router.currentRoute.value.path)

const handleSelect = (key) => {
  if (key !== '/logout') router.push(key)
}

const handleLogout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('loginRole')
  localStorage.removeItem('username')
  sessionStorage.removeItem('userInfo')
  ElMessage.success('退出登录成功')
  router.push('/login')
}
</script>

<style scoped>
.el-main {
  padding: 20px;
  background-color: #f5f7fa;
  flex: 1;
  overflow: auto;
}

.el-header {
  height: 60px !important;
  padding: 0;
}
</style>