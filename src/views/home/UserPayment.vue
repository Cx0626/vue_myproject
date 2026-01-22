<template>
  <div class="payment-user-container">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">我的缴费信息</h1>
        <p class="page-subtitle">查看您所有的缴费记录与状态</p>
      </div>
    </div>

    <!-- 搜索筛选区 -->
    <div class="search-filter-wrapper">
      <div class="search-box">
        <el-input
            v-model="searchKey"
            placeholder="请输入缴费类型/房间编号搜索"
            class="search-input"
            @keyup.enter="handleSearch"
            prefix-icon="Search"
        />
        <el-button type="primary" @click="handleSearch">搜索</el-button>
        <el-button plain @click="resetSearch">重置</el-button>
      </div>

      <!-- 缴费状态筛选 -->
      <div class="status-filter">
        <span class="filter-label">缴费状态：</span>
        <el-select
            v-model="statusFilter"
            placeholder="全部状态"
            size="small"
            @change="handleStatusFilter"
        >
          <el-option label="全部" value=""></el-option>
          <el-option label="已缴费" value="已缴费"></el-option>
          <el-option label="未缴费" value="未缴费"></el-option>
        </el-select>
      </div>
    </div>

    <!-- 缴费统计卡片 -->
    <div class="stats-card-wrapper">
      <div class="stats-card">
        <div class="stats-item">
          <span class="stats-label">总缴费金额</span>
          <span class="stats-value">{{ totalAmount.toFixed(2) }} 元</span>
        </div>
        <div class="stats-divider"></div>
        <div class="stats-item">
          <span class="stats-label">未缴费金额</span>
          <span class="stats-value unpaid">{{ unpaidAmount.toFixed(2) }} 元</span>
        </div>
        <div class="stats-divider"></div>
        <div class="stats-item">
          <span class="stats-label">缴费记录数</span>
          <span class="stats-value">{{ total }} 条</span>
        </div>
      </div>
    </div>

    <!-- 缴费记录列表 -->
    <div class="payment-list-wrapper">
      <!-- 列表表头 -->
      <div class="list-header">
        <div class="header-item" style="width: 8%">编号</div>
        <div class="header-item" style="width: 15%">房间编号</div>
        <div class="header-item" style="width: 12%">缴费类型</div>
        <div class="header-item" style="width: 12%">缴费金额</div>
        <div class="header-item" style="width: 15%">缴费状态</div>
        <div class="header-item" style="width: 20%">缴费时间</div>
        <div class="header-item" style="width: 18%">备注</div>
      </div>

      <!-- 列表内容 -->
      <div class="list-content">
        <div
            class="payment-item"
            v-for="item in tableData"
            :key="item.id"
        >
          <div class="item-cell" style="width: 8%">{{ item.id || '-' }}</div>
          <div class="item-cell" style="width: 15%">{{ item.room_id || '-' }}</div>
          <div class="item-cell" style="width: 12%">
            <el-tag size="small" type="info">{{ item.type || '-' }}</el-tag>
          </div>
          <div class="item-cell" style="width: 12%">{{ (item.amount || 0).toFixed(2) }} 元</div>
          <div class="item-cell" style="width: 15%">
            <el-tag
                size="small"
                :type="item.status === '已缴费' ? 'success' : 'warning'"
            >
              {{ item.status || '-' }}
            </el-tag>
          </div>
          <div class="item-cell" style="width: 20%">{{ formatTime(item.pay_time) || '-' }}</div>
          <div class="item-cell" style="width: 18%">{{ item.remark || '无' }}</div>
        </div>

        <!-- 空数据状态 -->
        <div class="empty-state" v-if="tableData.length === 0">
          <el-empty
              image-size="100"
              description="暂无缴费记录"
          />
        </div>
      </div>
    </div>

    <!-- 分页组件 -->
    <div class="pagination-wrapper">
      <el-pagination
          v-model:current-page="pageNum"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 30]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          background
          :disabled="tableData.length === 0"
      />
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'

// 接口路径常量（请根据实际后端地址修改）
const ctx = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8088';

// 当前登录用户ID（实际项目中从登录态/token中获取，示例值）
const currentUserId = ref(1001);

// 分页与数据
const tableData = ref([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)

// 搜索与筛选
const searchKey = ref('')
const statusFilter = ref('')

// 统计数据
const totalAmount = ref(0)
const unpaidAmount = ref(0)

// 格式化时间（兼容空值和各种时间格式）
const formatTime = (timeStr) => {
  if (!timeStr) return ''
  try {
    const date = new Date(timeStr)
    // 避免无效时间
    if (isNaN(date.getTime())) return '未知时间'
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  } catch (e) {
    return '未知时间'
  }
}

// 计算统计金额（兼容空值）
const calculateStats = (list) => {
  // 总缴费金额（已缴费）
  totalAmount.value = list.filter(item => item.status === '已缴费')
      .reduce((sum, item) => sum + (item.amount || 0), 0)

  // 未缴费金额
  unpaidAmount.value = list.filter(item => item.status === '未缴费')
      .reduce((sum, item) => sum + (item.amount || 0), 0)
}

// 加载我的缴费数据
const loadMyPaymentData = () => {
  // 清空旧数据，避免加载中显示旧数据
  tableData.value = []

  const params = {
    pageNum: pageNum.value,
    pageSize: pageSize.value,
    keyword: searchKey.value,
    status: statusFilter.value,
    userId: currentUserId.value // 仅查询当前用户的缴费记录
  }

  axios.get(`${ctx}/payment/my`, { params })
      .then(response => {
        const res = response.data
        if (res.code === 200) {
          tableData.value = res.data?.records || []
          total.value = res.data?.total || 0
          // 计算统计数据
          calculateStats(tableData.value)
        } else {
          ElMessage.error(res.msg || '加载缴费记录失败')
        }
      })
      .catch(err => {
        console.error('缴费记录加载失败：', err)
        ElMessage.error('网络异常，请稍后重试')
        // 兜底：空数据
        tableData.value = []
        total.value = 0
      })
}

// 搜索触发
const handleSearch = () => {
  pageNum.value = 1
  loadMyPaymentData()
}

// 重置搜索
const resetSearch = () => {
  searchKey.value = ''
  statusFilter.value = ''
  pageNum.value = 1
  loadMyPaymentData()
}

// 状态筛选
const handleStatusFilter = () => {
  pageNum.value = 1
  loadMyPaymentData()
}

// 分页尺寸变化
const handleSizeChange = (val) => {
  pageSize.value = val
  loadMyPaymentData()
}

// 当前页变化
const handleCurrentChange = (val) => {
  pageNum.value = val
  loadMyPaymentData()
}

// 页面挂载加载数据
onMounted(() => {
  loadMyPaymentData()
})
</script>

<style scoped>
/* 整体容器 */
.payment-user-container {
  padding: 0 24px 30px;
  background-color: #f5f7fa;
  min-height: calc(100vh - 60px);
}

/* 页面头部 */
.page-header {
  background: linear-gradient(135deg, #4299e1 0%, #38b2ac 100%);
  border-radius: 12px;
  padding: 30px 24px;
  margin: 20px 0;
  color: #fff;
}

.page-title {
  margin: 0 0 8px 0;
  font-size: 24px;
  font-weight: 600;
}

.page-subtitle {
  margin: 0;
  font-size: 14px;
  opacity: 0.9;
}

/* 搜索筛选区 */
.search-filter-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  padding: 16px 24px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: 20px;
}

.search-box {
  display: flex;
  gap: 12px;
  align-items: center;
}

.search-input {
  width: 320px;
}

.status-filter {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-label {
  font-size: 14px;
  color: #666;
}

/* 统计卡片 */
.stats-card-wrapper {
  margin-bottom: 20px;
}

.stats-card {
  display: flex;
  justify-content: space-around;
  background: #fff;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.stats-item {
  text-align: center;
  flex: 1;
}

.stats-label {
  font-size: 14px;
  color: #718096;
  display: block;
  margin-bottom: 6px;
}

.stats-value {
  font-size: 20px;
  font-weight: 600;
  color: #2d3748;
}

.stats-value.unpaid {
  color: #e53e3e;
}

.stats-divider {
  width: 1px;
  background: #e2e8f0;
  margin: 0 20px;
}

/* 缴费列表 */
.payment-list-wrapper {
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  margin-bottom: 20px;
}

/* 列表表头 */
.list-header {
  display: flex;
  background: #f8f9fa;
  padding: 16px 24px;
  border-bottom: 1px solid #e2e8f0;
}

.header-item {
  font-size: 14px;
  font-weight: 600;
  color: #4a5568;
}

/* 列表内容 */
.list-content {
  max-height: calc(100vh - 400px);
  overflow-y: auto;
}

.payment-item {
  display: flex;
  padding: 16px 24px;
  border-bottom: 1px solid #f0f2f5;
  transition: background-color 0.2s;
}

.payment-item:hover {
  background-color: #f8fafc;
}

.payment-item:last-child {
  border-bottom: none;
}

.item-cell {
  font-size: 14px;
  color: #2d3748;
  display: flex;
  align-items: center;
}

/* 空数据状态 */
.empty-state {
  padding: 60px 0;
  text-align: center;
}

/* 分页区域 */
.pagination-wrapper {
  text-align: right;
  padding: 16px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

/* 响应式适配 */
@media (max-width: 1200px) {
  .stats-card {
    flex-direction: column;
    gap: 16px;
  }
  .stats-divider {
    width: 100%;
    height: 1px;
    margin: 10px 0;
  }
}

@media (max-width: 768px) {
  .payment-user-container {
    padding: 0 16px 20px;
  }

  .search-filter-wrapper {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .search-box {
    width: 100%;
  }

  .search-input {
    width: 100%;
  }

  .status-filter {
    width: 100%;
  }

  /* 移动端列表适配 */
  .list-header {
    display: none;
  }

  .payment-item {
    flex-direction: column;
    gap: 8px;
    padding: 16px;
  }

  .item-cell {
    width: 100% !important;
    justify-content: space-between;
    padding: 4px 0;
  }
}
</style>