import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'
import CategoryList from '../pages/CategoryList.vue'
import ProductPage from '../pages/ProductPage.vue'
import Product from '../pages/ProductDetail.vue'
import Order from '../pages/Order .vue'

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/category' },
  { path: '/category', name: 'CategoryList', component: CategoryList },
  { path: '/category/:categoryId', name: 'ProductPage', component: ProductPage },
  { path: '/product/:productId', name: 'product', component: Product },
  { path: '/order', name: 'order', component: Order },
  { path: '/:pathMatch(.*)*', redirect: '/category' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
