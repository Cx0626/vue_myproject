<template>
  <div class="container">
    <!-- 标题、新增按钮、搜索框组合 -->
    <div class="header">
      <h2>公告信息管理</h2>
      <div class="operate-group">
        <el-button icon="Plus" type="primary" @click="handleAdd">新增</el-button>
        <!-- 搜索组件：输入框 + 搜索按钮 -->
        <el-input
            v-model="searchKey"
            placeholder="请输入标题搜索"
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
    <el-table :data="tableData" border stripe style="width: 100%">
      <el-table-column label="公告编号" prop="id" width="100"></el-table-column>
      <el-table-column label="公告标题" prop="title" width="200"></el-table-column>
      <el-table-column label="公告内容" prop="content">
        <template #default="scope">
          <span class="content-wrapper">{{ scope.row.content }}</span>
        </template>
      </el-table-column>
      <el-table-column label="公告时间" prop="addtime" width="180"></el-table-column>
      <el-table-column label="公告备注" prop="intro" width="180"></el-table-column>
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
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="700px">
      <el-form :model="form" label-width="100px" class="form">
        <el-form-item label="公告标题" required>
          <el-input v-model="form.title" placeholder="请输入公告标题"></el-input>
        </el-form-item>
        <el-form-item label="公告内容" required>
          <el-input v-model="form.content" placeholder="请输入公告内容" type="textarea" :rows="6"></el-input>
        </el-form-item>
        <el-form-item label="公告时间" required>
          <el-date-picker
              v-model="form.addtime"
              type="datetime"
              placeholder="选择日期时间"
              value-format="YYYY-MM-DD HH:mm:ss"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="公告备注">
          <el-input v-model="form.intro" placeholder="请输入公告备注" type="textarea" :rows="3"></el-input>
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
import {onMounted, ref} from 'vue'
import {ElMessage, ElMessageBox} from 'element-plus'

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
const form = ref({
  id: null,
  title: '',
  content: '',
  addtime: '',
  intro: ''
})

// 加载数据（支持搜索+分页）
const loadData = () => {
  // 构建查询参数
  const params = {
    pageNum: pageNum.value,
    pageSize: pageSize.value,
    keyword: searchKey.value,
  }

  axios.get(`${ctx}/noticeinfo/page`, {params})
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
  dialogTitle.value = '新增公告'
  // 默认为当前时间
  const now = new Date()
  const formattedTime = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`

  form.value = {
    id: null,
    title: '',
    content: '',
    addtime: formattedTime,
    intro: ''
  }
  dialogVisible.value = true
}

// 编辑按钮
const handleEdit = (row) => {
  dialogTitle.value = '编辑公告'
  // 深拷贝避免直接修改表格数据
  form.value = JSON.parse(JSON.stringify(row))
  dialogVisible.value = true
}

// 提交表单（新增/编辑）
const submitForm = () => {
  // 基础校验
  if (!form.value.title) return ElMessage.warning('请输入公告标题')
  if (!form.value.content) return ElMessage.warning('请输入公告内容')
  if (!form.value.addtime) return ElMessage.warning('请选择公告时间')

  // 移除空值属性，避免不必要的参数传递
  const submitData = {...form.value}
  if (!submitData.intro) delete submitData.intro

  if (form.value.id) {
    // 编辑操作
    axios.post(`${ctx}/noticeinfo/update`, submitData)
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
    axios.post(`${ctx}/noticeinfo/save`, submitData)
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
  ElMessageBox.confirm('确定要删除这条公告吗？', '提示', {type: 'warning'})
      .then(() => {
        axios.get(`${ctx}/noticeinfo/delete/${id}`)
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

/* 公告内容过长显示省略号 */
.content-wrapper {
  display: inline-block;
  width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>