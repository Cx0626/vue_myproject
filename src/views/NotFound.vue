<template>
  <div class="not-found-container">
    <!-- 背景装饰 -->
    <div class="bg-pattern"></div>

    <!-- 内容卡片 -->
    <div class="content-card">
      <!-- 404 数字动画 -->
      <div class="error-number">
        <span class="digit">4</span>
        <span class="zero">0</span>
        <span class="digit">4</span>
      </div>

      <!-- 提示信息 -->
      <h2 class="title">页面不见了</h2>
      <p class="subtitle">抱歉，您访问的页面不存在或已被移除</p>

      <!-- 操作按钮 -->
      <div class="actions">
        <el-button
            type="primary"
            size="large"
            @click="handleGoBack"
        >
          <el-icon>
            <ArrowLeft/>
          </el-icon>
          返回上一页
        </el-button>
        <el-button
            type="default"
            size="large"
            @click="handleGoHome"
        >
          <el-icon>
            <House/>
          </el-icon>
          返回首页
        </el-button>
      </div>
    </div>

    <!-- 底部信息 -->
    <div class="footer">
      <p>© {{ new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).replace(/\//g, '-') }}</p>
    </div>
  </div>
</template>

<script setup>
import {useRouter} from 'vue-router'
import {ArrowLeft, House} from '@element-plus/icons-vue'

const router = useRouter()

// 返回上一页
const handleGoBack = () => {
  window.history.back()
}

// 返回首页
const handleGoHome = () => {
  // 根据实际路由调整首页路径
  const isLogin = localStorage.getItem('token')
  const userRole = localStorage.getItem('role')

  if (isLogin) {
    router.push(userRole === '管理员' ? '/admin/dashboard' : '/user/dashboard')
  } else {
    router.push('/login')
  }
}
</script>

<style scoped>
.not-found-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background-color: #f5f7fa;
}

.bg-pattern {
  position: absolute;
  width: 100%;
  height: 100%;
  background-image: radial-gradient(circle at 20% 50%, rgba(0, 153, 255, 0.05) 0%, transparent 20%),
  radial-gradient(circle at 80% 30%, rgba(153, 102, 255, 0.05) 0%, transparent 20%);
  z-index: 0;
}

.content-card {
  background-color: #fff;
  padding: 4rem 6rem;
  border-radius: 16px;
  box-shadow: 0 10px 50px rgba(0, 0, 0, 0.08);
  text-align: center;
  position: relative;
  z-index: 1;
  transition: transform 0.3s ease;
}

.content-card:hover {
  transform: translateY(-5px);
}

.error-number {
  font-size: 120px;
  font-weight: 900;
  margin-bottom: 20px;
  position: relative;
  height: 140px;
  line-height: 140px;
}

.digit {
  color: #409eff;
  text-shadow: 0 5px 15px rgba(64, 158, 255, 0.2);
  display: inline-block;
  animation: float 3s ease-in-out infinite;
}

.digit:first-child {
  animation-delay: 0s;
}

.digit:last-child {
  animation-delay: 0.5s;
}

.zero {
  color: #67c23a;
  text-shadow: 0 5px 15px rgba(103, 194, 58, 0.2);
  display: inline-block;
  position: relative;
  width: 80px;
  height: 80px;
  margin: 0 10px;
  animation: pulse 2s ease-in-out infinite;
}

.zero::before {
  content: '0';
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0.6;
  transform: scale(1.1);
}

.title {
  font-size: 28px;
  color: #303133;
  margin-bottom: 16px;
  font-weight: 600;
}

.subtitle {
  font-size: 16px;
  color: #606266;
  margin-bottom: 36px;
  max-width: 400px;
  line-height: 1.6;
}

.actions {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.footer {
  margin-top: 40px;
  color: #909399;
  font-size: 14px;
  position: relative;
  z-index: 1;
}

/* 动画效果 */
@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.8;
  }
}

/* 响应式调整 */
@media (max-width: 768px) {
  .content-card {
    padding: 3rem 2rem;
    width: 90%;
    max-width: 400px;
  }

  .error-number {
    font-size: 80px;
    height: 100px;
    line-height: 100px;
  }

  .zero {
    width: 60px;
    height: 60px;
  }

  .title {
    font-size: 24px;
  }

  .actions {
    flex-direction: column;
    width: 100%;
  }
}
</style>