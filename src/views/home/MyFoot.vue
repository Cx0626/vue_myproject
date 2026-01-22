<template>
  <div style="clear: both"></div>
  <footer class="my-footer-container">
    <div class="footer-content">
      <div class="copyright">
        © {{ new Date().getFullYear() }} {{ $MySystemName }} | 版权所有
      </div>
      <div class="footer-links">
        <el-link href="#" @click.prevent>使用条款</el-link>
        <el-link  href="#" @click.prevent>隐私政策</el-link>
        <el-link  href="#" @click.prevent>联系我们</el-link>
      </div>
    </div>
  </footer>
</template>

<script setup>
// 自动获取当前年份，无需额外逻辑
</script>

<style scoped>
.my-footer-container {
  background-color: #f5f7fa;
  border-top: 1px solid #e5e7eb;
  padding: 25px 0;
  margin-top: auto;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  text-align: center;
}

.copyright {
  color: #666;
  font-size: 14px;
  margin-bottom: 10px;
}

.footer-links {
  display: flex;
  justify-content: center;
  gap: 24px;
  font-size: 13px;
}

</style>