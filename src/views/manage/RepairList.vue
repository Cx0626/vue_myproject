<template>
  <div class="container">
    <!-- 标题、新增按钮、搜索框组合 -->
    <div class="header">
      <h2>报修信息管理</h2>
      <div class="operate-group">
        <el-button icon="Plus" type="primary" @click="handleAdd">新增报修</el-button>
        <!-- 搜索组件：输入框 + 搜索按钮 -->
        <el-input
            v-model="searchKey"
            placeholder="请输入用户编号搜索"
            class="search-input"
            @keyup.enter="handleSearch"
        >
          <template #append>
            <el-button icon="Search" @click="handleSearch">搜索</el-button>
          </template>
        </el-input>
      </div>
    </div>

    <!-- 表格展示 -->
    <el-table :data="tableData" stripe style="width: 100%">
      <el-table-column label="报修编号" prop="id" width="100"></el-table-column>
      <el-table-column label="用户编号" prop="user_id"></el-table-column>
      <el-table-column label="房间编号" prop="room_id"></el-table-column>
      <el-table-column label="报修类型" prop="type"></el-table-column>
      <el-table-column label="处理状态" prop="status">
        <template #default="scope">
          <el-tag :type="statusTypeMap[scope.row.status]">{{ scope.row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="报修内容" prop="content" width="200"></el-table-column>
      <el-table-column label="创建时间" prop="create_time">
        <template #default="scope">
          {{ formatDateTime(scope.row.create_time) }}
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="scope">
          <el-button size="small" icon="Edit" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button size="small" icon="Delete" type="danger" @click="handleDelete(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页组件 -->
    <div class="pagination">
      <el-pagination
          v-model:current-page="pageNum"
          v-model:page-size="pageSize"
          :page-sizes="[5, 10, 20]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
      />
    </div>

    <!-- 新增/编辑弹窗 -->
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="600px">
      <el-form :model="form" label-width="100px" class="form">
        <el-form-item label="用户编号" required>
          <el-input v-model="form.user_id" type="number" placeholder="请输入用户编号"></el-input>
        </el-form-item>
        <el-form-item label="房间编号" required>
          <el-input v-model="form.room_id" type="number" placeholder="请输入房间编号"></el-input>
        </el-form-item>
        <el-form-item label="报修类型" required>
          <el-select v-model="form.type" placeholder="请选择报修类型">
            <el-option label="水电维修" value="水电维修"></el-option>
            <el-option label="家电维修" value="家电维修"></el-option>
            <el-option label="管道维修" value="管道维修"></el-option>
            <el-option label="其他维修" value="其他维修"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="处理状态" required>
          <el-select v-model="form.status" placeholder="请选择处理状态">
            <el-option label="未处理" value="未处理"></el-option>
            <el-option label="处理中" value="处理中"></el-option>
            <el-option label="已完成" value="已完成"></el-option>
            <el-option label="已取消" value="已取消"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="报修内容" required>
          <el-input v-model="form.content" placeholder="请输入报修详细内容" type="textarea" :rows="4"></el-input>
        </el-form-item>
        <el-form-item label="创建时间" v-if="form.create_time">
          <el-input :value="formatDateTime(form.create_time)" disabled></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import axios from 'axios'
import { onMounted, ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 接口路径常量
const ctx = import.meta.env.VITE_API_BASE_URL;

// 表格数据与分页
const tableData = ref([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)

// 搜索相关：搜索关键词
const searchKey = ref('')

// 弹窗相关
const dialogVisible = ref(false)
const dialogTitle = ref('')
const form = reactive({
  id: null,
  user_id: null,
  room_id: null,
  type: '',
  status: '',
  content: '',
  create_time: null
})

// 状态标签样式映射
const statusTypeMap = {
  '未处理': 'warning',
  '处理中': 'info',
  '已完成': 'success',
  '已取消': 'danger'
}

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return ''
  // 处理字符串类型的日期时间
  if (typeof dateTime === 'string') {
    return dateTime.replace('T', ' ')
  }
  // 处理Date对象类型的日期时间
  return dateTime.toLocaleString()
}

// 加载数据（支持搜索+分页）
const loadData = () => {
  // 构建查询参数
  const params = {
    pageNum: pageNum.value,
    pageSize: pageSize.value,
    keyword: searchKey.value
  }

  axios.get(`${ctx}/repair/page`, { params })
      .then(response => {
        const res = response.data
        if (res.code === 200) {
          tableData.value = res.data.records
          total.value = res.data.total
        } else {
          ElMessage.error(res.msg || '加载数据失败')
        }
      })
      .catch(err => {
        ElMessage.error('加载数据失败：' + err.message)
      })
}

// 搜索按钮触发
const handleSearch = () => {
  pageNum.value = 1 // 搜索时重置到第一页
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

// 新增按钮
const handleAdd = () => {
  dialogTitle.value = '新增报修'
  // 重置表单
  Object.keys(form).forEach(key => {
    form[key] = key === 'status' ? '未处理' : null
  })
  dialogVisible.value = true
}

// 编辑按钮
const handleEdit = (row) => {
  dialogTitle.value = '编辑报修'
  // 深拷贝数据到表单
  Object.assign(form, JSON.parse(JSON.stringify(row)))
  dialogVisible.value = true
}

// 提交表单（新增/编辑）
const submitForm = () => {
  // 基础校验
  if (!form.user_id) return ElMessage.warning('请输入用户编号')
  if (!form.room_id) return ElMessage.warning('请输入房间编号')
  if (!form.type) return ElMessage.warning('请选择报修类型')
  if (!form.status) return ElMessage.warning('请选择处理状态')
  if (!form.content) return ElMessage.warning('请输入报修内容')

  // 移除空值属性
  const submitData = { ...form }

  if (form.id) {
    // 编辑操作
    axios.post(`${ctx}/repair/update`, submitData)
        .then(res => {
          if (res.data.code === 200) {
            ElMessage.success('修改成功')
            dialogVisible.value = false
            loadData()
          } else {
            ElMessage.error(res.data.msg || '修改失败')
          }
        })
        .catch(err => {
          ElMessage.error('修改失败：' + err.message)
        })
  } else {
    // 新增操作
    // 新增时不需要传递id和create_time，由后端生成
    delete submitData.id
    delete submitData.create_time

    axios.post(`${ctx}/repair/save`, submitData)
        .then(res => {
          if (res.data.code === 200) {
            ElMessage.success('新增成功')
            dialogVisible.value = false
            loadData()
          } else {
            ElMessage.error(res.data.msg || '新增失败')
          }
        })
        .catch(err => {
          ElMessage.error('新增失败：' + err.message)
        })
  }
}

// 删除操作
const handleDelete = (id) => {
  ElMessageBox.confirm('确定要删除这条报修记录吗？', '提示', { type: 'warning' })
      .then(() => {
        axios.get(`${ctx}/repair/delete/${id}`)
            .then(res => {
              if (res.data.code === 200) {
                ElMessage.success('删除成功')
                loadData()
              } else {
                ElMessage.error(res.data.msg || '删除失败')
              }
            })
            .catch(err => {
              ElMessage.error('删除失败：' + err.message)
            })
      })
      .catch(() => ElMessage.info('已取消删除'))
}

// 页面挂载加载数据
onMounted(() => loadData())
</script>

<style scoped>
.container {
  padding: 10px 20px;
}

/* 标题与操作按钮区域布局 */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

/* 新增按钮与搜索框横向排列 */
.operate-group {
  display: flex;
  gap: 16px; /* 按钮与搜索框间距 */
  align-items: center;
}

/* 搜索框宽度 */
.search-input {
  width: 240px;
}

/* 分页区域对齐 */
.pagination {
  margin-top: 20px;
  text-align: right;
}

/* 表单样式 */
.form {
  margin-top: 10px;
}
</style>