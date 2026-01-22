<template>
  <div class="cms-container">

    <!-- 快速开始 -->
    <div class="action-section">
      <el-card class="action-card">
        <h3 class="action-title">欢迎使用在线商城系统</h3>
        <p class="action-desc">立即登录系统，体验高效便捷的电商管理服务</p>

      </el-card>
    </div>


    <!-- 页面标题 -->
    <div class="page-title">
      <h2>在线商城系统介绍</h2>
      <div class="divider"></div>
      <p class="subtitle">高效、安全、易用的一站式电商平台解决方案</p>
    </div>

    <!-- 系统优势 -->
    <div class="advantage-section">
      <el-card class="advantage-card" hover>
        <div class="advantage-icon">
          <el-icon>
            <UserFilled/>
          </el-icon>
        </div>
        <h3 class="advantage-title">高效管理</h3>
        <p class="advantage-desc">可视化操作界面，支持商品批量处理、快速检索，大幅提升电商管理效率，降低运营成本</p>
      </el-card>
      <el-card class="advantage-card" hover>
        <div class="advantage-icon">
          <el-icon>
            <PhoneFilled/>
          </el-icon>
        </div>
        <h3 class="advantage-title">安全可靠</h3>
        <p class="advantage-desc">多重权限控制、数据加密存储、操作日志追溯，全方位保障系统和数据安全</p>
      </el-card>
      <el-card class="advantage-card" hover>
        <div class="advantage-icon">
          <el-icon>
            <BellFilled/>
          </el-icon>
        </div>
        <h3 class="advantage-title">灵活扩展</h3>
        <p class="advantage-desc">模块化设计，支持功能定制和二次开发，轻松适配不同业务场景和发展需求</p>
      </el-card>
    </div>

    <!-- 核心功能 -->
    <div class="feature-section">
      <h3 class="section-heading">核心功能模块</h3>
      <div class="feature-grid">
        <!-- 功能卡片1：商品管理 -->
        <el-card class="feature-card">
          <div class="feature-header">
            <div class="feature-tag">核心功能</div>
            <h4 class="feature-title">商品管理</h4>
          </div>
          <ul class="feature-list">
            <li>✓ 商品的发布、编辑、删除</li>
            <li>✓ 富文本编辑器，支持图片、视频展示</li>
            <li>✓ 商品分类、标签管理，精准归类</li>
            <li>✓ 商品状态控制（草稿、上架、下架）</li>
          </ul>
        </el-card>

        <!-- 功能卡片2：订单管理 -->
        <el-card class="feature-card">
          <div class="feature-header">
            <div class="feature-tag">交易管理</div>
            <h4 class="feature-title">订单管理</h4>
          </div>
          <ul class="feature-list">
            <li>✓ 订单创建、支付、发货、收货全流程管理</li>
            <li>✓ 订单状态跟踪与更新</li>
            <li>✓ 退款/退货处理</li>
            <li>✓ 订单操作日志记录与查询</li>
          </ul>
        </el-card>


        <!-- 功能卡片4：数据统计 -->
        <el-card class="feature-card">
          <div class="feature-header">
            <div class="feature-tag">数据分析</div>
            <h4 class="feature-title">数据统计</h4>
          </div>
          <ul class="feature-list">
            <li>✓ 销售额、订单量统计</li>
            <li>✓ 商品销量、访问量统计</li>
            <li>✓ 可视化图表展示，直观易懂</li>
            <li>✓ 数据导出，支持离线分析</li>
          </ul>
        </el-card>
      </div>
    </div>

    <!-- 系统特性 -->
    <div class="characteristic-section">
      <h3 class="section-heading">系统特性</h3>
      <div class="characteristic-list">
        <div class="characteristic-item">
          <el-icon class="item-icon">
            <Monitor/>
          </el-icon>
          <div class="item-content">
            <h4>响应式设计</h4>
            <p>适配电脑、平板、手机等多种设备，随时随地管理电商系统</p>
          </div>
        </div>
        <div class="characteristic-item">
          <el-icon class="item-icon">
            <MagicStick/>
          </el-icon>
          <div class="item-content">
            <h4>操作简单</h4>
            <p>人性化界面设计，操作流程清晰，无需专业技术即可上手</p>
          </div>
        </div>

        <div class="characteristic-item">
          <el-icon class="item-icon">
            <Message/>
          </el-icon>
          <div class="item-content">
            <h4>即时反馈</h4>
            <p>操作结果实时提示，错误信息明确，便于快速排查问题</p>
          </div>
        </div>
      </div>
    </div>


  </div>
</template>

<script setup>
import {ref} from 'vue'
import {useRouter} from 'vue-router'
import {ElMessage} from 'element-plus'
import MyHead from "./MyHead.vue";
import MyFoot from "./MyFoot.vue";
import MyCarousel from "./MyCarousel.vue";
import {BellFilled, PhoneFilled, UserFilled} from "@element-plus/icons-vue";

const router = useRouter()

// 跳转登录页
const goToLogin = () => {
  router.push('/login')
}

// 跳转使用指南（可根据实际情况配置路由）
const goToGuide = () => {
  ElMessage.info('使用指南即将上线，敬请期待！')
  // router.push('/guide')
}
</script>

<style scoped>
/* 基础样式 */
.cms-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 20px;
}

/* 页面标题 */
.page-title {
  text-align: center;
  margin-bottom: 60px;
}

.page-title h2 {
  color: #303133;
  font-size: 32px;
  font-weight: 600;
  margin-bottom: 15px;
}

.page-title .divider {
  height: 4px;
  width: 80px;
  background-color: #409eff;
  border-radius: 2px;
  margin: 0 auto 20px;
}

.subtitle {
  color: #606266;
  font-size: 18px;
  line-height: 1.6;
}

/* 系统优势 */
.advantage-section {
  display: flex;
  gap: 30px;
  margin-bottom: 80px;
  flex-wrap: wrap;
}

.advantage-card {
  flex: 1;
  min-width: 280px;
  padding: 40px 30px;
  text-align: center;
  border-radius: 12px;
  transition: all 0.3s ease;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.advantage-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 20px rgba(64, 158, 255, 0.15);
}

.advantage-icon {
  width: 80px;
  height: 80px;
  background-color: #ecf5ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 25px;
}

.advantage-icon el-icon {
  font-size: 40px;
  color: #409eff;
}

.advantage-title {
  font-size: 20px;
  color: #303133;
  margin-bottom: 15px;
  font-weight: 500;
}

.advantage-desc {
  color: #606266;
  line-height: 1.8;
  font-size: 14px;
}

/* 核心功能 */
.section-heading {
  font-size: 24px;
  color: #303133;
  margin-bottom: 30px;
  padding-bottom: 10px;
  border-bottom: 2px solid #f2f3f5;
  font-weight: 600;
}

.feature-section {
  margin-bottom: 80px;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 25px;
}

.feature-card {
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #f2f3f5;
  transition: all 0.3s ease;
}

.feature-card:hover {
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.08);
  border-color: #e6f0ff;
}

.feature-header {
  background-color: #f8f9fa;
  padding: 20px 25px;
  border-bottom: 1px solid #f2f3f5;
}

.feature-tag {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 15px;
  font-size: 12px;
  margin-bottom: 10px;
}

.feature-tag[data-type="核心功能"] {
  background-color: #e1f0ff;
  color: #409eff;
}

.feature-tag[data-type="权限管理"] {
  background-color: #e8f4e8;
  color: #67c23a;
}

.feature-tag[data-type="展示管理"] {
  background-color: #fff3cd;
  color: #e6a23c;
}

.feature-tag[data-type="数据分析"] {
  background-color: #f0e6f6;
  color: #909399;
}

.feature-title {
  font-size: 18px;
  color: #303133;
  font-weight: 500;
}

.feature-list {
  padding: 25px;
  margin: 0;
  list-style: none;
}

.feature-list li {
  color: #606266;
  margin-bottom: 12px;
  font-size: 14px;
  display: flex;
  align-items: flex-start;
}

.feature-list li:before {
  content: "✓";
  color: #67c23a;
  margin-right: 8px;
  font-weight: 600;
}

/* 系统特性 */
.characteristic-section {
  margin-bottom: 80px;
}

.characteristic-list {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.characteristic-item {
  flex: 1;
  min-width: 250px;
  display: flex;
  align-items: flex-start;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.characteristic-item:hover {
  background-color: #ecf5ff;
  transform: translateX(5px);
}

.item-icon {
  font-size: 24px;
  color: #409eff;
  margin-right: 15px;
  margin-top: 3px;
}

.item-content h4 {
  font-size: 16px;
  color: #303133;
  margin-bottom: 8px;
  font-weight: 500;
}

.item-content p {
  color: #606266;
  font-size: 14px;
  line-height: 1.6;
}

/* 快速开始 */
.action-section {
  margin-bottom: 40px;
}

.action-card {
  background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
  color: #fff;
  border-radius: 12px;
  padding: 60px 40px;
  text-align: center;
  border: none;
}

.action-title {
  font-size: 28px;
  margin-bottom: 20px;
  font-weight: 600;
}

.action-desc {
  font-size: 18px;
  margin-bottom: 40px;
  opacity: 0.9;
}

.action-buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.action-buttons .el-button {
  padding: 12px 36px;
  font-size: 16px;
  border-radius: 8px;
}

.action-buttons .el-button--primary {
  background-color: #fff;
  color: #409eff;
  border-color: #fff;
}

.action-buttons .el-button--primary:hover {
  background-color: #f5f5f5;
  color: #409eff;
  border-color: #f5f5f5;
}

.action-buttons .el-button--default {
  background-color: transparent;
  color: #fff;
  border-color: #fff;
}

.action-buttons .el-button--default:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

/* 响应式调整 */
@media (max-width: 992px) {
  .advantage-section {
    gap: 20px;
  }

  .action-card {
    padding: 40px 20px;
  }

  .action-title {
    font-size: 24px;
  }

  .action-desc {
    font-size: 16px;
  }
}

@media (max-width: 768px) {
  .page-title h2 {
    font-size: 26px;
  }

  .section-heading {
    font-size: 20px;
  }

  .advantage-section {
    flex-direction: column;
  }

  .advantage-card {
    min-width: auto;
  }

  .characteristic-item {
    min-width: 100%;
  }

  .action-buttons {
    flex-direction: column;
  }

  .action-buttons .el-button {
    width: 100%;
  }
}

@media (max-width: 576px) {
  .cms-container {
    padding: 20px 15px;
  }

  .page-title {
    margin-bottom: 40px;
  }

  .subtitle {
    font-size: 16px;
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>