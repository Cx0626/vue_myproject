import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
    plugins: [vue()],
    server: {
        // 允许所有主机访问（包括局域网和远程）
        host: '0.0.0.0',
        // 可选：指定端口（默认是 5173）
        port: 5178,
        // 可选：如果端口被占用，自动切换到可用端口
        strictPort: false,
        // 可选：自动打开浏览器（仅本地生效）
        open: false
    }
})