<!-- src/pages/CartPage.vue — หน้าตะกร้า (สัปดาห์ 11) ยอดเงินทุกตัวมาจาก computed ใน store.js -->
<template>
  <h1 tabindex="-1">ตะกร้าสินค้า</h1>

  <p v-if="itemCount === 0" class="state">ตะกร้ายังว่าง ลองเลือกสินค้าในหน้า <router-link to="/products">สินค้า</router-link></p>

  <template v-else>
    <ul class="cart-list">
      <li v-for="(item, index) in cart" :key="item.id + '-' + index">
        <span>{{ item.title }}</span>
        <span class="cart-price">{{ item.price }} บาท</span>
      </li>
    </ul>

    <dl class="totals">
      <div><dt>จำนวน</dt><dd>{{ itemCount }} ชิ้น</dd></div>
      <div><dt>ยอดรวม</dt><dd>{{ totalPrice }} บาท</dd></div>
      <div><dt>ค่าส่ง</dt><dd>{{ shippingFee }} บาท</dd></div>
      <div class="net"><dt>ยอดสุทธิ</dt><dd>{{ netTotal }} บาท</dd></div>
    </dl>
    <p v-if="remaining > 0">ซื้ออีก {{ remaining }} บาท ส่งฟรี!</p>
  </template>

  <p class="notice" role="status">{{ notice }}</p>

  <div class="cart-actions">
    <button type="button" class="btn" @click="router.push('/products')">← เลือกซื้อต่อ</button>
    <button type="button" class="btn-outline" :disabled="itemCount === 0" @click="clearCart">ล้างตะกร้า</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { cart, itemCount, totalPrice, shippingFee, netTotal, remaining, notice, clearCart } from '../store.js';

const router = useRouter();
</script>

<style scoped>
.cart-list {
  list-style: none;
  padding: 0;
  margin: 1rem 0;
  border: 1px solid var(--c-border);
  border-radius: var(--radius);
}
.cart-list li {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--c-border);
}
.cart-list li:last-child {
  border-bottom: 0;
}
.cart-price {
  white-space: nowrap;
  font-weight: 700;
}
.totals {
  margin: 0 0 0.5rem;
  max-width: 24rem;
}
.totals div {
  display: flex;
  justify-content: space-between;
  padding: 0.25rem 0;
}
.totals dd {
  margin: 0;
}
.totals .net {
  border-top: 2px solid var(--c-text);
  margin-top: 0.25rem;
  padding-top: 0.5rem;
  font-weight: 700;
  font-size: 1.2rem;
}
.notice {
  min-height: 1.5em;
  font-weight: 700;
  color: var(--c-primary);
}
.cart-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}
</style>
