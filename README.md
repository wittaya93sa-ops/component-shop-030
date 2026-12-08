# component-shop — โปรเจกต์ตั้งต้นสำหรับวิชา 306-23-05

โปรเจกต์นี้คือร้านค้าชุมชน component-shop ที่นักศึกษาสร้างในวิชา **306-14-01 การพัฒนาเว็บแอปพลิเคชัน** ในสภาพ **หลังเวิร์กชอปสัปดาห์ที่ 14–15** ใช้เป็นจุดเริ่มต้นของ Workshop ในวิชา **306-23-05 การพัฒนาเว็บแอปพลิเคชันบนอุปกรณ์พกพา (Mobile Web Application Development)**

- **ใครควรใช้:** นักศึกษาที่ไม่ได้เรียน 306-14-01 หรือโปรเจกต์เดิมเปิดไม่ได้แล้ว และนักศึกษาทุกคนที่อยากเริ่ม Workshop จากโค้ดชุดเดียวกับในใบงาน
- **เทคโนโลยี:** Vue 3 + Vite, Vue Router 4, `store.js` (store กลางที่เขียนเอง ไม่ใช้ Pinia), Supabase (Database, Auth, Realtime), Netlify

---

## มีอะไรอยู่แล้วบ้าง (เทียบกับ 306-14-01)

| ความสามารถ | เรียนในสัปดาห์ | ไฟล์ |
| --- | --- | --- |
| Design tokens, ฟอนต์ฐาน 18px, ปุ่มสูง ≥ 44px, กรอบโฟกัสสีส้ม | 1–2 | `src/style.css` |
| Component แยกไฟล์, props / emit / slot | 6, 10 | `src/components/ProductCard.vue`, `Panel.vue` |
| v-for, v-if, v-bind, v-model, ฟอร์ม | 7–8 | ทุกหน้าใน `src/pages/` |
| ตะกร้า + computed (ยอดรวม ค่าส่ง สุทธิ % สู่ส่งฟรี) + watch แจ้งเตือน | 11 | `src/store.js` |
| หลายหน้าด้วย Vue Router, `/product/:id`, `router.push`, route guard | 11 | `src/router/index.js` |
| ดึงสินค้าจาก Supabase พร้อมสถานะ กำลังโหลด / ผิดพลาด / ลองใหม่ | 12 | `src/store.js`, `ProductsPage.vue` |
| เพิ่มสินค้าจากฟอร์มหลังบ้าน + Realtime (หลายเครื่องเห็นตรงกัน) | 12 | `AdminPage.vue`, `App.vue` |
| ล็อกอินจริงด้วย Supabase Auth, แก้ราคา, ลบสินค้า (ถามยืนยัน), RLS | 13 | `LoginPage.vue`, `AdminPage.vue`, `supabase/setup.sql` |
| `_redirects` กัน 404, `lang="th"`, ชื่อแท็บภาษาไทย | 14–15 | `public/_redirects`, `index.html` |

หน้าในเว็บ: `/` หน้าแรก · `/products` สินค้า · `/product/:id` รายละเอียด · `/cart` ตะกร้า · `/login` เข้าสู่ระบบ · `/admin` หลังบ้าน (ต้องล็อกอิน)

---

## สิ่งที่ต้องมีก่อนเริ่ม

- **Node.js รุ่น LTS (22 ขึ้นไป):** ดาวน์โหลดจาก nodejs.org ตรวจด้วย `node -v` (Vite รุ่นนี้ต้องการ 20.19 ขึ้นไป)
- **VS Code และ Google Chrome**
- **บัญชี Supabase:** สมัครที่ supabase.com ด้วยอีเมลหรือบัญชี GitHub · แบบฟรีมีโปรเจกต์ที่ทำงานพร้อมกันได้ 2 โปรเจกต์ต่อบัญชี

---

## ติดตั้ง (ประมาณ 20 นาที)

### 1. แตกไฟล์ แล้วติดตั้งแพ็กเกจ

เปิดโฟลเดอร์ `component-shop` ใน VS Code → เมนู Terminal → New Terminal แล้วพิมพ์

```
npm install
```

### 2. สร้างโปรเจกต์ Supabase

1. supabase.com → **New project**
2. Project name: `component-shop`
3. Database Password: กด **Generate a password** แล้วจดเก็บไว้
4. Region: **Southeast Asia (Singapore)**
5. กด **Create new project** แล้วรอ 1–2 นาที

### 3. สร้างตารางและกฎความปลอดภัย

1. เมนูซ้าย **SQL Editor** → **New query**
2. เปิดไฟล์ `supabase/setup.sql` ใน VS Code คัดลอกทั้งไฟล์ไปวาง
3. กด **Run**

ผลที่ควรเห็น: ขึ้น "Success. No rows returned" และใน **Table Editor** → `products` มีสินค้า 5 แถว พร้อมป้าย RLS enabled

### 4. สร้างบัญชีผู้ดูแล และปิดการสมัครเอง

1. **Authentication → Users → Add user → Create new user**
2. ใส่อีเมลและรหัสผ่าน (อย่างน้อย 6 ตัวอักษร) แล้ว **ติ๊ก Auto Confirm User** → Create user
3. **Authentication → Sign In / Providers** → ปิดสวิตช์ **Allow new users to sign up** → Save

> ⚠️ ต้องปิดการสมัครเอง เพราะกฎในฐานข้อมูลคือ "ใครล็อกอินได้ = เพิ่ม/แก้/ลบสินค้าได้" ถ้าเปิดไว้ คนแปลกหน้าสมัครแล้วลบสินค้าทั้งร้านได้ (ระบบสมาชิกที่แยกบทบาทผู้ใช้จะทำในสัปดาห์ 13 ของวิชานี้)

### 5. ใส่กุญแจในไฟล์ `.env.local`

1. คัดลอกไฟล์ `.env.example` แล้วเปลี่ยนชื่อสำเนาเป็น `.env.local` (อยู่ที่รากโปรเจกต์ ระดับเดียวกับ `package.json`)
2. Supabase → ปุ่ม **Connect** (หรือ Project Settings → API Keys) คัดลอกค่าจริงมาใส่

```
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_KEY=sb_publishable_xxxxxxxxxxxxxxxxxxxx
```

> 🔑 ใช้ **Publishable key** (`sb_publishable_…`) หรือ anon key (`eyJ…`) เท่านั้น ห้ามใช้ Secret / service_role key เพราะข้ามทุกกฎ RLS · ไฟล์ `.env.local` ไม่ถูกส่งขึ้น GitHub เพราะ `.gitignore` มีบรรทัด `*.local` อยู่แล้ว

### 6. รันเว็บ

```
npm run dev
```

เปิด http://localhost:5173/ แล้วลองตามนี้

- หน้า **สินค้า** มีการ์ด 5 ใบจาก Supabase
- กดเพิ่ม "ผ้าทอมือผู้สูงวัย" (250 บาท) → ข้อความ 🎉 ยอดถึง 200 บาทแล้ว — ส่งฟรีทันที!
- คลิก **ดูรายละเอียด** → URL เป็น `/product/2` → กด **ซื้อเลย** → ไปหน้าตะกร้า
- **เข้าสู่ระบบ** ด้วยบัญชีผู้ดูแล → เมนู **หลังบ้าน** โผล่ → เพิ่ม แก้ราคา และลบสินค้าได้
- เปิด 2 หน้าต่างข้างกัน แก้ราคาในหน้าต่างหนึ่ง → อีกหน้าต่างเปลี่ยนเองพร้อมข้อความ 🔔

---

## โครงไฟล์

```
component-shop/
├─ public/
│  ├─ _redirects            ← บอก Netlify ให้ทุก path ส่ง index.html (กัน 404)
│  ├─ favicon.svg
│  └─ products/             ← รูปสินค้าตัวอย่าง (SVG)
├─ src/
│  ├─ main.js               ← สร้างแอป + ใช้ router
│  ├─ App.vue               ← เมนู + router-view + ข้อความ Realtime
│  ├─ style.css             ← design tokens + สไตล์รวม
│  ├─ supabase.js           ← ตัวเชื่อม Supabase (อ่านกุญแจจาก .env.local)
│  ├─ store.js              ← store กลาง: สินค้า ตะกร้า computed watch Realtime ล็อกอิน
│  ├─ router/index.js       ← เส้นทาง 6 หน้า + guard + ย้ายโฟกัสหลังเปลี่ยนหน้า
│  ├─ components/
│  │  ├─ ProductCard.vue    ← การ์ดสินค้า (props + emit)
│  │  └─ Panel.vue          ← กรอบใช้ซ้ำ (slot header / default / footer)
│  └─ pages/
│     ├─ HomePage.vue
│     ├─ ProductsPage.vue
│     ├─ ProductDetailPage.vue
│     ├─ CartPage.vue
│     ├─ LoginPage.vue
│     └─ AdminPage.vue
├─ supabase/setup.sql       ← SQL ตั้งตาราง + RLS + สินค้าตัวอย่าง + Realtime
├─ .env.example             ← ตัวอย่างไฟล์กุญแจ (คัดลอกเป็น .env.local)
├─ index.html               ← lang="th" + ชื่อแท็บ
└─ package.json
```

---

## ตรวจสุขภาพแอป (Workshop สัปดาห์ 1)

เช็กลิสต์ "พร้อมใช้" 8 ข้อจาก 306-14-01 สัปดาห์ 14–15 ข้อ 2–3 จะตรวจได้จริงเมื่อเว็บขึ้น Netlify แล้ว (สัปดาห์ 2)

1. เปิดบนมือถือได้ ข้อมูลขึ้น
2. เปิดหน้าย่อยตรง ๆ ได้ ไม่ 404
3. กด F5 ได้ทุกหน้า ไม่ 404
4. รูปขึ้นครบทุกหน้า
5. ล็อกอินได้ หลังบ้านทำงาน
6. ออกจากระบบแล้ว เข้าหลังบ้านไม่ได้
7. ชื่อแท็บภาษาไทย ไม่มีของทดสอบเหลือ
8. ใช้บนมือถือสบาย: ไม่ต้องเลื่อนซ้าย-ขวา อ่านได้โดยไม่ต้องซูม ปุ่มใหญ่พอกดด้วยนิ้ว

จากนั้นวัดด้วย Lighthouse: F12 → แท็บ Lighthouse → Device: **Mobile** → ติ๊ก **Accessibility** → Analyze page load

---

## 🔧 ถ้าพัง ให้เช็ก

- **ข้อมูลไม่ขึ้นเลย ทั้งที่เคยใช้ได้:** โปรเจกต์ Supabase แบบฟรีถูกพักเมื่อไม่มีการใช้งาน 7 วัน → เข้า supabase.com เลือกโปรเจกต์ → กด Restore / Resume รอ 1–2 นาที ข้อมูลยังอยู่ครบ
- **หน้าเว็บขาว และ Console ขึ้น `supabaseUrl is required`:** ไม่พบ `.env.local` (อยู่ผิดที่ / ชื่อตัวแปรผิด) หรือยังไม่ได้หยุดแล้วรัน `npm run dev` ใหม่
- **ขึ้น "โหลดสินค้าไม่สำเร็จ":** F12 → Console อ่าน error
  - `permission denied for table products` = ยังไม่ได้รันบรรทัด `grant` ใน `setup.sql`
  - `Invalid API key` = คัดลอกกุญแจไม่ครบ
  - `relation "products" does not exist` = ยังไม่ได้รัน `setup.sql`
- **ล็อกอินไม่ได้ทั้งที่รหัสถูก:** ลืมติ๊ก Auto Confirm User → ลบผู้ใช้แล้วสร้างใหม่
- **`'vite' is not recognized` / `Cannot find module`:** ยังไม่ได้รัน `npm install`
- **หน้าต่างอื่นไม่อัปเดตแบบ Realtime:** ตรวจว่าบรรทัด `alter publication …` ใน `setup.sql` ถูกรันแล้ว · เน็ตมหาวิทยาลัยบางจุดบล็อก WebSocket ให้ลองฮอตสปอตมือถือ

---

## สิ่งที่ยังไม่มี (จะทำในวิชา 306-23-05)

| สัปดาห์ | สิ่งที่จะเพิ่ม |
| --- | --- |
| 2 | Git + GitHub + เชื่อม Netlify กับ repo (เทอมก่อน deploy ด้วยการลากโฟลเดอร์ `dist`) |
| 3–4 | ส่วนติดต่อผู้ใช้แบบ mobile-first: app shell, เมนูล่างจอ, safe-area, เปลี่ยน `confirm()` เป็น `<dialog>` |
| 5 | ไอคอนแอป, Web App Manifest, ติดตั้งลงหน้าจอโฮม (vite-plugin-pwa) |
| 6 | Service Worker, เปิดแอปขณะออฟไลน์ |
| 7 | เก็บข้อมูลบนเครื่องด้วย IndexedDB (Dexie) แล้วซิงก์ขึ้น Supabase |
| 10 | ถ่ายรูป ย่อรูปด้วย Canvas อัปโหลดเข้า Supabase Storage |
| 11 | ตำแหน่ง แผนที่ (Leaflet) การแชร์ การอ่านออกเสียง |
| 13 | ระบบสมัครสมาชิก แยกบทบาท และ RLS ตามเจ้าของข้อมูล |
| 14–15 | วัดประสิทธิภาพด้วย Lighthouse, ปล่อยเวอร์ชัน 2 |

---

## สำหรับผู้สอน

- นำโฟลเดอร์นี้ขึ้น GitHub แล้วตั้งเป็น Template repository นักศึกษากด **Use this template** ได้ หรือแจกเป็นไฟล์ zip ก็ได้ ใน Workshop สัปดาห์ 2 นักศึกษาจะ `git init` เอง
- นักศึกษาแต่ละคนต้องใช้โปรเจกต์ Supabase ของตัวเอง ถ้าเป็นเจ้าของทั้ง component-shop และโปรเจกต์ทีม จะใช้โควตาฟรีครบ 2 โปรเจกต์พอดี
- ห้ามเขียนรหัสผ่านผู้ดูแลไว้ในโค้ดหรือ README และห้ามส่งไฟล์ `.env.local` ให้ใคร
