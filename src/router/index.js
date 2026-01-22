/***
 路由路径配置
 **/

import {createRouter, createWebHistory} from 'vue-router'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import AdminLayout from '../views/manage/AdminLayout.vue'
import UserLayout from '../views/home/UserLayout.vue'
// 新增404页面组件（建议创建对应的NotFound.vue）
import NotFound from '../views/NotFound.vue'

const routes = [
    {
        path: '/',
        redirect: '/index'
    },
    { //登陆路径
        path: '/login',
        name: 'Login',
        component: Login
    },
    {  //注册路径
        path: '/register',
        name: 'Register',
        component: Register
    },
    {
        path: '/index',
        name: 'Index',
        component: () => import('../views/home/Index.vue'),
    },

    {
        path: '/indexNotice',
        name: 'IndexNotice',
        component: () => import('../views/home/IndexNotice.vue'),
    },
    // 管理员路由（左侧导航）
    {
        path: '/admin',
        component: AdminLayout,
        meta: {role: '管理员'},
        children: [
            {
                path: 'dashboard',
                name: 'AdminDashboard',
                component: () => import('../views/manage/Dashboard.vue'),
                meta: {title: '仪表盘'}
            },
            {
                path: 'AdminCenter',
                name: 'AdminCenter',
                component: () => import('../views/manage/AdminCenter.vue'),
                meta: {title: '个人中心'}
            },
            {
                path: 'UserinfoList',
                name: 'UserinfoList',
                component: () => import('../views/manage/UserinfoList.vue'),
                meta: {title: '用户管理'}
            },
            {
                path: 'NoticeinfoList',
                name: 'NoticeinfoList',
                component: () => import('../views/manage/NoticeinfoList.vue'),
                meta: {title: '通知管理'}
            },
            {
                path: 'CarouselList',
                name: 'CarouselList',
                component: () => import('../views/manage/CarouselList.vue'),
                meta: {title: '轮播图管理'}
            },
            {
                path: 'PaymentList',
                name: 'PaymentList',
                component: () => import('../views/manage/PaymentList.vue'),
                meta: {title: '社区缴费信息管理'}

            },
            {
                path: 'RepairList',
                name: 'RepairList',
                component: () => import('../views/manage/RepairList.vue'),
                meta: {title: '社区报修信息管理'}

            },
            {
                path: 'RoomList',
                name: 'RoomList',
                component: () => import('../views/manage/RoomList.vue'),
                meta: {title: '房间管理'}

            },
            {
                path: 'CommunityList',
                name: 'CommunityList',
                component: () => import('../views/manage/CommunityList.vue'),
                meta: {title: '社区信息管理'}

            },
            {
                path: 'BuildingList',
                name: 'BuildingList',
                component: () => import('../views/manage/BuildingList.vue'),
                meta: {title: '楼栋信息管理'}

            },


        ]

    },
    // 普通用户路由（顶部导航）
    {
        path: '/user',
        component: UserLayout,
        meta: {role: '用户'},
        children: [
            {
                path: 'dashboard',
                name: 'UserDashboard',
                component: () => import('../views/home/Dashboard.vue'),
                meta: {title: '个人面板'}
            },
            {
                path: 'UserCenter',
                name: 'UserCenter',
                component: () => import('../views/home/UserCenter.vue'),
                meta: {title: '个人中心'}
            },
            {
                path: 'UserBuilding',
                name: 'UserBuilding',
                component: () => import('../views/home/UserBuilding.vue'),
                meta: {title: '楼栋信息'}
            },
            {
                path: 'UserPayment',
                name: 'UserPayment',
                component: () => import('../views/home/UserPayment.vue'),
                meta: {title: '缴费信息'}
            },
            {
                path: 'UserRepair',
                name: 'UserRepair',
                component: () => import('../views/home/UserRepair.vue'),
                meta: {title: '报修信息'}
            },

        ]
    },
    // 404路由优化
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: NotFound,
        meta: {title: '页面不存在'}
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

// 路由守卫（修复无限重定向问题）
router.beforeEach((to, from, next) => {
    const isLogin = sessionStorage.getItem('token')
    const userRole = sessionStorage.getItem('loginRole') // 确保值为'admin'或'user'

    // 1. 未登录状态：只能访问登录页
    if (!isLogin) {
        // 未登陆页面放行
        if (to.name === 'Login' || to.name === 'Register' || to.name === 'Index' || to.name === 'IndexNotice') {
            next() // 允许访问登录页
        } else {
            next('/login') // 其他页面重定向到登录页
        }
        return
    }

    // 2. 已登录状态：不能访问登录页
    if (to.name === 'Login') {
        const target = userRole == '管理员' ? '/admin/dashboard' : '/user/dashboard'
        next(target)
        return
    }

    // 3. 权限校验：仅对有role元信息的路由进行校验
    const requiredRole = to.matched[0]?.meta?.role
    if (requiredRole) {
        // 角色不匹配时重定向到对应角色的首页
        if (requiredRole !== userRole) {
            const target = userRole == '管理员' ? '/admin/dashboard' : '/user/dashboard'
            // 关键判断：避免重定向到当前页面导致循环
            if (to.path !== target) {
                next(target)
                return
            }
        }
    }

    // 4. 所有校验通过，正常跳转
    next()
})

export default router