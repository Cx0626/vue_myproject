<template>
  <div class="tech-intro-page">
    <!-- 主内容区 -->
    <el-main class="page-content">
      <!-- 标题区 -->
      <div class="page-title-section">
        <h1>技术栈介绍</h1>
        <p>本系统基于 SpringBoot3 + Vue3 前后端分离架构构建，保障高性能与可扩展性</p>
      </div>

      <!-- 核心技术栈卡片 -->
      <div class="tech-stack-section">
        <h2>核心技术栈</h2>
        <el-row :gutter="20">
          <!-- 后端技术卡片 -->
          <el-col :xs="24" :sm="12" :md="8">
            <el-card class="tech-card" shadow="hover">
              <div class="card-header">
                <el-icon color="#6db33f" size="28">
                  <icon-server/>
                </el-icon>
                <h3>后端技术</h3>
              </div>
              <el-divider/>
              <el-list class="tech-list">
                <el-list-item>
                  <el-icon>
                    <icon-check/>
                  </el-icon>
                  <span>SpringBoot 3：后端核心框架</span>
                </el-list-item>
                <el-list-item>
                  <el-icon>
                    <icon-check/>
                  </el-icon>
                  <span>MyBatis：数据持久化框架</span>
                </el-list-item>
                <el-list-item>
                  <el-icon>
                    <icon-check/>
                  </el-icon>
                  <span>MySQL：关系型数据库</span>
                </el-list-item>
                <el-list-item>
                  <el-icon>
                    <icon-check/>
                  </el-icon>
                  <span>Spring Security：权限控制</span>
                </el-list-item>
              </el-list>
            </el-card>
          </el-col>

          <!-- 前端技术卡片 -->
          <el-col :xs="24" :sm="12" :md="8">
            <el-card class="tech-card" shadow="hover">
              <div class="card-header">
                <el-icon color="#42b883" size="28">
                  <icon-laptop/>
                </el-icon>
                <h3>前端技术</h3>
              </div>
              <el-divider/>
              <el-list class="tech-list">
                <el-list-item>
                  <el-icon>
                    <icon-check/>
                  </el-icon>
                  <span>Vue 3：前端核心框架</span>
                </el-list-item>
                <el-list-item>
                  <el-icon>
                    <icon-check/>
                  </el-icon>
                  <span>Element Plus：UI组件库</span>
                </el-list-item>
                <el-list-item>
                  <el-icon>
                    <icon-check/>
                  </el-icon>
                  <span>ECharts：数据可视化</span>
                </el-list-item>
                <el-list-item>
                  <el-icon>
                    <icon-check/>
                  </el-icon>
                  <span>Axios：HTTP请求工具</span>
                </el-list-item>
              </el-list>
            </el-card>
          </el-col>

          <!-- 部署技术卡片 -->
          <el-col :xs="24" :sm="24" :md="8">
            <el-card class="tech-card" shadow="hover">
              <div class="card-header">
                <el-icon color="#409eff" size="28">
                  <icon-cloud/>
                </el-icon>
                <h3>开发工具</h3>
              </div>
              <el-divider/>
              <el-list class="tech-list">
                <el-list-item>
                  <el-icon>
                    <icon-check/>
                  </el-icon>
                  <span>IntelliJ IDEA：Java开发IDE</span>
                </el-list-item>
                <el-list-item>
                  <el-icon>
                    <icon-check/>
                  </el-icon>
                  <span>WebStorm：前端开发IDE</span>
                </el-list-item>
                <el-list-item>
                  <el-icon>
                    <icon-check/>
                  </el-icon>
                  <span>DataGrip：数据库管理工具</span>
                </el-list-item>
                <el-list-item>
                  <el-icon>
                    <icon-check/>
                  </el-icon>
                  <span>Postman：API调试工具</span>
                </el-list-item>
              </el-list>
            </el-card>
          </el-col>

        </el-row>
      </div>



      <!-- 系统优势 -->
      <div class="advantages-section">
        <h2>系统优势</h2>
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12" :md="6" v-for="(item, idx) in advantages" :key="idx">
            <el-card class="advantage-card" shadow="hover">
              <el-icon :color="item.color" size="24">  <UserFilled/></el-icon>
              <h4>{{ item.title }}</h4>
              <p>{{ item.desc }}</p>
            </el-card>
          </el-col>
        </el-row>
      </div>
    </el-main>


  </div>
</template>

<script setup>


// 系统优势数据

import {ArrowLeft, ArrowRight, UserFilled} from "@element-plus/icons-vue";

const advantages = [
  {
    title: "高性能",
    desc: "SpringBoot3 异步处理 + 多级缓存，支撑高并发场景",
    color: "#6db33f"
  },
  {
    title: "易扩展",
    modular: "前后端分离架构，模块解耦，支持功能独立扩展",
    color: "#42b883"
  },
  {
    title: "安全性",
    desc: "Spring Security 权限控制 + 数据加密，保障系统安全",
    color: "#409eff"
  },
  {
    title: "易维护",
    desc: "清晰的分层架构 + 规范的代码风格，降低维护成本",
    color: "#f7931e"
  }
]
</script>

<style scoped>
.tech-intro-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 头部样式 */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  background-color: #fff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

.header-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 500;
}

/* 内容区样式 */
.page-content {
  flex: 1;
  padding: 20px;
  background-color: #f5f7fa;
  overflow-y: auto;
}

.page-title-section {
  text-align: center;
  margin-bottom: 40px;
}

.page-title-section h1 {
  font-size: 28px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 10px;
}

.page-title-section p {
  color: #606266;
  font-size: 16px;
}

/* 技术栈区域 */
.tech-stack-section, .architecture-section, .advantages-section {
  margin-bottom: 40px;
}

.tech-stack-section h2, .architecture-section h2, .advantages-section h2 {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 20px;
  padding-left: 8px;
  border-left: 4px solid #409eff;
}

/* 技术卡片 */
.tech-card {
  height: 100%;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.card-header h3 {
  font-size: 16px;
  font-weight: 500;
  color: #303133;
}

.tech-list {
  --el-list-item-padding: 8px 0;
}

.tech-list .el-icon {
  color: #409eff;
  margin-right: 8px;
}

/* 架构图 */
.arch-card {
  padding: 20px;
}

.arch-diagram {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px 0;
}

.arch-layer {
  width: 60%;
  padding: 15px 0;
  text-align: center;
  background-color: #fff;
  border: 1px solid #e6e6e6;
  border-radius: 4px;
}

.arch-layer h4 {
  margin: 0 0 5px;
  font-weight: 500;
}

.arch-layer p {
  margin: 0;
  color: #606266;
  font-size: 14px;
}

.arch-arrow {
  padding: 5px 0;
}

/* 系统优势 */
.advantage-card {
  text-align: center;
  padding: 20px 15px;
  height: 100%;
}

.advantage-card h4 {
  margin: 10px 0;
  font-weight: 500;
}

.advantage-card p {
  color: #606266;
  font-size: 14px;
  line-height: 1.6;
}

/* 页脚 */
.page-footer {
  text-align: center;
  padding: 15px 0;
  background-color: #fff;
  color: #909399;
  font-size: 14px;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .arch-layer {
    width: 90%;
  }
}
</style>