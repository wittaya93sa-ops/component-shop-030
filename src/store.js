// src/store.js — ศูนย์กลางข้อมูลของร้าน (store กลาง)
// ทุกหน้า import จากไฟล์นี้ จึงเห็นข้อมูลชุดเดียวกัน เปลี่ยนหน้าแล้วตะกร้าไม่หาย
//   สัปดาห์ 11: ตะกร้า + computed + watch
//   สัปดาห์ 12: โหลด/เพิ่มสินค้าจาก Supabase + Realtime
//   สัปดาห์ 13: ล็อกอินจริง (Supabase Auth) + แก้ราคา/ลบสินค้า
import { ref, computed, watch } from 'vue';
import { supabase } from './supabase.js';

// ==================== สินค้า (ข้อมูลจริงจาก Supabase) ====================
export const products = ref([]);
export const loading = ref(true); // เริ่มเป็น true เพราะ App.vue สั่ง loadProducts() ทันทีที่เปิดแอป
export const errorMsg = ref('');

// ดึงสินค้าทั้งหมดจากตาราง products เรียงตาม id
export async function loadProducts() {
  loading.value = true;
  errorMsg.value = '';
  const { data, error } = await supabase.from('products').select('*').order('id');
  if (error) {
    console.error(error); // รายละเอียดดูใน F12 → Console
    errorMsg.value = 'โหลดสินค้าไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่อีกครั้ง';
  } else {
    products.value = data;
  }
  loading.value = false;
}

// เพิ่มสินค้าใหม่ (หลังบ้าน) — สำเร็จคืน '' · พลาดคืนข้อความ error
export async function addProduct(item) {
  const { error } = await supabase.from('products').insert(item);
  if (error) {
    console.error(error);
    return error.message;
  }
  await loadProducts();
  return '';
}

// แก้ราคา — ต้องชี้เป้าด้วย .eq('id', …) เสมอ ไม่งั้นจะแก้ทุกแถว
// .select() ต่อท้ายเพื่อรู้ว่ามีแถวถูกแก้จริงไหม (RLS ปฏิเสธแบบเงียบ = ได้ [] กลับมา)
export async function updatePrice(id, newPrice) {
  const { data, error } = await supabase.from('products').update({ price: newPrice }).eq('id', id).select();
  if (error) {
    console.error(error);
    return error.message;
  }
  if (data.length === 0) return 'ไม่มีสิทธิ์แก้ไข หรือไม่พบสินค้านี้ (ลองออกแล้วเข้าสู่ระบบใหม่)';
  await loadProducts();
  return '';
}

// ลบสินค้า — หลักเดียวกับ updatePrice
export async function deleteProduct(id) {
  const { data, error } = await supabase.from('products').delete().eq('id', id).select();
  if (error) {
    console.error(error);
    return error.message;
  }
  if (data.length === 0) return 'ไม่มีสิทธิ์ลบ หรือไม่พบสินค้านี้ (ลองออกแล้วเข้าสู่ระบบใหม่)';
  await loadProducts();
  return '';
}

// ==================== ตะกร้า ====================
export const cart = ref([]);

export function addToCart(product) {
  cart.value.push(product);
}

export function clearCart() {
  cart.value = [];
}

// ---------- computed: คิดเองทุกครั้งที่ cart เปลี่ยน ----------
export const FREE_SHIP = 200; // ซื้อครบ 200 บาท ส่งฟรี
export const SHIPPING = 30; // ไม่ถึง คิดค่าส่ง 30 บาท

export const totalPrice = computed(() => cart.value.reduce((sum, item) => sum + item.price, 0));
export const itemCount = computed(() => cart.value.length);
export const shippingFee = computed(() => (itemCount.value === 0 || totalPrice.value >= FREE_SHIP ? 0 : SHIPPING));
export const netTotal = computed(() => totalPrice.value + shippingFee.value);
export const progress = computed(() => Math.min(100, Math.round((totalPrice.value / FREE_SHIP) * 100)));
export const remaining = computed(() => Math.max(0, FREE_SHIP - totalPrice.value));

// ---------- watch: ลงมือทำเมื่อยอด "เพิ่งข้ามเส้น" ----------
export const notice = ref('');
watch(totalPrice, (newVal, oldVal) => {
  if (oldVal < FREE_SHIP && newVal >= FREE_SHIP) {
    notice.value = `🎉 ยอดถึง ${FREE_SHIP} บาทแล้ว — ส่งฟรีทันที!`;
  } else if (newVal < FREE_SHIP) {
    notice.value = '';
  }
});

// ==================== Realtime: ตารางเปลี่ยน ทุกเครื่องเห็นทันที ====================
export const liveMsg = ref('');
let channel = null;
let hideTimer = null;

export function startRealtime() {
  if (channel) return; // กันการเปิดช่องฟังซ้อน
  channel = supabase
    .channel('products-changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, () => {
      liveMsg.value = '🔔 มีการอัปเดตสินค้า — แสดงข้อมูลล่าสุดแล้ว';
      loadProducts();
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        liveMsg.value = '';
      }, 5000); // ข้อความหายเองใน 5 วินาที
    })
    .subscribe();
}

export function stopRealtime() {
  if (channel) {
    supabase.removeChannel(channel);
    channel = null;
  }
}

// ==================== ล็อกอินจริง (Supabase Auth) ====================
export const user = ref(null);

// ถามว่าเคยล็อกอินค้างไว้ในเบราว์เซอร์นี้ไหม — router จะรอคำตอบนี้ก่อนตัดสินใจ
export const authReady = supabase.auth.getSession().then(({ data }) => {
  user.value = data.session?.user ?? null;
});

// ล็อกอิน / ออก / session หมดอายุ → อัปเดต user ให้เมนูเปลี่ยนตามเอง
supabase.auth.onAuthStateChange((_event, session) => {
  user.value = session?.user ?? null;
});

export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    console.error(error);
    return 'อีเมลหรือรหัสผ่านไม่ถูกต้อง';
  }
  return '';
}

export async function signOut() {
  await supabase.auth.signOut();
}
