<template>
  <div class="my-page-container">
    <div style="height: 80px;"></div>
    <div class="register-container fade-in">
      <h2 class="form-title">账号注册</h2>

      <!-- 注册表单 -->
      <el-form ref="registerFormRef" :model="registerForm" :rules="rules" label-width="0px" class="register-form" status-icon>
        <!-- 账号 -->
        <div class="form-item">
          <el-form-item prop="username">
            <el-input
                v-model="registerForm.username"
                placeholder="请输入账号（将作为登录名）"
                :prefix-icon="User"
                clearable
                class="custom-input"
                maxlength="20"
                @blur="handleBlur('username')"
            />
          </el-form-item>
        </div>

        <!-- 密码 -->
        <div class="form-item">
          <el-form-item prop="password">
            <el-input
                v-model="registerForm.password"
                placeholder="请输入密码（6-20位）"
                :prefix-icon="Lock"
                type="password"
                clearable
                class="custom-input"
                maxlength="20"
                @blur="handleBlur('password')"
            />
          </el-form-item>
        </div>

        <!-- 确认密码 -->
        <div class="form-item">
          <el-form-item prop="confirmPassword">
            <el-input
                v-model="registerForm.confirmPassword"
                placeholder="请确认密码"
                :prefix-icon="Lock"
                type="password"
                clearable
                class="custom-input"
                maxlength="20"
                @blur="handleBlur('confirmPassword')"
            />
          </el-form-item>
        </div>

        <!-- 姓名 -->
        <div class="form-item">
          <el-form-item prop="name">
            <el-input
                v-model="registerForm.name"
                placeholder="请输入真实姓名"
                :prefix-icon="UserFilled"
                clearable
                class="custom-input"
                maxlength="50"
                @blur="handleBlur('name')"
            />
          </el-form-item>
        </div>

        <!-- 手机号 -->
        <div class="form-item">
          <el-form-item prop="phone">
            <el-input
                v-model="registerForm.phone"
                placeholder="请输入手机号"
                :prefix-icon="Phone"
                clearable
                class="custom-input"
                maxlength="11"
                @blur="handleBlur('phone')"
            />
          </el-form-item>
        </div>

        <!-- 邮箱 -->
        <div class="form-item">
          <el-form-item prop="email">
            <el-input
                v-model="registerForm.email"
                placeholder="请输入邮箱"
                :prefix-icon="Message"
                clearable
                class="custom-input"
                maxlength="100"
                @blur="handleBlur('email')"
            />
          </el-form-item>
        </div>

        <!-- 年龄和性别 一行显示 -->
        <el-row :gutter="20" class="form-row">
          <el-col :span="12">
            <div class="form-item">
              <el-form-item prop="age">
                <el-input
                    v-model.number="registerForm.age"
                    placeholder="请输入年龄"
                    :prefix-icon="User"
                    type="number"
                    clearable
                    class="custom-input"
                    min="0"
                    max="150"
                    @blur="handleBlur('age')"
                />
              </el-form-item>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="form-item">
              <el-form-item prop="sex">
                <el-select
                    v-model="registerForm.sex"
                    placeholder="请选择性别"
                    class="custom-select"
                    @blur="handleBlur('sex')"
                >
                  <el-option label="男" value="男"></el-option>
                  <el-option label="女" value="女"></el-option>
                </el-select>
              </el-form-item>
            </div>
          </el-col>
        </el-row>

        <div class="form-item">
          <el-input
              v-model="registerForm.intro"
              placeholder="备注信息（选填）"
              :prefix-icon="UserFilled"
              clearable
              class="custom-input"
              maxlength="255"
          />
        </div>

        <!-- 注册按钮 -->
        <div class="form-item">
          <el-button
              type="primary"
              class="register-btn"
              :loading="loading"
              @click.prevent="handleRegister"
              style="width: 100%"
          >
            <span v-if="!loading">提交注册</span>
            <span v-if="loading">注册中...</span>
          </el-button>
        </div>
      </el-form>

      <!-- 底部链接 -->
      <div class="form-footer">
        <span>已有账号？</span>
        <el-button link @click="toLogin" class="link-btn">立即登录</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref, reactive} from 'vue'
import {useRouter} from 'vue-router'
import {ElMessage} from 'element-plus'
import axios from 'axios'
import {User, Lock, UserFilled, Phone, Message} from '@element-plus/icons-vue'

const router = useRouter()
const registerFormRef = ref(null)
const loading = ref(false)

// 注册表单数据
const registerForm = reactive({
  username: '',       // 登录账号
  password: '',       // 密码
  confirmPassword: '',// 确认密码
  name: '',           // 真实姓名
  phone: '',          // 手机号
  email: '',          // 邮箱
  age: null,          // 年龄（必填）
  sex: '',            // 性别（必填）
  intro: '',          // 备注（选填）
  role: '用户',        // 角色
  picurl: 'http://www.javalm.cn/file/1.jpg'        // 头像
})

// 自定义确认密码验证器
const validateConfirmPassword = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请确认密码'))
  } else if (value !== registerForm.password) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

// 自定义年龄验证器
const validateAge = (rule, value, callback) => {
  if (!value && value !== 0) {
    callback(new Error('请输入年龄'))
  } else if (!Number.isInteger(value)) {
    callback(new Error('年龄必须是整数'))
  } else if (value < 0 || value > 150) {
    callback(new Error('请输入0-150之间的年龄'))
  } else {
    callback()
  }
}

// 表单验证规则（除备注外均为必填）
const rules = reactive({
  username: [
    {required: true, message: '请输入登录账号', trigger: 'blur'},
    {min: 3, max: 20, message: '账号长度为3-20个字符', trigger: 'blur'},
    {pattern: /^[a-zA-Z0-9_-]{3,20}$/, message: '账号只能包含字母、数字、下划线和减号', trigger: 'blur'}
  ],
  password: [
    {required: true, message: '请输入密码', trigger: 'blur'},
    {min: 6, max: 20, message: '密码长度为6-20个字符', trigger: 'blur'},
    {pattern: /^[a-zA-Z0-9_-]{6,20}$/, message: '密码只能包含字母、数字、下划线和减号', trigger: 'blur'}
  ],
  confirmPassword: [
    {required: true, message: '请确认密码', trigger: 'blur'},
    {validator: validateConfirmPassword, trigger: 'blur'}
  ],
  name: [
    {required: true, message: '请输入真实姓名', trigger: 'blur'},
    {min: 2, max: 50, message: '姓名长度为2-50个字符', trigger: 'blur'}
  ],
  phone: [
    {required: true, message: '请输入手机号', trigger: 'blur'},
    {pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号格式', trigger: 'blur'}
  ],
  email: [
    {type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur', required: true}
  ],
  age: [
    {required: true, message: '请输入年龄', trigger: 'blur'},
    {validator: validateAge, trigger: 'blur'}
  ],
  sex: [
    {required: true, message: '请选择性别', trigger: 'change'}
  ]
})

// 单个字段验证触发
const handleBlur = (field) => {
  if (registerFormRef.value) {
    registerFormRef.value.validateField(field)
  }
}

// 处理注册逻辑
const handleRegister = async () => {
  // 确保表单实例已初始化
  if (!registerFormRef.value) {
    ElMessage.error('表单初始化失败，请刷新页面重试')
    return
  }

  try {
    // 先进行表单验证
    const valid = await registerFormRef.value.validate()
    if (!valid) {
      ElMessage.warning('表单填写有误，请检查后重试')
      return
    }

    loading.value = true

    // 检查账号是否已存在（通过查询列表接口过滤用户名）
    const checkRes = await axios.get('/userinfo/list', {
      timeout: 5000
    })

    if (checkRes.data.code === 200) {
      const userExists = checkRes.data.data.some(user => user.name === registerForm.username)
      if (userExists) {
        ElMessage.error('该账号已存在，请更换账号名')
        loading.value = false
        return
      }
    } else {
      ElMessage.error('检查账号失败：' + checkRes.data.msg)
      loading.value = false
      return
    }

    // 构建用户实体对象
    const userData = {
      name: registerForm.username,
      password: registerForm.password,
      phone: registerForm.phone,
      email: registerForm.email,
      role: registerForm.role,
      age: registerForm.age,
      sex: registerForm.sex,
      intro: registerForm.intro || '',
      picurl: registerForm.picurl
    }

    // 发送注册请求（调用save接口）
    const response = await axios.post('/userinfo/save', userData, {
      timeout: 5000
    })

    // 处理响应结果
    if (response.data.code === 200) {
      ElMessage.success('注册成功！即将跳转到登录页面')
      setTimeout(() => {
        router.push('/login')
      }, 1200)
    } else {
      ElMessage.error('注册失败：' + (response.data.msg || '服务器处理失败'))
    }
  } catch (error) {
    console.error('注册失败:', error)
    if (error.response) {
      ElMessage.error(`注册失败：${error.response.data.msg || '服务器错误'}`)
    } else if (error.request) {
      ElMessage.error('注册失败：无法连接到服务器')
    } else {
      ElMessage.error('注册失败：请求参数错误')
    }
  } finally {
    loading.value = false
  }
}

// 跳转到登录页
const toLogin = () => {
  router.push('/login')
}
</script>

<style scoped>
/* 样式部分保持不变 */
.my-page-container {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
  background: url('/bg-2.jpg') no-repeat center center;
  background-size: cover;
}

.register-container {
  width: 450px;
  max-width: 90%;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.12);
  padding: 40px;
  box-sizing: border-box;
  margin: 0 auto;
}

.form-title {
  color: #303133;
  margin-bottom: 35px;
  text-align: center;
  font-weight: 600;
  font-size: 24px;
  margin-top: 0;
}

.register-form {
  width: 100%;
}

.form-item {
  margin-bottom: 22px;
}

.form-row {
  margin-bottom: 22px;
}

.custom-input .el-input__inner {
  height: 44px;
  font-size: 15px;
  border-radius: 6px;
  border: 1px solid #e5e6eb;
  transition: all 0.3s ease;
}

.custom-input .el-input__inner:focus {
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.15);
}

.custom-input .el-input__prefix {
  line-height: 44px;
  color: #86909c;
}

.custom-select .el-select__wrapper {
  height: 44px;
  font-size: 15px;
  border-radius: 6px;
  border: 1px solid #e5e6eb;
  transition: all 0.3s ease;
}

.custom-select .el-select__wrapper:focus-within {
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.15);
}

.register-btn {
  height: 46px;
  font-size: 16px;
  font-weight: 500;
  background-color: #409eff;
  border-color: #409eff;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.register-btn:hover {
  background-color: #66b1ff;
  border-color: #66b1ff;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.2);
}

.register-btn:active {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(64, 158, 255, 0.15);
}

.form-footer {
  margin-top: 30px;
  text-align: center;
  font-size: 14px;
  color: #909399;
}

.link-btn {
  color: #409eff;
  padding: 0;
  margin-left: 6px;
}

.link-btn:hover {
  color: #66b1ff;
  text-decoration: underline;
}

.fade-in {
  animation: fadeIn 0.6s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .register-container {
    padding: 30px 20px;
  }

  .form-title {
    font-size: 22px;
    margin-bottom: 30px;
  }

  .form-item {
    margin-bottom: 20px;
  }

  .custom-input .el-input__inner,
  .custom-select .el-select__wrapper {
    height: 42px;
    font-size: 14px;
  }

  .register-btn {
    height: 44px;
    font-size: 15px;
  }
}
</style>