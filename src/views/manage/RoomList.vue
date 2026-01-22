<template>
  <div class="container">
    <!-- 标题、新增按钮、筛选+搜索组合 -->
    <div class="header">
      <h2>房间信息管理</h2>
      <div class="operate-group">
        <el-button icon="Plus" type="primary" @click="handleAdd">新增</el-button>

        <!-- 筛选栏：楼栋ID + 是否入住 + 搜索 + 重置 -->
        <div class="filter-group">
          <!-- 楼栋ID筛选 -->
          <el-input
              v-model="filterForm.buildingId"
              type="number"
              placeholder="请输入楼栋ID筛选"
              class="filter-item"
              clearable
          ></el-input>

          <!-- 是否入住筛选 -->
          <el-select
              v-model="filterForm.isCheckIn"
              placeholder="是否入住"
              class="filter-item"
              style="width: 140px"
              clearable
          >
            <el-option label="已入住" :value="true"></el-option>
            <el-option label="未入住" :value="false"></el-option>
          </el-select>

          <!-- 搜索按钮（绑定点击事件） -->
          <el-button icon="Search" type="primary" @click="handleSearch">查询</el-button>
          <!-- 重置筛选按钮 -->
          <el-button icon="Refresh" @click="handleReset">重置</el-button>
        </div>

        <!-- 房间号搜索框（保留原有） -->
        <el-input
            v-model="searchKey"
            placeholder="请输入房间号搜索"
            class="search-input"
            @keyup.enter="handleSearch"
            clearable
        >
          <template #append>
            <el-button icon="Search" @click="handleSearch">搜索</el-button>
          </template>
        </el-input>
      </div>
    </div>

    <!-- 表格展示（确保data绑定正确） -->
    <el-table :data="tableData" stripe style="width: 100%">
      <el-table-column label="ID" prop="id" width="80"></el-table-column>
      <el-table-column label="房间号" prop="room_num"></el-table-column>
      <el-table-column label="房间面积" prop="area"></el-table-column>
      <el-table-column label="所属楼栋ID" prop="building_id"></el-table-column>
      <!-- 新增是否入住列 -->
      <el-table-column label="是否入住" prop="is_check_in">
        <template #default="scope">
          <el-tag :type="scope.row.is_check_in ? 'success' : 'info'">
            {{ scope.row.is_check_in ? '已入住' : '未入住' }}
          </el-tag>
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
        <el-form-item label="房间号" required>
          <el-input v-model="form.room_num" placeholder="请输入房间号"></el-input>
        </el-form-item>
        <el-form-item label="房间面积" required>
          <el-input v-model="form.area" type="number" step="0.01" placeholder="请输入房间面积"></el-input>
        </el-form-item>
        <el-form-item label="所属楼栋ID" required>
          <el-input v-model="form.building_id" type="number" placeholder="请输入所属楼栋ID"></el-input>
        </el-form-item>
        <el-form-item label="是否入住">
          <el-switch
              v-model="form.is_check_in"
              active-text="已入住"
              inactive-text="未入住"
              :active-value="true"
              :inactive-value="false"
          ></el-switch>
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

// 接口路径常量（确认你的环境变量配置正确）
const ctx = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8088';
console.log('接口基础路径：', ctx); // 调试用，查看实际接口路径

// 表格数据与分页（核心响应式变量）
const tableData = ref([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)

// 搜索相关：房间号关键词
const searchKey = ref('')

// 筛选表单：楼栋ID + 是否入住
const filterForm = ref({
  buildingId: '', // 楼栋ID筛选值（字符串，提交时转数字）
  isCheckIn: ''   // 是否入住筛选值：true/false（布尔）
})

// 弹窗相关
const dialogVisible = ref(false)
const dialogTitle = ref('')
const form = ref({
  id: null,
  room_num: '',
  area: null,
  building_id: null,
  is_check_in: false // 新增是否入住字段，默认未入住
})

// 加载数据（核心修复：精准解析响应数据）
const loadData = () => {
  // 构建查询参数：处理空值、类型转换
  const params = {
    pageNum: pageNum.value,
    pageSize: pageSize.value,
    keyword: searchKey.value.trim() || undefined,          // 空值不传
    buildingId: filterForm.value.buildingId ? Number(filterForm.value.buildingId) : undefined, // 转数字
    isCheckIn: filterForm.value.isCheckIn !== '' ? filterForm.value.isCheckIn : undefined    // 空值不传
  }

  console.log('请求参数：', params); // 调试用，查看最终传递的参数

  axios.get(`${ctx}/room/page`, {
    params,
    // 超时设置，避免无响应
    timeout: 5000
  })
      .then(response => {
        const res = response.data
        console.log('接口响应：', res); // 调试用，查看后端返回数据

        // 关键修复：精准解析响应数据，去掉多余可选链，确保赋值成功
        if (res.code === 200 && res.data) {
          // 直接赋值records数组，确保表格能拿到数据
          tableData.value = res.data.records || [];
          // 赋值总条数，确保分页组件正常显示
          total.value = res.data.total || 0;
          // 调试：确认赋值结果
          console.log('表格数据赋值结果：', tableData.value);
          console.log('总条数赋值结果：', total.value);
        } else {
          ElMessage.error(res.msg || '加载数据失败')
          // 异常时清空表格，避免数据残留
          tableData.value = [];
          total.value = 0;
        }
      })
      .catch(err => {
        console.error('请求失败详情：', err); // 调试用，查看错误详情
        ElMessage.error('加载数据失败：' + (err.message || '网络异常'))
        // 异常时清空表格
        tableData.value = [];
        total.value = 0;
      })
}

// 搜索/筛选按钮触发
const handleSearch = () => {
  console.log('查询按钮已点击，开始加载数据'); // 调试用，确认方法被触发
  pageNum.value = 1 // 筛选/搜索时重置到第一页
  loadData()
}

// 重置筛选条件
const handleReset = () => {
  filterForm.value = {
    buildingId: '',
    isCheckIn: ''
  }
  searchKey.value = '' // 同时清空房间号搜索
  pageNum.value = 1
  loadData()
  ElMessage.info('筛选条件已重置')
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
  dialogTitle.value = '新增房间'
  form.value = {
    id: null,
    room_num: '',
    area: null,
    building_id: null,
    is_check_in: false // 新增默认值：未入住
  }
  dialogVisible.value = true
}

// 编辑按钮
const handleEdit = (row) => {
  dialogTitle.value = '编辑房间'
  // 深拷贝避免直接修改表格数据
  form.value = JSON.parse(JSON.stringify(row))
  dialogVisible.value = true
}

// 提交表单（新增/编辑）
const submitForm = () => {
  // 基础校验
  if (!form.value.room_num) return ElMessage.warning('请输入房间号')
  if (form.value.area === null || form.value.area <= 0) return ElMessage.warning('请输入有效的房间面积')
  if (form.value.building_id === null || form.value.building_id <= 0) return ElMessage.warning('请输入有效的楼栋ID')

  const submitData = {...form.value}

  if (form.value.id) {
    // 编辑操作
    axios.post(`${ctx}/room/update`, submitData)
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
    axios.post(`${ctx}/room/save`, submitData)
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
  ElMessageBox.confirm('确定要删除这条房间数据吗？', '提示', {type: 'warning'})
      .then(() => {
        axios.get(`${ctx}/room/delete/${id}`)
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
onMounted(() => {
  console.log('页面挂载完成，首次加载数据'); // 调试用
  loadData()
})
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
  flex-wrap: wrap; /* 适配小屏幕换行 */
  gap: 16px;
}

/* 新增按钮与筛选/搜索框横向排列 */
.operate-group {
  display: flex;
  gap: 16px; /* 按钮与筛选栏间距 */
  align-items: center;
  flex-wrap: wrap; /* 适配小屏幕换行 */
}

/* 筛选栏样式 */
.filter-group {
  display: flex;
  gap: 12px;
  align-items: center;
}

/* 筛选项通用样式 */
.filter-item {
  width: 180px;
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