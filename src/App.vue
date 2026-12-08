<!-- src/App.vue — โครงทุกหน้า: เมนู + ช่องแสดงหน้า (router-view) -->
<template>
  <a class="skip-link" href="#main" @click.prevent="skipToMain">ข้ามไปยังเนื้อหาหลัก</a>

  <header class="site-header">
    <div class="container header-inner">
      <p class="brand">🛍️ ร้านค้าชุมชน Suphan-Able</p>
      <nav aria-label="เมนูหลัก" class="menu">
        <router-link to="/">หน้าแรก</router-link>
        <router-link to="/products">สินค้า</router-link>
        <router-link to="/cart">ตะกร้า ({{ itemCount }})</router-link>
        <router-link v-if="user" to="/admin">หลังบ้าน</router-link>
        <router-link v-if="!user" to="/login">เข้าสู่ระบบ</router-link>
        <span v-else class="who">
          <span class="who-email">👤 {{ user.email }}</span>
          <button type="button" class="btn-outline" @click="onSignOut">ออกจากระบบ</button>
        </span>
      </nav>
    </div>
  </header>

  <!-- ข้อความจาก Realtime: วางกล่องไว้ตลอด เปลี่ยนแค่ข้อความ screen reader จึงอ่านออกเสียง -->
  <p class="live-msg container" role="status" aria-live="polite">{{ liveMsg }}</p>

  <main id="main" class="container" tabindex="-1">
    <router-view />
  </main>

  <footer class="site-footer">
    <div class="container">
      <p>ร้านค้าชุมชน Suphan-Able · สินค้าทำมือจากวิสาหกิจชุมชนผู้สูงวัย จังหวัดสุพรรณบุรี</p>
      <p>โปรเจกต์ตัวอย่าง component-shop · 306-14-01 การพัฒนาเว็บแอปพลิเคชัน</p>
    </div>
  </footer>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { itemCount, liveMsg, user, loadProducts, startRealtime, stopRealtime, signOut } from './store.js';

const router = useRouter();

// โหลดสินค้าครั้งเดียวตอนเปิดแอป + เริ่มฟัง Realtime (App.vue อยู่ตลอดทุกหน้า)
onMounted(() => {
  loadProducts();
  startRealtime();
});

onUnmounted(() => {
  stopRealtime();
});

async function onSignOut() {
  await signOut();
  router.push('/');
}

// ลิงก์ข้ามเนื้อหา: ย้ายโฟกัสไปที่ main โดยไม่เปลี่ยน URL
function skipToMain() {
  document.getElementById('main')?.focus();
}
</script>
