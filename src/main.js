import {createApp} from 'vue'
import App from './App.vue'

// 引入全局样式
import "./style.css"


// 引入 Element Plus 及样式
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// 引入 Element Plus 国际化
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'

// 引入并注册所有图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const app = createApp(App)

// 定义全局系统名称
app.config.globalProperties.$MySystemName = "智慧社区管理系统";

// 注册图标组件
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}

// 挂载 Element Plus 时配置中文
app.use(ElementPlus, {
    locale: zhCn
})


/***************配置axios开始***************/
import request from "./utils/request.js";
app.config.globalProperties.$axios = request  // 全局挂载
/***************配置axios结束***************/


/*#################配置路由路径开始####################*/
// 引入router.js文件
import router from './router/index.js'
app.use(router)
/*#################配置路由路径结束####################*/


app.mount('#app')
