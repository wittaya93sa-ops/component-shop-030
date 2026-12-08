<!-- src/pages/ProductDetailPage.vue — รายละเอียดสินค้า /product/:id (สัปดาห์ 11–12) -->
<template>
  <!-- ยังโหลดไม่เสร็จ อย่าเพิ่งบอกว่า "ไม่พบ" (สัปดาห์ 12) -->
  <p v-if="loading && !product" class="state" role="status">⏳ กำลังโหลดสินค้า…</p>

  <article v-else-if="product" class="detail">
    <img class="detail-img" :src="product.image || '/products/placeholder.svg'" :alt="product.title" width="400" height="300" />
    <div class="detail-body">
      <h1 tabindex="-1">{{ product.title }}</h1>
      <p class="detail-price">ราคา {{ product.price }} บาท</p>
      <p class="muted">รหัสสินค้า {{ product.id }}</p>
      <div class="detail-actions">
        <button type="button" class="btn btn-big" @click="buyNow">🛍️ ซื้อเลย</button>
        <button type="button" class="btn-outline" @click="addToCart(product)">เพิ่มลงตะกร้า</button>
      </div>
      <router-link to="/products">← กลับไปหน้าสินค้า</router-link>
    </div>
  </article>

  <section v-else class="state">
    <h1 tabindex="-1">ไม่พบสินค้ารหัส {{ route.params.id }}</h1>
    <router-link to="/products">← กลับไปหน้าสินค้า</router-link>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { products, loading, addToCart } from '../store.js';

const route = useRoute(); // อ่านข้อมูลเส้นทาง (params)
const router = useRouter(); // ตัวสั่งเปลี่ยนหน้า (push)

// URL ให้ id เป็นข้อความ "2" ต้องแปลงเป็นตัวเลขก่อนเทียบ
const product = computed(() => products.value.find((p) => p.id === Number(route.params.id)));

function buyNow() {
  addToCart(product.value);
  router.push('/cart');
}
</script>

<style scoped>
.detail {
  display: grid;
  gap: 1.25rem;
  padding-top: 1rem;
}
@media (min-width: 720px) {
  .detail {
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }
}
.detail-img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: var(--radius);
  background: var(--c-surface);
}
.detail-price {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--c-primary);
  margin: 0.25rem 0;
}
.detail-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin: 1rem 0;
}
</style>
