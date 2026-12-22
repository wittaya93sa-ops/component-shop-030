<!-- src/pages/HomePage.vue — หน้าแรก (สัปดาห์ 11) -->
<template>
  <section class="hero">
    <h1 tabindex="-1">ยินดีต้อนรับสู่ร้านค้าชุมชน โดยวิทยา</h1>
    <p class="lead">
      สินค้าทำมือจากวิสาหกิจชุมชนผู้สูงวัยในจังหวัดสุพรรณบุรี ทุกการสั่งซื้อช่วยสร้างรายได้ให้ผู้สูงอายุในชุมชน
    </p>
    <router-link class="btn btn-big" to="/products">ดูสินค้าทั้งหมด →</router-link>
  </section>

  <section class="info" aria-labelledby="how-title">
    <h2 id="how-title">สั่งซื้ออย่างไร</h2>
    <ol class="steps">
      <li>เลือกสินค้าในหน้า <router-link to="/products">สินค้า</router-link> แล้วกด "เพิ่มลงตะกร้า"</li>
      <li>ซื้อครบ {{ FREE_SHIP }} บาท ส่งฟรี ไม่ถึงคิดค่าส่ง {{ SHIPPING }} บาท</li>
      <li>ดูยอดที่ต้องจ่ายในหน้า <router-link to="/cart">ตะกร้า</router-link></li>
    </ol>
    <p v-if="!loading && !errorMsg" class="muted">ตอนนี้มีสินค้าในร้าน {{ products.length }} รายการ</p>
  </section>
</template>

<script setup>
import { products, loading, errorMsg, FREE_SHIP, SHIPPING } from '../store.js';
</script>

<style scoped>
.hero {
  padding: 1.5rem 0 1rem;
}
.lead {
  font-size: 1.15rem;
  max-width: 40rem;
}
.info {
  margin-top: 1.5rem;
}
.steps li {
  margin-bottom: 0.4rem;
}
</style>
