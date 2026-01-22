<template>
  <div class="carousel-container">
    <!-- 轮播图组件：数据加载完成后显示 -->
    <el-carousel
        :interval="3000"
        arrow="hover"
        indicator-position="outside"
        class="custom-carousel"
        v-if="carouselList.length > 0"
    >
      <!-- 遍历轮播图数据：使用id作为唯一key -->
      <el-carousel-item v-for="item in carouselList" :key="item.id">
        <div class="carousel-item">
          <img
              :src="item.picurl"
              :alt="item.name"
              class="carousel-img"
              @error="handleImgError"
              loading="lazy"
          />
          <!-- 轮播图标题：底部渐变背景，提升可读性 -->
          <div class="carousel-caption" v-show="false">{{ item.name }}</div>
        </div>
      </el-carousel-item>
    </el-carousel>

    <!-- 加载中状态：数据请求中显示 -->


    <!-- 加载失败状态：请求失败后显示，支持刷新重试 -->
    <div class="error" v-if="loadError">
      <el-icon class="error-icon">
        <WarningFilled/>
      </el-icon>
      <p>轮播图加载失败，请刷新重试</p>
      <el-button type="primary" size="small" @click="fetchCarouselData">刷新</el-button>
    </div>
  </div>
</template>

<script setup>
// 导入Vue核心API
import {ref, onMounted} from 'vue';
// 导入Element Plus组件
import {ElCarousel, ElCarouselItem, ElIcon, ElButton} from 'element-plus';
// 导入Element Plus图标
import {WarningFilled} from '@element-plus/icons-vue';
// 导入axios用于接口请求
import axios from 'axios';

// 接口路径常量（读取环境变量，适配不同环境）
const ctx = import.meta.env.VITE_API_BASE_URL || '';

// 状态管理：轮播图数据列表
const carouselList = ref([]);
// 状态管理：加载失败标识
const loadError = ref(false);

/**
 * 图片加载失败处理函数
 * 当图片URL无效时，替换为兜底图片（确保为1920*400尺寸）
 */
const handleImgError = (e) => {
  e.target.src = 'http://www.javalm.cn/file/a1.jpeg';
};

/**
 * 轮播图数据请求函数
 * 调用后端 /carousel/list 接口查询所有轮播图数据
 */
const fetchCarouselData = async () => {
  // 重置状态：清除失败标识+清空旧数据
  loadError.value = false;
  carouselList.value = [];
  try {
    // 调用后端轮播图列表接口（GET请求）
    const response = await axios.get(`${ctx}/carousel/list`, {
      timeout: 5000 // 超时时间：5秒
    });

    // 解析响应数据（适配 CarouselResult 格式）
    const res = response.data;
    if (res.code === 200) {
      // 接口调用成功，获取轮播图列表（自动按id升序，后端已处理）
      carouselList.value = res.data || [];
      if (carouselList.value.length === 0) {
        console.warn('轮播图数据表为空，无数据可显示');
      }
    } else {
      // 接口返回错误信息
      console.error('轮播图数据查询失败：', res.msg);
      loadError.value = true;
    }
  } catch (error) {
    // 捕获请求异常：网络错误、超时等
    console.error('轮播图数据请求失败：', error);
    loadError.value = true;
  }
};

// 组件挂载时自动请求轮播图数据
onMounted(() => {
  fetchCarouselData();
});
</script>

<style scoped>
/* 外层容器：全屏宽度，无内边距 */
.carousel-container {
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  padding: 0;
}

/* 轮播图容器：固定400px高度（与图片高度一致），消除默认间隙 */
.custom-carousel {
  height: 340px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  padding: 0 !important; /* 覆盖Element Plus默认内边距 */
  line-height: 0; /* 消除inline元素基线间隙（解决底部空白核心） */
}

/* 轮播项容器：100%宽高，无间距 */
.carousel-item {
  position: relative;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
}

/* 核心样式：图片100%撑满容器，清晰无空白 */
.carousel-img {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important; /* 撑满容器，裁剪多余部分（保证清晰） */
  object-position: top left; /* 居中裁剪，保留核心内容 */
  display: block; /* 消除inline默认底部空白 */
  border: none;
  outline: none;
  image-rendering: pixelated; /* 优化低分辨率图片显示 */
}

/* 轮播图标题：底部渐变背景，紧贴图片底部 */
.carousel-caption {
  text-align: center;
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
  color: #fff;
  font-size: 18px;
  font-weight: 500;
  margin: 0;
  line-height: 1.5; /* 恢复文字行高，避免继承父容器line-height:0 */
}

/* 加载中状态样式：居中显示 */
.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 400px;
  color: #666;
  line-height: 1.5;
}

/* 加载失败状态样式：居中显示，带错误图标和刷新按钮 */
.error {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 400px;
  color: #666;
  line-height: 1.5;
}

.error-icon {
  font-size: 48px;
  color: #f56c6c;
  margin-bottom: 16px;
}

.error p {
  margin-bottom: 20px;
  font-size: 14px;
}

/* 穿透样式：消除轮播指示器默认间距 */
::v-deep(.el-carousel__indicators--outside) {
  margin-top: 10px !important;
  padding: 0;
}

/* 穿透样式：消除轮播项默认内边距/外边距 */
::v-deep(.el-carousel__item) {
  padding: 0 !important;
  margin: 0 !important;
}
</style>