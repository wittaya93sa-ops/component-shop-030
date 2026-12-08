<!-- src/pages/ProductsPage.vue — หน้าสินค้า (สัปดาห์ 11–12)
     กรอบร้าน (Panel) + การ์ดสินค้า (ProductCard) + สรุปตะกร้าใน #footer -->
<template>
  <h1 tabindex="-1">สินค้าทั้งหมด</h1>

  <!-- 3 สถานะ: กำลังโหลด / พลาด / สำเร็จ (สัปดาห์ 12) -->
  <p v-if="loading && products.length === 0" class="state" role="status">⏳ กำลังโหลดสินค้า…</p>

  <div v-else-if="errorMsg" class="state state-error" role="alert">
    <p>❌ {{ errorMsg }}</p>
    <button type="button" class="btn" @click="loadProducts">ลองใหม่</button>
  </div>

  <Panel v-else>
    <template #header>🛍️ ร้านค้าชุมชน — สินค้าทำมือจากผู้สูงวัย</template>

    <p v-if="products.length === 0">ยังไม่มีสินค้าในร้าน</p>
    <div v-else class="grid">
      <ProductCard
        v-for="p in products"
        :key="p.id"
        :id="p.id"
        :title="p.title"
        :price="p.price"
        :image="p.image"
        @add="addToCart"
        @favorite="favCount++"
      />
    </div>

    <template #footer>
      <div class="summary">
        <p class="summary-line">
          🛒 ตะกร้า: <strong>{{ itemCount }}</strong> ชิ้น · ยอดรวม <strong>{{ totalPrice }}</strong> บาท
        </p>
        <p class="summary-line">ค่าส่ง {{ shippingFee }} บาท · ยอดสุทธิ <strong>{{ netTotal }}</strong> บาท</p>

        <label for="ship-progress" class="progress-label">ความคืบหน้าสู่ส่งฟรี {{ progress }}%</label>
        <progress id="ship-progress" max="100" :value="progress">{{ progress }}%</progress>
        <p v-if="remaining > 0" class="summary-line">ซื้ออีก {{ remaining }} บาท ส่งฟรี!</p>

        <p class="notice" role="status">{{ notice }}</p>
        <p class="muted">❤️ ถูกใจ: {{ favCount }}</p>

        <div class="summary-actions">
          <router-link class="btn" to="/cart">ไปที่ตะกร้า →</router-link>
          <button type="button" class="btn-outline" :disabled="itemCount === 0" @click="clearCart">ล้างตะกร้า</button>
        </div>
      </div>
    </template>
  </Panel>
</template>

<script setup>
import { ref } from 'vue';
import Panel from '../components/Panel.vue';
import ProductCard from '../components/ProductCard.vue';
import {
  products,
  loading,
  errorMsg,
  loadProducts,
  addToCart,
  clearCart,
  itemCount,
  totalPrice,
  shippingFee,
  netTotal,
  progress,
  remaining,
  notice,
} from '../store.js';

const favCount = ref(0); // ยอดถูกใจรวมจาก emit('favorite')
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}
.summary-line {
  margin: 0 0 0.35rem;
}
.progress-label {
  display: block;
  margin-top: 0.5rem;
  font-size: 0.95rem;
}
progress {
  width: 100%;
  height: 1rem;
  accent-color: var(--c-primary);
}
.notice {
  min-height: 1.5em;
  font-weight: 700;
  color: var(--c-primary);
  margin: 0.4rem 0;
}
.summary-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
}
</style>
