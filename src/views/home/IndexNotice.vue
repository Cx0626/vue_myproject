<template>
  <MyHead></MyHead>
  <MyCarousel></MyCarousel>
  <div class="notice-container">
    <!-- 页面标题 -->
    <div class="page-title">
      <h2>最新公告</h2>
      <div class="divider"></div>
    </div>

    <!-- 公告列表 -->
    <div class="notice-list">
      <!-- 加载状态 -->
      <el-skeleton v-if="loading" :rows="5" animated class="skeleton-item" />

      <!-- 公告卡片 -->
      <transition-group name="list" tag="div" class="cards-wrapper">
        <el-card
            v-for="(item, index) in tableData"
            :key="item.id"
            class="notice-card"
            shadow="hover"
        >
          <div class="card-inner">
            <div class="card-header">
              <h3 class="notice-title">{{ item.title }}</h3>
              <span class="notice-time">
                <el-icon><Calendar /></el-icon>
                {{ formatDate(item.addtime) }}
              </span>
            </div>

            <div class="notice-content">
              <p>{{ truncateContent(item.content, 120) }}</p>
            </div>

            <div class="card-footer">
              <el-tag type="primary" effect="plain" class="notice-tag">{{ item.intro }}</el-tag>
              <el-button
                  link
                  type="primary"
                  class="view-btn"
                  @click="handleViewDetail(item)"
              >
                查看详情
                <el-icon class="icon">
                  <ArrowRight />
                </el-icon>
              </el-button>
            </div>
          </div>
        </el-card>
      </transition-group>

      <!-- 空状态 -->
      <div v-if="!loading && tableData.length === 0" class="empty-state">
        <el-empty description="暂无公告信息">
          <el-button type="primary" @click="fetchNoticeList">重新加载</el-button>
        </el-empty>
      </div>
    </div>

    <!-- 分页控件 -->
    <div class="pagination" v-if="total > 0">
      <el-pagination
          background
          layout="prev, pager, next, jumper, ->, total"
          :total="total"
          :page-size="pageSize"
          :current-page="currentPage"
          @current-change="handlePageChange"
          :pager-count="5"
      />
    </div>

    <!-- 详情弹窗 -->
    <el-dialog
        v-model="dialogVisible"
        title="公告详情"
        width="700px"
        :before-close="handleClose"
        class="notice-dialog"
    >
      <div class="dialog-content" v-loading="detailLoading">
        <div class="dialog-header">
          <h3 class="dialog-title">{{ detailData?.title }}</h3>
          <div class="dialog-meta">
            <span class="dialog-time">
              <el-icon><Calendar /></el-icon>
              {{ detailData?.addtime }}
            </span>
            <el-tag type="primary" class="dialog-tag">{{ detailData?.intro }}</el-tag>
          </div>
        </div>

        <div class="dialog-body">
          <p>{{ detailData?.content }}</p>
        </div>
      </div>

      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
  <MyFoot></MyFoot>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { ArrowRight, Calendar } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import MyHead from "./MyHead.vue";
import MyFoot from "./MyFoot.vue";
import MyCarousel from "./MyCarousel.vue";

// 分页参数
const currentPage = ref(1)
const pageSize = ref(6)
const total = ref(0)
const loading = ref(true)
const detailLoading = ref(false)

// 公告数据
const tableData = ref([])
// 详情弹窗数据
const detailData = ref(null)
const dialogVisible = ref(false)

// 格式化日期
const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

// 截取内容
const truncateContent = (content, length) => {
  if (!content) return ''
  return content.length > length ? content.slice(0, length) + '...' : content
}

// 获取公告列表（分页）
const fetchNoticeList = async () => {
  loading.value = true
  try {
    const response = await axios.get('/noticeinfo/page', {
      params: {
        pageNum: currentPage.value,
        pageSize: pageSize.value
      }
    })

    // 处理接口响应
    if (response.data.code === 200) {
      tableData.value = response.data.data.records || []
      total.value = response.data.data.total || 0
    } else {
      ElMessage.error(response.data.msg || '获取公告列表失败')
      tableData.value = []
      total.value = 0
    }

  } catch (error) {
    console.error('获取公告失败:', error)
    ElMessage.error('网络异常，获取公告列表失败')
    tableData.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

// 获取公告详情
const fetchNoticeDetail = async (id) => {
  detailLoading.value = true
  try {
    const response = await axios.get(`/noticeinfo/get/${id}`)

    if (response.data.code === 200) {
      detailData.value = response.data.data
    } else {
      ElMessage.error(response.data.msg || '获取公告详情失败')
      detailData.value = null
    }
  } catch (error) {
    console.error('获取详情失败:', error)
    ElMessage.error('网络异常，获取公告详情失败')
    detailData.value = null
  } finally {
    detailLoading.value = false
  }
}

// 分页切换
const handlePageChange = (page) => {
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
  fetchNoticeList()
}

// 查看详情
const handleViewDetail = (item) => {
  fetchNoticeDetail(item.id)
  dialogVisible.value = true
}

// 关闭弹窗
const handleClose = () => {
  dialogVisible.value = false
}

// 初始化加载
onMounted(() => {
  fetchNoticeList()
})
</script>

<style scoped>
/* 容器样式 */
.notice-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4edf5 100%);
  min-height: calc(100vh - 200px);
}

/* 页面标题 */
.page-title {
  text-align: center;
  margin-bottom: 40px;
}

.page-title h2 {
  color: #2c3e50;
  margin: 0 0 15px 0;
  font-weight: 600;
  font-size: 28px;
  position: relative;
  display: inline-block;
}

.page-title h2::after {
  content: "";
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  height: 4px;
  width: 80px;
  background: linear-gradient(90deg, #409eff, #36b3f0);
  border-radius: 2px;
}

/* 公告列表 */
.notice-list {
  margin-bottom: 40px;
}

.cards-wrapper {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 25px;
}

/* 卡片样式 */
.notice-card {
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1);
  border: none;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  background: white;
  position: relative;
  height: 100%;
}

.notice-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.15);
}

.card-inner {
  padding: 24px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.card-badge {
  position: absolute;
  top: 15px;
  right: 15px;
  background: #ecf5ff;
  color: #409eff;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.card-header {
  margin-bottom: 18px;
}

.notice-title {
  margin: 0 0 12px 0;
  font-size: 19px;
  color: #2c3e50;
  font-weight: 600;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.notice-time {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #909399;
}

.notice-content {
  margin-bottom: 20px;
  color: #606266;
  line-height: 1.7;
  font-size: 14px;
  flex-grow: 1;
}

.notice-content p {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 0;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.notice-tag {
  font-size: 12px;
}

.view-btn {
  padding: 0;
  display: flex;
  align-items: center;
  gap: 5px;
  font-weight: 500;
}

.icon {
  font-size: 14px;
  transition: transform 0.3s ease;
}

.view-btn:hover .icon {
  transform: translateX(4px);
}

/* 分页 */
.pagination {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}

/* 空状态 */
.empty-state {
  grid-column: 1 / -1;
  padding: 80px 0;
  text-align: center;
}

/* 骨架屏 */
.skeleton-item {
  height: 240px;
  border-radius: 12px;
}

/* 弹窗样式 */
.notice-dialog {
  border-radius: 12px;
  overflow: hidden;
}

.dialog-content {
  padding: 25px;
}

.dialog-header {
  margin-bottom: 25px;
}

.dialog-title {
  font-size: 24px;
  color: #2c3e50;
  margin: 0 0 15px 0;
  font-weight: 600;
  line-height: 1.4;
}

.dialog-meta {
  display: flex;
  gap: 20px;
  align-items: center;
  color: #606266;
  font-size: 14px;
}

.dialog-time {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dialog-tag {
  font-size: 12px;
}

.dialog-body {
  line-height: 1.9;
  color: #303133;
  font-size: 16px;
  white-space: pre-wrap;
}

.dialog-body p {
  margin: 0;
  text-align: justify;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  padding: 15px 25px;
  background-color: #f8f9fa;
}

/* 动画效果 */
.list-enter-active {
  transition: all 0.5s ease;
}

.list-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .notice-container {
    padding: 20px 15px;
  }

  .cards-wrapper {
    grid-template-columns: 1fr;
  }

  .page-title h2 {
    font-size: 24px;
  }

  .card-inner {
    padding: 20px;
  }

  .notice-title {
    font-size: 17px;
  }

  .dialog-content {
    padding: 20px 15px;
  }

  .dialog-title {
    font-size: 20px;
  }
}
</style>