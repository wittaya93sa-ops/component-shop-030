<!-- src/pages/LoginPage.vue — เข้าสู่ระบบผู้ดูแล (สัปดาห์ 13)
     บัญชีผู้ดูแลสร้างจากหลังบ้าน Supabase เท่านั้น (ปิดการสมัครเองไว้) -->
<template>
  <h1 tabindex="-1">เข้าสู่ระบบผู้ดูแล</h1>

  <div v-if="user" class="state">
    <p>เข้าสู่ระบบแล้วในชื่อ {{ user.email }}</p>
    <router-link class="btn" to="/admin">ไปหน้าหลังบ้าน →</router-link>
  </div>

  <form v-else class="form" @submit.prevent="onSubmit">
    <label for="email">อีเมล</label>
    <input id="email" v-model.trim="email" type="email" autocomplete="username" required />

    <label for="password">รหัสผ่าน</label>
    <div class="pw-row">
      <input id="password" v-model="password" :type="showPw ? 'text' : 'password'" autocomplete="current-password" required />
      <!-- type="button" กันไม่ให้กดแล้วฟอร์มถูกส่ง -->
      <button type="button" class="btn-outline" :aria-pressed="showPw" @click="showPw = !showPw">
        {{ showPw ? 'ซ่อนรหัส' : 'แสดงรหัส' }}
      </button>
    </div>

    <p v-if="errorText" class="error-text" role="alert">{{ errorText }}</p>

    <button type="submit" class="btn btn-big" :disabled="busy">
      {{ busy ? 'กำลังเข้าสู่ระบบ…' : 'เข้าสู่ระบบ' }}
    </button>
  </form>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { user, signIn } from '../store.js';

const router = useRouter();
const email = ref('');
const password = ref('');
const showPw = ref(false);
const errorText = ref('');
const busy = ref(false); // ปิดปุ่มระหว่างรอ กันกดซ้ำ

async function onSubmit() {
  busy.value = true;
  errorText.value = await signIn(email.value, password.value);
  busy.value = false;
  if (!errorText.value) {
    password.value = '';
    router.push('/admin');
  }
}
</script>

<style scoped>
.pw-row {
  display: flex;
  gap: 0.5rem;
}
.pw-row input {
  flex: 1;
  min-width: 0;
}
</style>
