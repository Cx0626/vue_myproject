/***
   axios请求配置
 **/
// src/utils/request.js
import axios from 'axios'
import {ElMessage} from 'element-plus' // 假设使用 Element Plus 提示，可替换为其他 UI 库

// 注意：路径末尾不要加斜杠，后续接口路径会自动拼接
axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL // 替换为你的后端接口父路径
// 可选：配置请求超时时间（毫秒）
axios.defaults.timeout = 5000

// 创建 axios 实例
const request = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL, // 从环境变量获取基础地址
    timeout: 5000, // 请求超时时间（毫秒）
    headers: {
        'Content-Type': 'application/json;charset=utf-8'
    }
})

// 请求拦截器
request.interceptors.request.use(
    (config) => {
        // 可在此处添加请求头，如 Token
        const token = sessionStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        // 请求错误处理
        ElMessage.error('请求配置错误')
        return Promise.reject(error)
    }
)

// 响应拦截器
request.interceptors.response.use(
    (response) => {
        const res = response.data

        // 根据后端接口规范处理响应
        // 示例：假设成功状态码为 200
        if (res.code !== 200) {
            // 错误提示（如权限不足、参数错误等）
            ElMessage.error(res.msg || '接口请求失败')
            return Promise.reject(res)
        }
        return res // 只返回接口数据部分
    },
    (error) => {
        // 网络错误处理
        let message = '网络请求失败'
        if (error.response) {
            // 服务器返回错误状态码
            switch (error.response.status) {
                case 401:
                    message = '未授权，请重新登录'
                    // 可在此处添加跳转到登录页逻辑
                    break
                case 403:
                    message = '权限不足'
                    break
                case 404:
                    message = '接口不存在'
                    break
                case 500:
                    message = '服务器内部错误'
                    break
                default:
                    message = `请求错误：${error.response.status}`
            }
        } else if (error.request) {
            // 请求已发送但无响应
            message = '请求超时，请重试'
        }
        ElMessage.error(message)
        return Promise.reject(error)
    }
)

// 封装常用请求方法
export const http = {
    get(url, params = {}) {
        return request.get(url, {params})
    },
    post(url, data = {}) {
        return request.post(url, data)
    },
    put(url, data = {}) {
        return request.put(url, data)
    },
    delete(url, params = {}) {
        return request.delete(url, {params})
    }
}

export default request