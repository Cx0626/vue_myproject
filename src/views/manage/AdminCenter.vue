<template>
  <el-card>
    <div slot="header">
      <h2>管理员个人中心</h2>
    </div>

    <div class="profile-container">
      <!-- 头像上传区域 -->
      <div class="avatar-container">
        <el-upload
            class="avatar-uploader"
            action="#"
            :show-file-list="false"
            :http-request="handleAvatarUpload"
            :before-upload="beforeAvatarUpload"
        >
          <img v-if="userInfo.picurl" :src="userInfo.picurl" class="avatar"/>
          <el-icon v-else class="avatar-uploader-icon">
            <UserFilled/>
          </el-icon>
        </el-upload>
        <p class="upload-tip">点击上传或拖拽图片（支持JPG/PNG格式，不超过2MB）</p>
      </div>

      <!-- 管理员信息表单 -->
      <el-form
          ref="userFormRef"
          :model="userInfo"
          label-width="120px"
          class="info-form"
          :rules="rules"
      >
        <el-form-item label="用户ID" prop="id">
          <el-input v-model="userInfo.id" disabled></el-input>
        </el-form-item>

        <el-form-item label="姓名" prop="name">
          <el-input v-model="userInfo.name" disabled></el-input>
        </el-form-item>

        <el-form-item label="当前密码" prop="currentPwd" v-if="newPwd">
          <el-input v-model="currentPwd" type="password" placeholder="修改密码时需输入"></el-input>
        </el-form-item>

        <el-form-item label="新密码" prop="newPwd">
          <el-input v-model="newPwd" type="password" placeholder="不修改请留空"></el-input>
        </el-form-item>

        <el-form-item label="确认新密码" prop="confirmPwd" v-if="newPwd">
          <el-input v-model="confirmPwd" type="password" placeholder="请确认新密码"></el-input>
        </el-form-item>

        <el-form-item label="电话" prop="phone">
          <el-input v-model="userInfo.phone" placeholder="请输入电话号码"></el-input>
        </el-form-item>

        <el-form-item label="邮箱" prop="email">
          <el-input v-model="userInfo.email" placeholder="请输入邮箱"></el-input>
        </el-form-item>

        <el-form-item label="年龄" prop="age">
          <el-input v-model.number="userInfo.age" type="number" placeholder="请输入年龄"></el-input>
        </el-form-item>

        <el-form-item label="性别" prop="sex">
          <el-select v-model="userInfo.sex" placeholder="请选择性别">
            <el-option label="男" value="男"></el-option>
            <el-option label="女" value="女"></el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="角色" prop="role">
          <el-input v-model="userInfo.role" disabled></el-input>
        </el-form-item>

        <el-form-item label="备注" prop="intro">
          <el-input v-model="userInfo.intro" type="textarea" :rows="3"></el-input>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleSave" :loading="loading">保存修改</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
  </el-card>
</template>

<script setup>
import {ref, reactive, onMounted, toRefs, watch} from 'vue'
import {useRouter} from 'vue-router'
import axios from 'axios'
import {ElMessage} from 'element-plus'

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
    {type: 'number', min: 0, max: 150, message: '请输入合理的年龄', trigger: 'blur'}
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

// 监听新密码变化，动态显示/隐藏密码相关字段
watch(newPwd, (newVal) => {
  // 当新密码为空时，清空相关字段
  if (!newVal) {
    currentPwd.value = ''
    confirmPwd.value = ''
  }
})

// 页面加载时获取管理员信息
onMounted(() => {
  const userInfoStr = sessionStorage.getItem('userInfo')
  if (userInfoStr) {
    const userData = JSON.parse(userInfoStr)
    fetchUserInfo(userData.id)
  } else {
    ElMessage.error('未获取到用户信息')
    router.push('/login')
  }
})

// 从数据库获取管理员信息
const fetchUserInfo = async (userId) => {
  try {
    loading.value = true;
    const response = await axios.get(`${ctx}/userinfo/get/${userId}`)

    if (response.data.code === 200 && response.data.data) {
      userInfo.value = {...response.data.data}
      originalInfo.value = {...userInfo.value} // 备份原始数据
    } else {
      ElMessage.error(response.data.msg || '未查询到管理员信息')
      router.push('/login')
    }
  } catch (error) {
    console.error('获取管理员信息失败:', error)
    ElMessage.error('获取管理员信息失败')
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

    if (response.data.code == 200) {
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
        // 创建要更新的用户信息对象
        const updateData = {...userInfo.value}

        // 如果修改密码，需要验证当前密码
        if (newPwd.value) {
          // 先查询当前用户信息验证密码
          const checkResponse = await axios.get(`${ctx}/userinfo/get/${userInfo.value.id}`)

          if (checkResponse.data.code !== 200) {
            ElMessage.error(checkResponse.data.msg || '验证失败')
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
          if (userInfo.value.name) {
            sessionStorage.setItem('username', userInfo.value.name);
            sessionStorage.setItem('userInfo', JSON.stringify(updateData));
          }
          // 重置密码相关字段
          currentPwd.value = ''
          newPwd.value = ''
          confirmPwd.value = ''
          // 重新获取最新信息
          fetchUserInfo(userInfo.value.id)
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
.profile-container {
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  padding: 20px;
}

.avatar-container {
  flex: 0 0 200px;
  text-align: center;
}

.avatar-uploader .avatar {
  width: 160px;
  height: 160px;
  border-radius: 50%;
  object-fit: cover;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 160px;
  height: 160px;
  line-height: 160px;
  text-align: center;
  border: 1px dashed #d9d9d9;
  border-radius: 50%;
}

.upload-tip {
  margin-top: 10px;
  color: #666;
  font-size: 14px;
}

.info-form {
  flex: 1;
  min-width: 500px;
}

.el-form-item {
  margin-bottom: 20px;
}
</style>