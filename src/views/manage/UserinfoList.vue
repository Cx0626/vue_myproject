<template>
  <div class="container">
    <!-- 标题、新增按钮、搜索框组合 -->
    <div class="header">
      <h2>用户信息管理</h2>
      <div class="operate-group">
        <el-button icon="Plus" type="primary" @click="handleAdd">新增</el-button>
        <!-- 搜索组件：输入框 + 搜索按钮 -->
        <el-input
            v-model="searchKey"
            placeholder="请输入姓名搜索"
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
      <el-table-column label="ID" prop="id" width="80"></el-table-column>
      <el-table-column label="姓名" prop="name"></el-table-column>
      <el-table-column label="电话" prop="phone"></el-table-column>
      <el-table-column label="邮箱" prop="email"></el-table-column>
      <el-table-column label="角色" prop="role"></el-table-column>
      <el-table-column label="年龄" prop="age"></el-table-column>
      <el-table-column label="性别" prop="sex"></el-table-column>
      <el-table-column label="头像" width="100">
        <template #default="scope">
          <el-image
              :src="scope.row.picurl"
              fit="cover"
              style="width: 40px; height: 40px; border-radius: 50%"
              preview-teleported
          >
            <template #error>
              <div class="image-error">无</div>
            </template>
          </el-image>
        </template>
      </el-table-column>
      <el-table-column label="备注" prop="intro" width="150"></el-table-column>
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
        <el-form-item label="姓名" required>
          <el-input v-model="form.name" placeholder="请输入姓名"></el-input>
        </el-form-item>
        <el-form-item label="电话" required>
          <el-input v-model="form.phone" placeholder="请输入电话号码"></el-input>
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="form.email" placeholder="请输入邮箱"></el-input>
        </el-form-item>
        <el-form-item label="角色" required>
          <el-select v-model="form.role" placeholder="请选择角色">
            <el-option label="管理员" value="管理员"></el-option>
            <el-option label="用户" value="用户"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="年龄">
          <el-input v-model="form.age" type="number" placeholder="请输入年龄"></el-input>
        </el-form-item>
        <el-form-item label="性别">
          <el-radio-group v-model="form.sex">
            <el-radio value="男">男</el-radio>
            <el-radio value="女">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="密码" :required="!form.id">
          <el-input v-model="form.password" type="password" placeholder="请输入密码"></el-input>
          <div class="form-hint" v-if="form.id">不修改密码可留空</div>
        </el-form-item>
        <el-form-item label="头像">
          <el-upload
              class="upload-demo"
              :action="ctx+'/uploadFile'"
              :on-success="handleUploadSuccess"
              :show-file-list="false"
              accept="image/*"
          >
            <el-button size="small" type="primary">上传头像</el-button>
          </el-upload>
          <el-image
              v-if="form.picurl"
              :src="form.picurl"
              fit="cover"
              style="width: 80px; height: 80px; margin-top: 10px; border-radius: 50%"
          />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.intro" placeholder="请输入备注信息" type="textarea" :rows="3"></el-input>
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
  name: '',
  phone: '',
  picurl: '',
  email: '',
  role: '',
  age: null,
  sex: '',
  password: '',
  intro: ''
})

// 加载数据（支持搜索+分页）
const loadData = () => {
  // 构建查询参数
  const params = {
    pageNum: pageNum.value,
    pageSize: pageSize.value,
    // 这里假设后端分页接口支持name参数用于搜索，实际请根据后端接口调整
    keyword:searchKey.value
  }

  axios.get(`${ctx}/userinfo/page`, { params })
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
  dialogTitle.value = '新增用户'
  form.value = {
    id: null,
    name: '',
    phone: '',
    picurl: '',
    email: '',
    role: '',
    age: null,
    sex: '',
    password: '',
    intro: ''
  }
  dialogVisible.value = true
}

// 编辑按钮
const handleEdit = (row) => {
  dialogTitle.value = '编辑用户'
  // 深拷贝避免直接修改表格数据
  form.value = JSON.parse(JSON.stringify(row))
  dialogVisible.value = true
}

// 头像上传成功回调
const handleUploadSuccess = (response) => {
  if (response.code === 200) {
    form.value.picurl = response.data // 假设上传接口返回图片URL
    ElMessage.success('上传成功')
  } else {
    ElMessage.error('上传失败：' + response.msg)
  }
}

// 提交表单（新增/编辑）
const submitForm = () => {
  // 基础校验
  if (!form.value.name) return ElMessage.warning('请输入姓名')
  if (!form.value.phone) return ElMessage.warning('请输入电话')
  if (!form.value.role) return ElMessage.warning('请选择角色')
  if (form.value.id === null && !form.value.password) return ElMessage.warning('请输入密码')

  // 移除空值属性，避免不必要的参数传递
  const submitData = { ...form.value }
  if (!submitData.password) delete submitData.password
  if (submitData.age === null) delete submitData.age

  if (form.value.id) {
    // 编辑操作
    axios.post(`${ctx}/userinfo/update`, submitData)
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
    axios.post(`${ctx}/userinfo/save`, submitData)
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
  ElMessageBox.confirm('确定要删除这条数据吗？', '提示', { type: 'warning' })
      .then(() => {
        axios.get(`${ctx}/userinfo/delete/${id}`)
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

.form-hint {
  color: #909399;
  font-size: 12px;
  margin-top: 5px;
}

/* 头像错误占位样式 */
.image-error {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #909399;
  font-size: 12px;
}
</style>