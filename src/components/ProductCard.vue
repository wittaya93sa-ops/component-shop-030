<!-- src/components/ProductCard.vue — การ์ดสินค้า 1 ชิ้น (สัปดาห์ 10–11)
     props ลงล่าง (ข้อมูลสินค้า) · emit ขึ้นบน (กดเพิ่มลงตะกร้า / ถูกใจ) -->
<template>
  <article class="card">
    <img class="card-img" :src="props.image || '/products/placeholder.svg'" :alt="props.title" width="400" height="300" loading="lazy" />
    <div class="card-body">
      <h3 class="card-title">{{ props.title }}</h3>
      <p class="card-price">{{ props.price }} บาท</p>
      <router-link class="card-link" :to="'/product/' + props.id">
        ดูรายละเอียด<span class="sr-only"> {{ props.title }}</span>
      </router-link>
      <div class="card-actions">
        <button type="button" class="btn" @click="emit('add', { id: props.id, title: props.title, price: props.price, image: props.image })">
          🛒 เพิ่มลงตะกร้า
        </button>
        <button type="button" class="btn-outline" :aria-label="'ถูกใจ ' + props.title" @click="emit('favorite', props.title)">❤️</button>
      </div>
    </div>
  </article>
</template>

<script setup>
// props รัดกุม: ระบุชนิด + required / default (สัปดาห์ 10)
const props = defineProps({
  id: { type: Number, required: true },
  title: { type: String, required: true },
  price: { type: Number, default: 0 },
  image: { type: String, default: '' },
});

const emit = defineEmits(['add', 'favorite']);
</script>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  background: var(--c-bg);
  border: 1px solid var(--c-border);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
}
.card-img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background: var(--c-surface);
}
.card-body {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 0.9rem 1rem 1rem;
  flex: 1;
}
.card-title {
  margin: 0;
  font-size: 1.15rem;
}
.card-price {
  margin: 0;
  font-weight: 700;
  color: var(--c-primary);
  font-size: 1.2rem;
}
.card-link {
  align-self: flex-start;
}
.card-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: 0.4rem;
}
.card-actions .btn {
  flex: 1;
}
</style>
