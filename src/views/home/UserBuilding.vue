<template>
  <div class="building-container">
    <!-- 顶部搜索与标题区 -->
    <div class="header-wrapper">
      <div class="title-group">
        <h2 class="page-title">社区楼栋信息管理</h2>
        <p class="page-desc">查看所有楼栋的基础信息，支持按名称/社区ID筛选</p>
      </div>
      <div class="search-group">
        <el-input
            v-model="searchKey"
            placeholder="请输入楼栋名称/所属社区ID搜索"
            class="search-input"
            @keyup.enter="handleSearch"
            prefix-icon="Search"
        />
        <el-button type="primary" @click="handleSearch">搜索</el-button>
        <el-button plain @click="resetSearch">重置</el-button>
      </div>
    </div>

    <!-- 楼栋卡片列表 -->
    <div class="building-card-list">
      <!-- 卡片项 -->
      <div
          class="building-card"
          v-for="building in tableData"
          :key="building.id"
          hover
      >
        <!-- 楼栋基础信息 -->
        <div class="card-header">
          <span class="building-name">{{ building.name }}</span>
          <span class="building-id-tag">ID: {{ building.id }}</span>
        </div>

        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">楼栋层数</span>
              <span class="info-value">{{ building.floor || '未填写' }} 层</span>
            </div>
            <div class="info-item">
              <span class="info-label">楼栋单元</span>
              <span class="info-value">{{ building.unit || '未填写' }} 个</span>
            </div>
            <div class="info-item">
              <span class="info-label">所属社区ID</span>
              <el-tag type="primary" size="small">{{ building.community_id || '未知' }}</el-tag>
            </div>
          </div>
        </div>

        <!-- 装饰性底部 -->
        <div class="card-footer">
          <span class="decor-line"></span>
        </div>
      </div>
    </div>

    <!-- 空数据占位 -->
    <div class="empty-state" v-if="tableData.length === 0">
      <el-empty
          image-size="120"
          description="暂无楼栋数据，请调整搜索条件或联系管理员添加"
      >
        <el-button type="primary" @click="resetSearch">重置搜索</el-button>
      </el-empty>
    </div>

    <!-- 分页组件 -->
    <div class="pagination-wrapper">
      <el-pagination
          v-model:current-page="pageNum"
          v-model:page-size="pageSize"
          :page-sizes="[8, 16, 24]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          background
          disabled="tableData.length === 0"
      />
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'

// 接口路径常量
const ctx = import.meta.env.VITE_API_BASE_URL;

// 表格数据与分页
const tableData = ref([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(8) // 卡片布局每页显示8个更美观

// 搜索关键词
const searchKey = ref('')

// 加载楼栋数据
const loadData = () => {
  const params = {
    pageNum: pageNum.value,
    pageSize: pageSize.value,
    keyword: searchKey.value
  }

  axios.get(`${ctx}/building/page`, { params })
      .then(response => {
        const res = response.data
        if (res.code === 200) {
          tableData.value = res.data.records
          total.value = res.data.total
        } else {
          ElMessage.error(res.msg || '加载楼栋数据失败')
        }
      })
      .catch(err => {
        ElMessage.error('加载楼栋数据失败：' + err.message)
      })
}

// 搜索触发
const handleSearch = () => {
  pageNum.value = 1 // 搜索重置到第一页
  loadData()
}

// 重置搜索
const resetSearch = () => {
  searchKey.value = ''
  pageNum.value = 1
  loadData()
}

// 分页尺寸变化
const handleSizeChange = (val) => {
  pageSize.value = val
  loadData()
}

// 当前页变化
const handleCurrentChange = (val) => {
  pageNum.value = val
  loadData()
}

// 页面挂载加载数据
onMounted(() => loadData())
</script>

<style scoped>
/* 整体容器 */
.building-container {
  padding: 24px;
  background-color: #f8f9fa;
  min-height: calc(100vh - 70px);
}

/* 顶部头部区域 */
.header-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding: 20px 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
}

.title-group {
  flex: 1;
}

.page-title {
  margin: 0 0 6px 0;
  color: #2d3748;
  font-size: 20px;
  font-weight: 600;
}

.page-desc {
  margin: 0;
  color: #718096;
  font-size: 14px;
}

.search-group {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-shrink: 0;
}

.search-input {
  width: 300px;
}

/* 楼栋卡片列表 */
.building-card-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
}

/* 楼栋卡片样式 */
.building-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 3px 15px rgba(0, 0, 0, 0.05);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid #f0f2f5;
  cursor: default;
}

.building-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border-color: #e8f4f8;
}

/* 卡片头部 */
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.building-name {
  font-size: 18px;
  font-weight: 600;
  color: #2d3748;
}

.building-id-tag {
  font-size: 12px;
  color: #718096;
  background: #f5f6f7;
  padding: 4px 10px;
  border-radius: 12px;
}

/* 卡片内容 */
.card-body {
  margin-bottom: 16px;
}

.info-grid {
  display: grid;
  gap: 16px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info-label {
  font-size: 14px;
  color: #718096;
}

.info-value {
  font-size: 15px;
  color: #2d3748;
  font-weight: 500;
}

/* 卡片底部 */
.card-footer {
  display: flex;
  justify-content: center;
}

.decor-line {
  width: 40px;
  height: 3px;
  background: linear-gradient(90deg, #4299e1, #38b2ac);
  border-radius: 3px;
}

/* 空数据状态 */
.empty-state {
  text-align: center;
  padding: 80px 0;
  background: #fff;
  border-radius: 12px;
  margin-bottom: 32px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
}

/* 分页区域 */
.pagination-wrapper {
  text-align: right;
  padding: 16px 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
}

/* 响应式适配 */
@media (max-width: 1200px) {
  .building-card-list {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  }
}

@media (max-width: 768px) {
  .header-wrapper {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .search-group {
    width: 100%;
  }

  .search-input {
    width: 100%;
  }

  .building-card-list {
    grid-template-columns: 1fr;
  }

  .page-title {
    font-size: 18px;
  }
}

@media (max-width: 480px) {
  .building-container {
    padding: 16px;
  }

  .header-wrapper {
    padding: 16px;
  }

  .building-card {
    padding: 18px;
  }
}
</style>