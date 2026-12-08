// src/router/index.js — แผนที่ของเว็บ (สัปดาห์ 11 + 13)
import { nextTick } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import { user, authReady } from '../store.js';
import HomePage from '../pages/HomePage.vue';
import ProductsPage from '../pages/ProductsPage.vue';
import ProductDetailPage from '../pages/ProductDetailPage.vue';
import CartPage from '../pages/CartPage.vue';
import LoginPage from '../pages/LoginPage.vue';
import AdminPage from '../pages/AdminPage.vue';

const routes = [
  { path: '/', component: HomePage },
  { path: '/products', component: ProductsPage },
  { path: '/product/:id', component: ProductDetailPage }, // เส้นทางไดนามิก
  { path: '/cart', component: CartPage },
  { path: '/login', component: LoginPage },
  { path: '/admin', component: AdminPage, meta: { requiresLogin: true } }, // หน้าที่ล็อก
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// ยาม: ตรวจทุกครั้งก่อนเปลี่ยนหน้า
router.beforeEach(async (to) => {
  await authReady; // รอให้รู้ก่อนว่าล็อกอินค้างอยู่ไหม (กด F5 ที่ /admin จะไม่หลุด)
  if (to.meta.requiresLogin && !user.value) {
    return '/login';
  }
});

// หลังเปลี่ยนหน้า: ย้ายโฟกัสไปหัวข้อหลัก ให้ผู้ใช้ screen reader รู้ว่าอยู่หน้าใหม่แล้ว
router.afterEach(async (to, from) => {
  if (from.matched.length === 0) return; // ครั้งแรกที่เปิดเว็บ ไม่ต้องย้ายโฟกัส
  await nextTick();
  document.querySelector('main h1')?.focus();
});

export default router;
