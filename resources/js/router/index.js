import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/components/Login.vue'
import Register from '@/components/Register.vue'
import Product from '@/view/Product/Product.vue'
import { useAuthStore } from '@/stores/auth'
import homepage from '../view/homepage/homepage.vue'


const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { guest: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: { guest: true }
  },
  {
    path: '/',
    name: 'Home',
    component: homepage,
    meta: { requiresAuth: true }
  },

  {
    path: '/product',
    name: 'Product',
    component: Product,
    meta: { requiresAuth: true }
    
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/view/About/About.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('@/view/Contact/Contact.vue'),
    meta: { requiresAuth: true }
  }
]

const navigation=[
  {name:'Home',path:'/'},
  {name:'Product',path:'/product'},
  {name:'Login',path:'/login'},
  {name:'Register',path:'/register'}

]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    next('/login')
  } else if (to.meta.guest && auth.isLoggedIn) {
    next('/')
  } else {
    next()
  }
})

export default router