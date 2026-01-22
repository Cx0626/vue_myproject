<template>
  <div class="my-page-container">
    <div style="height: 100px;"></div>
    <div class="login-container fade-in">
      <h2 class="form-title">系统账号登录</h2>

      <!-- 角色选择（还原原样式） -->
      <div class="role-selector">
        <div class="role-title">选择登录角色</div>
        <el-radio-group v-model="currentRole" size="large" class="role-buttons">
          <el-radio-button value="用户">普通用户</el-radio-button>
          <el-radio-button value="管理员">管理员</el-radio-button>
        </el-radio-group>
      </div>

      <!-- 登录表单（还原原输入框和按钮样式） -->
      <el-form ref="loginFormRef" :model="loginForm" :rules="rules" label-width="0px">
        <div class="form-item">
          <el-input
              v-model="loginForm.username"
              placeholder="请输入账号"
              prefix-icon="User"
              clearable
              class="custom-input"
          />
        </div>

        <div class="form-item">
          <el-input
              v-model="loginForm.password"
              placeholder="请输入密码"
              prefix-icon="Lock"
              type="password"
              clearable
              class="custom-input"
          />
        </div>

        <div class="form-item">
          <el-button
              type="primary"
              class="login-btn"
              :loading="loading"
              @click.prevent="handleLogin"
              style="width: 100%"
          >
            登录
          </el-button>
        </div>
      </el-form>

      <!-- 底部链接（还原原样式） -->
      <div class="form-footer">
        <span>还没有账号？</span>
        <el-button link @click="toRegister" class="link-btn">立即注册</el-button>
        <el-button link @click="toIndex" class="link-btn">系统首页</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'
import {useRouter} from 'vue-router'
import {ElMessage} from 'element-plus'
import axios from 'axios'

const router = useRouter()
const loginFormRef = ref(null)
const loading = ref(false)

const loginForm = ref({
  username: 'test',
  password: '123456'
})

const currentRole = ref('用户')

const rules = ref({
  username: [{required: true, message: '请输入用户名', trigger: 'blur'}],
  password: [{required: true, message: '请输入密码', trigger: 'blur'}]
})

// 处理登录逻辑（适配新接口）
const handleLogin = async () => {
  // 表单校验
  loginFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        loading.value = true

        // 1. 调用接口获取所有用户列表（实际项目中建议后端提供专门的登录接口，此处适配现有接口）
        const response = await axios.get('/userinfo/list', {
          timeout: 5000
        })

        // 2. 解析接口响应（符合 UserinfoResult 格式）
        const res = response.data
        if (res.code !== 200) {
          ElMessage.error('登录失败：' + (res.msg || '获取用户信息异常'))
          return
        }

        // 3. 前端过滤匹配：账号、密码、角色一致
        const userList = res.data || []
        const matchedUser = userList.find(user =>
            user.name === loginForm.value.username &&
            user.password === loginForm.value.password &&
            user.role === currentRole.value
        )

        // 4. 登录结果处理
        if (matchedUser) {
          matchedUser.password = ""; // 密码设置为空
          ElMessage.success(`${matchedUser.name}登录成功`)
          // 存储用户信息到会话存储
          sessionStorage.setItem('token', 'token_' + Date.now())
          sessionStorage.setItem('username', matchedUser.name)
          sessionStorage.setItem('loginRole', matchedUser.role)
          sessionStorage.setItem('userInfo', JSON.stringify(matchedUser))
          // 根据角色跳转对应页面
          if (matchedUser.role === '管理员') {
            router.push('/admin/dashboard')
          } else {
            router.push('/user/dashboard')
          }
        } else {
          ElMessage.error('用户名、密码或角色不匹配')
        }
      } catch (error) {
        console.error('登录请求失败:', error)
        if (error.response) {
          // 接口返回错误（如 500）
          ElMessage.error(`登录失败：${error.response.data.msg || '服务器错误'}`)
        } else if (error.request) {
          // 无响应（如网络问题）
          ElMessage.error('登录失败：无法连接到服务器')
        } else {
          // 请求配置错误
          ElMessage.error('登录失败：请求配置错误')
        }
      } finally {
        loading.value = false
      }
    }
  })
}

// 跳转到注册页
const toRegister = () => {
  router.push('/register')
}
// 跳转到首页
const toIndex = () => {
  router.push('/index')
}
</script>

<style scoped>
/* 关键样式：只作用于当前组件，不影响其他页面 */
.my-page-container {
  /* 让容器占满整个视口，模拟 body 的全屏效果 */
  position: fixed; /* 固定定位，脱离文档流，不影响其他页面布局 */
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0; /* 放在最底层，不遮挡表单内容 */
  /* 背景图配置（图片放在 public 文件夹下，路径用 / 开头） */
  background: url('/bg-2.jpg') no-repeat center center;
  background-size: cover;
}

/* 登录容器样式 */
.login-container {
  width: 400px;
  max-width: 80%;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
  padding: 40px;
  box-sizing: border-box;
  margin: 0px auto;
}

/* 标题样式 */
.form-title {
  color: #303133;
  margin-bottom: 30px;
  text-align: center;
  font-weight: 600;
  margin-top: 0;
}

.small-title {
  font-size: 18px;
  margin-bottom: 10px;
}

/* 角色选择样式 */
.role-selector {
  margin-bottom: 30px;
}

.role-title {
  font-size: 16px;
  color: #606266;
  margin-bottom: 15px;
}

.role-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
}

.el-radio-button__inner {
  padding: 8px 16px;
  font-size: 14px;
  border-radius: 4px !important;
}

/* 表单项目样式 */
.form-item {
  margin-bottom: 20px;
}

.custom-input .el-input__inner {
  height: 40px;
  font-size: 14px;
  border-radius: 4px;
}

.custom-input .el-input__prefix {
  line-height: 40px;
}

/* 登录按钮样式 */
.login-btn {
  height: 40px;
  font-size: 16px;
  background-color: #409eff;
  border-color: #409eff;
  transition: all 0.3s ease;
  border-radius: 4px;
}

.login-btn:hover {
  background-color: #66b1ff;
  border-color: #66b1ff;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(64, 158, 255, 0.3);
}

.login-btn:active {
  transform: translateY(0);
  box-shadow: none;
}

/* 底部链接样式 */
.form-footer {
  margin-top: 30px;
  text-align: center;
  font-size: 14px;
  color: #909399;
}

.form-footer a {
  color: #409eff;
  text-decoration: none;
  margin-left: 4px;
}

.form-footer a:hover {
  text-decoration: underline;
}

/* 动画效果 */
.fade-in {
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 响应式调整 */
@media (max-width: 768px) {
  .login-container {
    padding: 30px 20px;
  }
}

.link-btn {
  color: #409eff;
  padding: 0;
  margin-left: 6px;
}
</style>