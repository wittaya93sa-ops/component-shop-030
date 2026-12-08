<!-- src/pages/AdminPage.vue — หลังบ้าน (สัปดาห์ 11–13)
     ด่าน 1 หน้าจอ: ซ่อนเมนูจากคนทั่วไป · ด่าน 2 route guard · ด่าน 3 RLS ในฐานข้อมูล (ด่านจริง) -->
<template>
  <h1 tabindex="-1">หลังบ้าน</h1>
  <p>จำนวนสินค้าในร้าน: <strong>{{ products.length }}</strong> รายการ</p>

  <!-- ===== เพิ่มสินค้า (Create) ===== -->
  <section class="admin-block" aria-labelledby="add-title">
    <h2 id="add-title">เพิ่มสินค้าใหม่</h2>
    <form class="form" @submit.prevent="submitProduct">
      <label for="new-title">ชื่อสินค้า</label>
      <input id="new-title" v-model.trim="newTitle" type="text" required />

      <label for="new-price">ราคา (บาท)</label>
      <input id="new-price" v-model.number="newPrice" type="number" min="0" step="1" inputmode="numeric" required />

      <label for="new-image">ลิงก์รูปภาพ (ไม่บังคับ)</label>
      <input id="new-image" v-model.trim="newImage" type="url" placeholder="https://…" />

      <button type="submit" class="btn" :disabled="saving">{{ saving ? 'กำลังบันทึก…' : 'บันทึกสินค้า' }}</button>
    </form>
    <p class="msg" role="status">{{ addMsg }}</p>
  </section>

  <!-- ===== จัดการสินค้า (Update / Delete) ===== -->
  <section class="admin-block" aria-labelledby="manage-title">
    <h2 id="manage-title">จัดการสินค้า</h2>
    <p class="msg" role="status">{{ actionMsg }}</p>
    <table class="admin-table">
      <caption>สินค้าทั้งหมด {{ products.length }} รายการ</caption>
      <thead>
        <tr>
          <th scope="col">สินค้า</th>
          <th scope="col">ราคา (บาท)</th>
          <th scope="col">จัดการ</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in products" :key="p.id">
          <td>{{ p.title }}</td>
          <td class="num">{{ p.price }}</td>
          <td>
            <div class="row-actions">
              <button type="button" class="btn-outline" :disabled="p.price < 10" :aria-label="'ลดราคา ' + p.title + ' 10 บาท'" @click="changePrice(p, -10)">−10</button>
              <button type="button" class="btn-outline" :aria-label="'เพิ่มราคา ' + p.title + ' 10 บาท'" @click="changePrice(p, 10)">+10</button>
              <button type="button" class="btn-danger" :aria-label="'ลบ ' + p.title" @click="removeProduct(p)">🗑️ ลบ</button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { products, addProduct, updatePrice, deleteProduct } from '../store.js';

// ---------- เพิ่มสินค้า ----------
const newTitle = ref('');
const newPrice = ref(null);
const newImage = ref('');
const saving = ref(false); // ปิดปุ่มระหว่างรอ กันได้สินค้าซ้ำ 2 แถว
const addMsg = ref('');

async function submitProduct() {
  saving.value = true;
  const title = newTitle.value;
  const err = await addProduct({ title, price: newPrice.value, image: newImage.value || null });
  saving.value = false;
  if (err) {
    addMsg.value = '❌ บันทึกไม่สำเร็จ: ' + err;
  } else {
    addMsg.value = `✅ เพิ่ม "${title}" แล้ว`;
    newTitle.value = '';
    newPrice.value = null;
    newImage.value = '';
  }
}

// ---------- แก้ราคา / ลบ ----------
const actionMsg = ref('');

async function changePrice(p, diff) {
  const price = p.price + diff;
  const err = await updatePrice(p.id, price);
  actionMsg.value = err ? '❌ แก้ไม่สำเร็จ: ' + err : `✅ ${p.title} ราคาใหม่ ${price} บาท`;
}

async function removeProduct(p) {
  // ถามยืนยันก่อนลบ ลบแล้วกู้คืนไม่ได้
  if (!confirm(`ลบ "${p.title}" ใช่ไหม? ลบแล้วกู้คืนไม่ได้`)) return;
  const err = await deleteProduct(p.id);
  actionMsg.value = err ? '❌ ลบไม่สำเร็จ: ' + err : `🗑️ ลบ ${p.title} แล้ว`;
}
</script>

<style scoped>
.admin-block {
  margin-top: 1.5rem;
  padding: 1rem;
  border: 1px solid var(--c-border);
  border-radius: var(--radius);
}
.admin-block h2 {
  margin-top: 0;
}
.msg {
  min-height: 1.5em;
  font-weight: 700;
}
.admin-table {
  width: 100%;
  border-collapse: collapse;
}
.admin-table caption {
  text-align: left;
  font-weight: 700;
  padding-bottom: 0.5rem;
}
.admin-table th,
.admin-table td {
  text-align: left;
  padding: 0.6rem 0.4rem;
  border-bottom: 1px solid var(--c-border);
  vertical-align: middle;
}
.admin-table .num {
  white-space: nowrap;
}
.row-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
</style>
