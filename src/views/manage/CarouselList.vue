<template>
  <div class="container">
    <!-- 标题、新增按钮、搜索框组合 -->
    <div class="header">
      <h2>社区信息管理</h2>
      <div class="operate-group">
        <el-button icon="Plus" type="primary" @click="handleAdd">新增</el-button>
        <!-- 搜索组件：输入框 + 搜索按钮 -->
        <el-input
            v-model="searchKey"
            placeholder="请输入社区名称搜索"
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
      <el-table-column label="社区名称" prop="name"></el-table-column>
      <el-table-column label="社区图片" width="120">
        <template #default="scope">
          <el-image
              :src="scope.row.picurl"
              fit="cover"
              style="width: 60px; height: 40px; border-radius: 4px"
              preview-teleported
          >
            <template #error>
              <div class="image-error">无</div>
            </template>
          </el-image>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" prop="addtime"></el-table-column>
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
        <el-form-item label="社区名称" required>
          <el-input v-model="form.name" placeholder="请输入社区名称"></el-input>
        </el-form-item>
        <el-form-item label="社区图片">
          <el-upload
              class="upload-demo"
              :action="ctx+'/uploadFile'"
              :on-success="handleUploadSuccess"
              :show-file-list="false"
              accept="image/*"
          >
            <el-button size="small" type="primary">上传图片</el-button>
          </el-upload>
          <el-image
              v-if="form.picurl"
              :src="form.picurl"
              fit="cover"
              style="width: 200px; height: 120px; margin-top: 10px; border-radius: 4px"
          />
        </el-form-item>
        <el-form-item label="创建时间" disabled>
          <el-input v-model="form.addtime" placeholder="系统自动生成"></el-input>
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
  picurl: '',
  addtime: ''
})

// 加载数据（支持搜索+分页）
const loadData = () => {
  // 构建查询参数
  const params = {
    pageNum: pageNum.value,
    pageSize: pageSize.value,
    keyword: searchKey.value
  }

  axios.get(`${ctx}/community/page`, { params })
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
  dialogTitle.value = '新增社区'
  form.value = {
    id: null,
    name: '',
    picurl: '',
    addtime: ''
  }
  dialogVisible.value = true
}

// 编辑按钮
const handleEdit = (row) => {
  dialogTitle.value = '编辑社区'
  // 深拷贝避免直接修改表格数据
  form.value = JSON.parse(JSON.stringify(row))
  dialogVisible.value = true
}

// 图片上传成功回调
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
  if (!form.value.name) return ElMessage.warning('请输入社区名称')

  const submitData = { ...form.value }

  if (form.value.id) {
    // 编辑操作
    axios.post(`${ctx}/community/update`, submitData)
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
    axios.post(`${ctx}/community/save`, submitData)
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
        axios.get(`${ctx}/community/delete/${id}`)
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

/* 图片错误占位样式 */
.image-error {
  width: 60px;
  height: 40px;
  border-radius: 4px;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #909399;
  font-size: 12px;
}
</style>