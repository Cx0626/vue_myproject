<template>
  <!-- 模板部分保持不变 -->
  <div class="page-container">
    <!-- 主内容区（居中布局） -->
    <div class="profile-container">
      <!-- 个人资料卡片 -->
      <div class="profile-card">
        <!-- 左侧：个人资料概览 -->
        <div class="profile-sidebar">
          <!-- 头像区域 -->
          <div class="avatar-container">
            <el-upload
                class="avatar-upload"
                action="#"
                :show-file-list="false"
                :http-request="handleAvatarUpload"
                :before-upload="beforeAvatarUpload"
            >
              <div class="avatar-wrapper">
                <img v-if="userInfo.picurl" :src="userInfo.picurl" class="avatar"/>
                <div v-else class="default-avatar">
                  <UserFilled class="avatar-icon"/>
                </div>
                <div class="avatar-overlay">
                  <Camera class="overlay-icon"/>
                  <span class="overlay-text">更换头像</span>
                </div>
              </div>
            </el-upload>
          </div>

          <!-- 基本信息 -->
          <div class="profile-info">
            <h3 class="fullname">{{ userInfo.name }}</h3>
            <p class="user-role">{{ userInfo.role }}</p>

            <div class="info-divider"></div>

            <div class="info-group">
              <div class="info-item">
                <Phone class="info-icon"/>
                <span class="info-label">电话</span>
                <span class="info-value">{{ userInfo.phone || '未设置' }}</span>
              </div>

              <div class="info-item">
                <el-icon class="info-icon">
                  <Message/>
                </el-icon>
                <span class="info-label">邮箱</span>
                <span class="info-value">{{ userInfo.email || '未设置' }}</span>
              </div>

              <div class="info-item">
                <el-icon class="info-icon">
                  <Avatar/>
                </el-icon>
                <span class="info-label">年龄</span>
                <span class="info-value">{{ userInfo.age || '未设置' }}</span>
              </div>

              <div class="info-item">
                <User class="info-icon"/>
                <span class="info-label">性别</span>
                <span class="info-value">{{ userInfo.sex || '未设置' }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧：详细信息编辑 -->
        <div class="profile-content">
          <el-card class="edit-card">
            <el-form
                ref="userFormRef"
                :model="userInfo"
                label-width="100px"
                class="info-form"
                :rules="rules"
            >
              <!-- 基本信息组 -->
              <div class="form-section">
                <h3 class="section-title">基本信息</h3>

                <el-form-item label="姓名" prop="name">
                  <el-input v-model="userInfo.name" placeholder="请输入姓名" disabled></el-input>
                </el-form-item>

                <el-row :gutter="20">
                  <el-col :span="12">
                    <el-form-item label="年龄" prop="age">
                      <el-input v-model.number="userInfo.age" type="number" placeholder="请输入年龄"></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="性别" prop="sex">
                      <el-select v-model="userInfo.sex" placeholder="请选择性别">
                        <el-option label="男" value="男"></el-option>
                        <el-option label="女" value="女"></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>

                <el-form-item label="电话" prop="phone">
                  <el-input v-model="userInfo.phone" placeholder="请输入电话号码"></el-input>
                </el-form-item>

                <el-form-item label="邮箱" prop="email">
                  <el-input v-model="userInfo.email" placeholder="请输入邮箱"></el-input>
                </el-form-item>

                <el-form-item label="备注" prop="intro">
                  <el-input v-model="userInfo.intro" type="textarea" :rows="3" placeholder="请输入备注信息"></el-input>
                </el-form-item>
              </div>

              <!-- 密码修改组 -->
              <div class="form-section password-section">
                <h3 class="section-title">密码修改</h3>

                <el-form-item label="当前密码" prop="currentPwd" v-if="newPwd">
                  <el-input v-model="currentPwd" type="password" placeholder="请输入当前密码"></el-input>
                </el-form-item>

                <el-form-item label="新密码" prop="newPwd">
                  <el-input v-model="newPwd" type="password" placeholder="不修改请留空"></el-input>
                </el-form-item>

                <el-form-item label="确认新密码" prop="confirmPwd" v-if="newPwd">
                  <el-input v-model="confirmPwd" type="password" placeholder="请确认新密码"></el-input>
                </el-form-item>
              </div>

              <!-- 操作按钮 -->
              <div class="form-actions">
                <el-button type="primary" @click="handleSave" :loading="loading">保存修改</el-button>
                <el-button @click="handleReset">重置</el-button>
              </div>
            </el-form>
          </el-card>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref, reactive, onMounted, toRefs, watch} from 'vue'
import {useRouter} from 'vue-router'
import axios from 'axios'
import {ElMessage, ElIcon} from 'element-plus'
import {UserFilled, Camera, Phone, Message, User, Avatar} from '@element-plus/icons-vue'

// 接口路径常量
const ctx = import.meta.env.VITE_API_BASE_URL;

// 状态管理
const state = reactive({
  userInfo: {
    id: '',
    name: '',
    phone: '',
    picurl: '',
    email: '',
    role: '',
    age: null,
    sex: '',
    password: '',
    intro: ''
  },
  currentPwd: '', // 当前密码（用于验证）
  newPwd: '',     // 新密码
  confirmPwd: '', // 确认新密码
  loading: false,
  originalInfo: {} // 原始数据备份（用于重置）
})

const {userInfo, currentPwd, newPwd, confirmPwd, loading, originalInfo} = toRefs(state)
const router = useRouter()
const userFormRef = ref(null)

// 表单验证规则
const rules = ref({
  name: [
    {required: true, message: '请输入姓名', trigger: 'blur'}
  ],
  phone: [
    {required: true, message: '请输入电话号码', trigger: 'blur'},
    {pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号格式', trigger: 'blur'}
  ],
  email: [
    {required: true, message: '请输入邮箱', trigger: 'blur'},
    {type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur'}
  ],
  age: [
    {
      type: 'number',
      min: 0,
      max: 150,
      message: '请输入0-150之间的年龄',
      trigger: 'blur',
      required: false
    },
    {
      validator: (rule, value, callback) => {
        if (value === null || value === '') {
          callback()
        } else if (!Number.isInteger(value)) {
          callback(new Error('年龄必须是整数'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  currentPwd: [
    {required: true, message: '请输入当前密码', trigger: 'blur'}
  ],
  newPwd: [
    {
      min: 6,
      message: '密码长度不能少于6位',
      trigger: 'blur'
    }
  ],
  confirmPwd: [
    {
      required: true,
      message: '请确认新密码',
      trigger: 'blur'
    },
    {
      validator: (rule, value, callback) => {
        if (value !== newPwd.value) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
})

// 监听新密码变化
watch(newPwd, (newVal) => {
  if (!newVal) {
    currentPwd.value = ''
    confirmPwd.value = ''
  }
})

// 页面加载时获取用户信息
onMounted(() => {
  const userInfoStr = sessionStorage.getItem('userInfo')
  if (userInfoStr) {
    const userData = JSON.parse(userInfoStr)
    if (userData.id) {
      fetchUserInfo(userData.id)
    } else {
      ElMessage.error('未获取到用户ID')
      router.push('/login')
    }
  } else {
    ElMessage.error('未获取到用户信息')
    router.push('/login')
  }
})

// 从数据库获取用户信息
const fetchUserInfo = async (userId) => {
  try {
    loading.value = true;
    // 调用新接口获取用户信息
    const response = await axios.get(`${ctx}/userinfo/get/${userId}`)

    if (response.data.code === 200 && response.data.data) {
      userInfo.value = {...response.data.data}
      originalInfo.value = {...userInfo.value} // 备份原始数据
    } else {
      ElMessage.error(response.data.msg || '未查询到用户信息')
      router.push('/login')
    }
  } catch (error) {
    console.error('获取用户信息失败:', error)
    ElMessage.error('获取用户信息失败')
  } finally {
    loading.value = false
  }
}

// 头像上传前校验
const beforeAvatarUpload = (file) => {
  const isJPG = file.type === 'image/jpeg' || file.type === 'image/png'
  const isLt2M = file.size / 1024 / 1024 < 2

  if (!isJPG) {
    ElMessage.error('上传头像图片只能是 JPG/PNG 格式!')
  }
  if (!isLt2M) {
    ElMessage.error('上传头像图片大小不能超过 2MB!')
  }
  return isJPG && isLt2M
}

// 处理头像上传
const handleAvatarUpload = async (params) => {
  try {
    const formData = new FormData()
    formData.append('file', params.file)

    const response = await axios.post(`${ctx}/uploadFile`, formData, {
      headers: {'Content-Type': 'multipart/form-data'}
    })

    if (response.data.code==200) {
      userInfo.value.picurl = response.data.data
      ElMessage.success('头像上传成功')
    } else {
      ElMessage.error('头像上传失败')
    }
  } catch (error) {
    console.error('头像上传失败:', error)
    ElMessage.error('头像上传失败')
  }
}

// 保存修改
const handleSave = async () => {
  userFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        loading.value = true
        // 复制用户信息对象，避免修改原对象
        const updateData = {...userInfo.value}

        // 如果修改密码，需要验证当前密码
        if (newPwd.value) {
          // 先查询当前用户信息验证密码
          const checkResponse = await axios.get(`${ctx}/userinfo/get/${updateData.id}`)

          if (checkResponse.data.code !== 200 || !checkResponse.data.data) {
            ElMessage.error('验证失败，无法获取用户信息')
            loading.value = false
            return
          }

          const currentUser = checkResponse.data.data
          if (currentUser.password !== currentPwd.value) {
            ElMessage.error('当前密码不正确')
            loading.value = false
            return
          }

          // 设置新密码
          updateData.password = newPwd.value
        }

        // 调用更新接口
        const response = await axios.post(`${ctx}/userinfo/update`, updateData)

        if (response.data.code === 200) {
          ElMessage.success('信息修改成功')
          // 更新本地存储的用户信息
          if (updateData.name) {
            sessionStorage.setItem('username', updateData.name);
            sessionStorage.setItem('userInfo', JSON.stringify(updateData));
          }
          // 重置密码相关字段
          currentPwd.value = ''
          newPwd.value = ''
          confirmPwd.value = ''
          // 重新获取最新信息
          fetchUserInfo(updateData.id)
        } else {
          ElMessage.error(response.data.msg || '信息修改失败')
        }
      } catch (error) {
        console.error('保存修改失败:', error)
        ElMessage.error('保存修改失败')
      } finally {
        loading.value = false
      }
    }
  })
}

// 重置表单
const handleReset = () => {
  userInfo.value = {...originalInfo.value}
  currentPwd.value = ''
  newPwd.value = ''
  confirmPwd.value = ''
  userFormRef.value.clearValidate()
}
</script>

<style scoped>
/* 样式部分保持不变 */
.page-container {
  padding: 40px 20px;
  background-color: #f5f7fa;
  min-height: 100vh;
}

.profile-container {
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.profile-card {
  display: flex;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.profile-sidebar {
  width: 320px;
  background: linear-gradient(135deg, #f0f7ff 0%, #e6f0ff 100%);
  padding: 30px 20px;
  box-sizing: border-box;
}

.avatar-container {
  text-align: center;
  margin-bottom: 30px;
}

.avatar-wrapper {
  position: relative;
  width: 160px;
  height: 160px;
  margin: 0 auto;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(64, 158, 255, 0.2);
  transition: transform 0.3s ease;
}

.avatar-wrapper:hover {
  transform: scale(1.03);
}

.avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.default-avatar {
  width: 100%;
  height: 100%;
  background-color: #409eff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-icon {
  font-size: 60px;
  color: #fff;
}

.avatar-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  top: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  opacity: 0;
  transition: opacity 0.3s ease;
  cursor: pointer;
}

.avatar-wrapper:hover .avatar-overlay {
  opacity: 1;
}

.overlay-icon {
  font-size: 24px;
  margin-bottom: 8px;
}

.overlay-text {
  font-size: 14px;
  font-weight: 500;
}

.profile-info {
  text-align: center;
}

.fullname {
  font-size: 22px;
  color: #303133;
  margin-bottom: 5px;
  font-weight: 600;
}

.user-role {
  color: #606266;
  font-size: 14px;
  margin-bottom: 20px;
  padding-bottom: 15px;
  position: relative;
}

.user-role:after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 2px;
  background-color: #409eff;
  opacity: 0.5;
}

.info-divider {
  height: 1px;
  background-color: #e5e6eb;
  margin: 15px 0;
  opacity: 0.6;
}

.info-group {
  text-align: left;
  padding: 10px 20px;
}

.info-item {
  display: flex;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px dashed #e5e6eb;
}

.info-item:last-child {
  border-bottom: none;
}

.info-icon {
  width: 20px;
  height: 20px;
  color: #409eff;
  margin-right: 12px;
  flex-shrink: 0;
}

.info-label {
  color: #606266;
  width: 60px;
  flex-shrink: 0;
  font-size: 14px;
}

.info-value {
  color: #303133;
  flex: 1;
  font-size: 14px;
  word-break: break-all;
}

.profile-content {
  flex: 1;
  padding: 30px;
  box-sizing: border-box;
}

.edit-card {
  border: none;
  box-shadow: none;
}

.form-section {
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f2f3f5;
}

.form-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.section-title {
  font-size: 18px;
  color: #303133;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  font-weight: 500;
}

.section-title:before {
  content: '';
  display: inline-block;
  width: 4px;
  height: 18px;
  background-color: #409eff;
  margin-right: 8px;
  border-radius: 2px;
}

.password-section .section-title:before {
  background-color: #f56c6c;
}

.info-form .el-form-item {
  margin-bottom: 20px;
}

.info-form .el-input__wrapper {
  border-radius: 6px;
  transition: all 0.3s ease;
}

.info-form .el-input__wrapper:focus-within {
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

.form-actions {
  margin-top: 20px;
  display: flex;
  gap: 15px;
}

.form-actions .el-button {
  padding: 8px 24px;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.form-actions .el-button--primary {
  background-color: #409eff;
  border-color: #409eff;
}

.form-actions .el-button--primary:hover {
  background-color: #66b1ff;
  border-color: #66b1ff;
}

@media (max-width: 992px) {
  .profile-card {
    flex-direction: column;
  }

  .profile-sidebar {
    width: 100%;
    padding: 30px;
  }

  .info-group {
    max-width: 500px;
    margin: 0 auto;
  }
}

@media (max-width: 576px) {
  .page-container {
    padding: 20px 10px;
  }

  .profile-content {
    padding: 20px 15px;
  }

  .section-title {
    font-size: 16px;
  }

  .el-row {
    flex-direction: column;
  }

  .el-col {
    width: 100% !important;
  }
}
</style>