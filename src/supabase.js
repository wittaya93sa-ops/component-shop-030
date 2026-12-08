// src/supabase.js — ตัวเชื่อมต่อ Supabase (สัปดาห์ 12)
// กุญแจอ่านจากไฟล์ .env.local ที่รากโปรเจกต์ (ไม่ฝังกุญแจในโค้ด)
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY; // Publishable key (sb_publishable_…) หรือ anon key เท่านั้น

if (!supabaseUrl || !supabaseKey) {
  console.error('ไม่พบกุญแจ Supabase — คัดลอก .env.example เป็น .env.local ใส่ค่าจริง แล้วรัน npm run dev ใหม่');
}

export const supabase = createClient(supabaseUrl, supabaseKey);
