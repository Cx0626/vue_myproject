<template>
  <MyHead></MyHead>
  <MyCarousel></MyCarousel>
  <div class="smart-community-page">
    <!-- 核心内容容器 -->
    <div class="community-container">
      <!-- 顶部装饰区 -->
      <div class="community-header">
        <div class="tech-logo-group">
          <div class="tech-logo springboot">SpringBoot3</div>
          <div class="tech-logo mybatis">MyBatis</div>
          <div class="tech-logo vue3">Vue3</div>
          <div class="tech-logo element">Element Plus</div>
          <div class="tech-logo mysql">MySQL</div>
        </div>
      </div>

      <!-- 主体卡片 -->
      <el-card class="community-card">
        <div class="card-inner">
          <!-- 系统欢迎区 -->
          <div class="welcome-section">
            <el-icon size="64" color="#409EFF" class="welcome-icon">
              <House />
            </el-icon>
            <h1 class="community-title">智慧社区管理系统</h1>
            <p class="community-subtitle">基于全栈技术栈构建的现代化社区综合管理平台</p>
          </div>

          <!-- 技术栈展示区 -->
          <div class="tech-stack-section">
            <h3 class="section-title">核心技术栈</h3>
            <div class="tech-stack-list">
              <el-card class="tech-card">
                <div class="tech-icon springboot-icon">SB3</div>
                <div class="tech-name">SpringBoot 3</div>
                <div class="tech-desc">后端核心框架</div>
              </el-card>
              <el-card class="tech-card">
                <div class="tech-icon mybatis-icon">MB</div>
                <div class="tech-name">MyBatis</div>
                <div class="tech-desc">数据持久化框架</div>
              </el-card>
              <el-card class="tech-card">
                <div class="tech-icon vue3-icon">V3</div>
                <div class="tech-name">Vue 3</div>
                <div class="tech-desc">前端核心框架</div>
              </el-card>
              <el-card class="tech-card">
                <div class="tech-icon element-icon">EP</div>
                <div class="tech-name">Element Plus</div>
                <div class="tech-desc">UI组件库</div>
              </el-card>
              <el-card class="tech-card">
                <div class="tech-icon mysql-icon">SQL</div>
                <div class="tech-name">MySQL</div>
                <div class="tech-desc">关系型数据库</div>
              </el-card>
            </div>
          </div>

          <!-- 系统功能特点 -->
          <div class="features-section">
            <h3 class="section-title">系统功能特点</h3>
            <el-descriptions
                class="features-desc"
                border
                column="2"
                :column-xs="1"
                :column-sm="1"
                :column-md="2"
                :column-lg="2"
            >
              <el-descriptions-item label="住户管理">居民信息管理、实名认证</el-descriptions-item>
              <el-descriptions-item label="物业缴费">在线缴费、账单管理</el-descriptions-item>
              <el-descriptions-item label="报修服务">在线报修、进度跟踪</el-descriptions-item>
              <el-descriptions-item label="社区公告">消息推送、重要通知</el-descriptions-item>
              <el-descriptions-item label="访客管理">访客登记、门禁控制</el-descriptions-item>
              <el-descriptions-item label="数据分析">住户画像、服务统计</el-descriptions-item>
            </el-descriptions>
          </div>

          <!-- 功能入口按钮区 -->
          <div class="button-section">
            <el-button type="primary" size="large" class="main-btn">
              <el-icon><User /></el-icon>
              住户中心
            </el-button>
            <el-button size="large" class="secondary-btn">
              <el-icon><Tools /></el-icon>
              物业服务
            </el-button>
            <el-button size="large" class="outline-btn">
              <el-icon><Setting /></el-icon>
              管理后台
            </el-button>
          </div>
        </div>
      </el-card>

      <!-- 底部版权区 -->
      <div class="community-footer">
        <p>© 2025 智慧社区管理系统 | 基于 SpringBoot3 + Vue3 技术栈开发</p>
      </div>
    </div>
  </div>
  <MyFoot></MyFoot>
</template>

<script setup>
import MyHead from "./MyHead.vue";
import MyFoot from "./MyFoot.vue";
import MyCarousel from "./MyCarousel.vue";
import { House, User, Tools, Setting } from '@element-plus/icons-vue';
</script>

<style scoped>
/* 全局样式 */
.smart-community-page {
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #f0f8fb 0%, #e8f4f8 100%);
  padding: 40px 20px;
  box-sizing: border-box;
  font-family: "Inter", "Microsoft YaHei", sans-serif;
}

.community-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* 顶部技术栈logo */
.community-header {
  text-align: center;
  margin-bottom: 30px;
}

.tech-logo-group {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.tech-logo {
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
}

.springboot { background-color: #6db33f; }
.mybatis { background-color: #f7931e; }
.vue3 { background-color: #42b883; }
.element { background-color: #409eff; }
.mysql { background-color: #00758f; }

/* 主体卡片 */
.community-card {
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(64, 158, 255, 0.1);
  border: none;
  overflow: hidden;
}

.card-inner { padding: 40px; }

/* 系统欢迎区 */
.welcome-section {
  text-align: center;
  margin-bottom: 40px;
}

.welcome-icon {
  margin-bottom: 20px;
  filter: drop-shadow(0 4px 8px rgba(64, 158, 255, 0.2));
}

.community-title {
  font-size: 32px;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 12px 0;
}

.community-subtitle {
  font-size: 16px;
  color: #6b7280;
  margin: 0;
  line-height: 1.6;
}

/* 技术栈展示区 */
.tech-stack-section { margin-bottom: 40px; }

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
  padding-left: 8px;
  border-left: 4px solid #409eff;
}

.tech-stack-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 20px;
}

.tech-card {
  text-align: center;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
}

.tech-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(64, 158, 255, 0.1);
  border-color: #409eff;
}

.tech-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  margin: 0 auto 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 700;
  color: #fff;
}

.springboot-icon { background-color: #6db33f; }
.mybatis-icon { background-color: #f7931e; }
.vue3-icon { background-color: #42b883; }
.element-icon { background-color: #409eff; }
.mysql-icon { background-color: #00758f; }

.tech-name {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 4px;
}

.tech-desc {
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 10px;
}

/* 系统功能特点区 */
.features-section { margin-bottom: 40px; }

.features-desc {
  --el-descriptions-item-label-color: #4b5563;
  --el-descriptions-item-content-color: #1f2937;
  --el-descriptions-border-color: #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
}

/* 按钮区 */
.button-section {
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}

.main-btn {
  background-color: #409eff;
  border-color: #409eff;
  padding: 12px 32px;
  font-size: 16px;
  border-radius: 8px;
}

.secondary-btn {
  background-color: #f9fafb;
  color: #1f2937;
  border-color: #e2e8f0;
  padding: 12px 32px;
  font-size: 16px;
  border-radius: 8px;
}

.outline-btn {
  background-color: transparent;
  color: #409eff;
  border-color: #409eff;
  padding: 12px 32px;
  font-size: 16px;
  border-radius: 8px;
}

/* 底部版权区 */
.community-footer {
  text-align: center;
  margin-top: 30px;
  color: #9ca3af;
  font-size: 14px;
}

/* 响应式适配 */
@media (max-width: 768px) {
  .card-inner { padding: 20px; }
  .community-title { font-size: 24px; }
  .tech-stack-list { grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); }
  .button-section { gap: 12px; }
  .main-btn, .secondary-btn, .outline-btn {
    padding: 10px 24px;
    font-size: 14px;
  }
}
</style>