<template>
  <div class="repair-user-container">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">我的报修信息</h1>
        <p class="page-subtitle">查看您所有的报修记录与处理进度，支持提交新报修</p>
      </div>
      <!-- 新增报修按钮 -->
      <el-button
          type="primary"
          icon="Plus"
          @click="openRepairForm"
          class="add-repair-btn"
      >
        提交新报修
      </el-button>
    </div>

    <!-- 搜索筛选区 -->
    <div class="search-filter-wrapper">
      <div class="search-box">
        <el-input
            v-model="searchKey"
            placeholder="请输入报修类型/房间编号/报修标题搜索"
            class="search-input"
            @keyup.enter="handleSearch"
            prefix-icon="Search"
        />
        <el-button type="primary" @click="handleSearch">搜索</el-button>
        <el-button plain @click="resetSearch">重置</el-button>
      </div>

      <!-- 报修状态筛选 -->
      <div class="status-filter">
        <span class="filter-label">报修状态：</span>
        <el-select
            v-model="statusFilter"
            placeholder="全部状态"
            size="small"
            @change="handleStatusFilter"
        >
          <el-option label="全部" value=""></el-option>
          <el-option label="待处理" value="待处理"></el-option>
          <el-option label="处理中" value="处理中"></el-option>
          <el-option label="已完成" value="已完成"></el-option>
          <el-option label="已取消" value="已取消"></el-option>
        </el-select>
      </div>
    </div>

    <!-- 报修统计卡片 -->
    <div class="stats-card-wrapper">
      <div class="stats-card">
        <div class="stats-item">
          <span class="stats-label">总报修数</span>
          <span class="stats-value">{{ total }} 条</span>
        </div>
        <div class="stats-divider"></div>
        <div class="stats-item">
          <span class="stats-label">待处理</span>
          <span class="stats-value warning">{{ pendingCount }} 条</span>
        </div>
        <div class="stats-divider"></div>
        <div class="stats-item">
          <span class="stats-label">已完成</span>
          <span class="stats-value success">{{ completedCount }} 条</span>
        </div>
      </div>
    </div>

    <!-- 报修记录列表 -->
    <div class="repair-list-wrapper">
      <!-- 列表表头 -->
      <div class="list-header">
        <div class="header-item" style="width: 8%">报修编号</div>
        <div class="header-item" style="width: 15%">房间编号</div>
        <div class="header-item" style="width: 12%">报修类型</div>
        <div class="header-item" style="width: 18%">报修标题</div>
        <div class="header-item" style="width: 12%">报修状态</div>
        <div class="header-item" style="width: 15%">报修时间</div>
        <div class="header-item" style="width: 10%">处理人</div>
        <div class="header-item" style="width: 10%">备注</div>
      </div>

      <!-- 列表内容 -->
      <div class="list-content">
        <div
            class="repair-item"
            v-for="item in tableData"
            :key="item.id"
        >
          <div class="item-cell" style="width: 8%">{{ item.id || '-' }}</div>
          <div class="item-cell" style="width: 15%">{{ item.room_id || '-' }}</div>
          <div class="item-cell" style="width: 12%">
            <el-tag size="small" type="info">{{ item.type || '-' }}</el-tag>
          </div>
          <div class="item-cell" style="width: 18%">{{ item.title || '-' }}</div>
          <div class="item-cell" style="width: 12%">
            <el-tag
                size="small"
                :type="getStatusTagType(item.status)"
            >
              {{ item.status || '-' }}
            </el-tag>
          </div>
          <div class="item-cell" style="width: 15%">{{ formatTime(item.repair_time) || '-' }}</div>
          <div class="item-cell" style="width: 10%">{{ item.handler || '未分配' }}</div>
          <div class="item-cell" style="width: 10%">{{ item.remark || '无' }}</div>
        </div>

        <!-- 空数据状态 -->
        <div class="empty-state" v-if="tableData.length === 0">
          <el-empty
              image-size="100"
              description="暂无报修记录"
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

    <!-- 提交报修弹窗 -->
    <el-dialog
        v-model="repairFormVisible"
        title="提交新报修"
        width="600px"
        :close-on-click-modal="false"
        @close="resetRepairForm"
    >
      <el-form
          ref="repairFormRef"
          :model="repairForm"
          :rules="repairFormRules"
          label-width="100px"
          class="repair-form"
      >
        <el-form-item label="房间编号" prop="roomId">
          <el-input
              v-model="repairForm.roomId"
              placeholder="请输入您的房间编号（如：1栋2单元301）"
          />
        </el-form-item>
        <el-form-item label="报修类型" prop="type">
          <el-select
              v-model="repairForm.type"
              placeholder="请选择报修类型"
          >
            <el-option label="水电维修" value="水电维修"></el-option>
            <el-option label="家电故障" value="家电故障"></el-option>
            <el-option label="房屋修缮" value="房屋修缮"></el-option>
            <el-option label="公共设施" value="公共设施"></el-option>
            <el-option label="其他问题" value="其他问题"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="报修标题" prop="title">
          <el-input
              v-model="repairForm.title"
              placeholder="请输入报修标题（简要描述问题）"
          />
        </el-form-item>
        <el-form-item label="问题描述" prop="description">
          <el-input
              v-model="repairForm.description"
              type="textarea"
              :rows="4"
              placeholder="请详细描述报修问题，便于维修人员处理"
          />
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input
              v-model="repairForm.phone"
              placeholder="请输入您的联系电话（方便维修人员联系）"
          />
        </el-form-item>
        <el-form-item label="备注信息">
          <el-input
              v-model="repairForm.remark"
              type="textarea"
              :rows="2"
              placeholder="可选：补充其他相关信息"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="repairFormVisible = false">取消</el-button>
        <el-button
            type="primary"
            @click="submitRepairForm"
            :loading="submitLoading"
        >
          提交报修
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import axios from 'axios'
import { onMounted, ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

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
const pendingCount = ref(0)    // 待处理
const completedCount = ref(0)  // 已完成

// 报修表单相关
const repairFormVisible = ref(false) // 表单弹窗显示状态
const submitLoading = ref(false)     // 提交加载状态
const repairFormRef = ref(null)      // 表单引用

// 报修表单数据
const repairForm = reactive({
  roomId: '',
  type: '',
  title: '',
  description: '',
  phone: '',
  remark: ''
})

// 表单校验规则
const repairFormRules = reactive({
  roomId: [
    { required: true, message: '请输入房间编号', trigger: 'blur' }
  ],
  type: [
    { required: true, message: '请选择报修类型', trigger: 'change' }
  ],
  title: [
    { required: true, message: '请输入报修标题', trigger: 'blur' },
    { min: 2, max: 50, message: '标题长度在 2 到 50 个字符', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '请输入问题描述', trigger: 'blur' },
    { min: 5, message: '问题描述至少 5 个字符', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ]
})

// 获取状态对应的标签类型
const getStatusTagType = (status) => {
  switch(status) {
    case '待处理': return 'warning';
    case '处理中': return 'primary';
    case '已完成': return 'success';
    case '已取消': return 'danger';
    default: return 'info';
  }
}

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

// 计算统计数据（兼容空值）
const calculateStats = (list) => {
  // 待处理数量
  pendingCount.value = list.filter(item => item.status === '待处理').length
  // 已完成数量
  completedCount.value = list.filter(item => item.status === '已完成').length
}

// 加载我的报修数据
const loadMyRepairData = () => {
  // 清空旧数据，避免加载中显示旧数据
  tableData.value = []

  const params = {
    pageNum: pageNum.value,
    pageSize: pageSize.value,
    keyword: searchKey.value,
    status: statusFilter.value,
    userId: currentUserId.value // 仅查询当前用户的报修记录
  }

  axios.get(`${ctx}/repair/my`, { params })
      .then(response => {
        const res = response.data
        if (res.code === 200) {
          tableData.value = res.data?.records || []
          total.value = res.data?.total || 0
          // 计算统计数据
          calculateStats(tableData.value)
        } else {
          ElMessage.error(res.msg || '加载报修记录失败')
        }
      })
      .catch(err => {
        console.error('报修记录加载失败：', err)
        ElMessage.error('网络异常，请稍后重试')
        // 兜底：空数据
        tableData.value = []
        total.value = 0
      })
}

// 打开报修表单弹窗
const openRepairForm = () => {
  repairFormVisible.value = true
  // 重置表单
  resetRepairForm()
}

// 重置报修表单
const resetRepairForm = () => {
  if (repairFormRef.value) {
    repairFormRef.value.resetFields()
  }
  // 清空表单数据
  Object.keys(repairForm).forEach(key => {
    repairForm[key] = ''
  })
}

// 提交报修表单
const submitRepairForm = () => {
  if (!repairFormRef.value) return

  // 表单校验
  repairFormRef.value.validate((valid) => {
    if (!valid) {
      return ElMessage.warning('请完善表单必填信息')
    }

    submitLoading.value = true
    // 构造提交数据（包含当前用户ID，管理员可通过userId关联查看）
    const submitData = {
      userId: currentUserId.value, // 关联当前用户
      roomId: repairForm.roomId,
      type: repairForm.type,
      title: repairForm.title,
      description: repairForm.description,
      phone: repairForm.phone,
      remark: repairForm.remark,
      status: '待处理', // 新报修默认待处理
      repairTime: new Date().getTime() // 报修时间
    }

    // 提交到后端接口
    axios.post(`${ctx}/repair/save`, submitData)
        .then(response => {
          const res = response.data
          if (res.code === 200) {
            ElMessage.success('报修提交成功！管理员会尽快处理')
            repairFormVisible.value = false // 关闭弹窗
            loadMyRepairData() // 重新加载报修列表
          } else {
            ElMessage.error(res.msg || '报修提交失败')
          }
        })
        .catch(err => {
          console.error('报修提交失败：', err)
          ElMessage.error('网络异常，报修提交失败，请稍后重试')
        })
        .finally(() => {
          submitLoading.value = false // 关闭加载状态
        })
  })
}

// 搜索触发
const handleSearch = () => {
  pageNum.value = 1
  loadMyRepairData()
}

// 重置搜索
const resetSearch = () => {
  searchKey.value = ''
  statusFilter.value = ''
  pageNum.value = 1
  loadMyRepairData()
}

// 状态筛选
const handleStatusFilter = () => {
  pageNum.value = 1
  loadMyRepairData()
}

// 分页尺寸变化
const handleSizeChange = (val) => {
  pageSize.value = val
  loadMyRepairData()
}

// 当前页变化
const handleCurrentChange = (val) => {
  pageNum.value = val
  loadMyRepairData()
}

// 页面挂载加载数据
onMounted(() => {
  loadMyRepairData()
})
</script>

<style scoped>
/* 整体容器 */
.repair-user-container {
  padding: 0 24px 30px;
  background-color: #f5f7fa;
  min-height: calc(100vh - 60px);
}

/* 页面头部 */
.page-header {
  background: linear-gradient(135deg, #9f7aea 0%, #38b2ac 100%);
  border-radius: 12px;
  padding: 30px 24px;
  margin: 20px 0;
  color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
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

.add-repair-btn {
  background: #fff;
  color: #9f7aea;
  border: none;
}

.add-repair-btn:hover {
  background: #f8f9fa;
  color: #805ad5;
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

.stats-value.warning {
  color: #ed8936;
}

.stats-value.success {
  color: #48bb78;
}

.stats-divider {
  width: 1px;
  background: #e2e8f0;
  margin: 0 20px;
}

/* 报修列表 */
.repair-list-wrapper {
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

.repair-item {
  display: flex;
  padding: 16px 24px;
  border-bottom: 1px solid #f0f2f5;
  transition: background-color 0.2s;
}

.repair-item:hover {
  background-color: #f8fafc;
}

.repair-item:last-child {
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

/* 报修表单 */
.repair-form {
  margin-top: 10px;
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
  .repair-user-container {
    padding: 0 16px 20px;
  }

  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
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

  .repair-item {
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