-- supabase/setup.sql — ตั้งฐานข้อมูลของ component-shop ในสภาพหลังสัปดาห์ 13 ของ 306-14-01
-- วิธีใช้: Supabase → SQL Editor → New query → วางทั้งไฟล์ → Run (รันครั้งเดียวกับโปรเจกต์ใหม่)
-- ถ้าเคยรันแล้วอยากเริ่มใหม่: รัน  drop table if exists public.products;  ก่อน แล้วค่อยรันไฟล์นี้อีกครั้ง

-- 1) ตารางสินค้า 5 คอลัมน์ (id รันเลขเอง · created_at ใส่เวลาเอง)
create table public.products (
  id bigint generated always as identity primary key,
  title text not null,
  price integer not null default 0,
  image text,
  created_at timestamptz not null default now()
);

-- 2) "เปิดประตู" ให้แอปแตะตารางได้ (โปรเจกต์ Supabase ใหม่ต้องมีบรรทัดนี้
--    ไม่งั้นจะเจอ permission denied for table products)
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;

-- 3) เปิด RLS = ล็อกทุกแถวไว้ก่อน ใครจะอ่าน/เขียนต้องมีกฎอนุญาต
alter table public.products enable row level security;

-- 4) กฎ: ทุกคนอ่านรายการสินค้าได้ (ข้อมูลสาธารณะ)
create policy "anyone can read" on public.products
  for select to anon, authenticated
  using (true);

-- 5) กฎ: เพิ่ม/แก้/ลบได้เฉพาะคนที่ล็อกอินแล้ว (ผู้ดูแล) — สัปดาห์ 13
--    ใช้ได้ปลอดภัยเพราะปิดการสมัครสมาชิกเอง (ดู README ขั้นที่ 4)
create policy "admin can insert" on public.products
  for insert to authenticated
  with check (true);

create policy "admin can update" on public.products
  for update to authenticated
  using (true)
  with check (true);

create policy "admin can delete" on public.products
  for delete to authenticated
  using (true);

-- 6) สินค้าตัวอย่าง (รูปอยู่ในโฟลเดอร์ public/products ของโปรเจกต์)
insert into public.products (title, price, image) values
  ('น้ำพริกแม่บ้านชุมชน', 45, '/products/namprik.svg'),
  ('ผ้าทอมือผู้สูงวัย', 250, '/products/pha-tor.svg'),
  ('ขนมไทยโบราณ', 60, '/products/khanom-thai.svg'),
  ('ข้าวเกรียบบ้านสวน', 35, '/products/khao-kriap.svg'),
  ('สบู่สมุนไพร', 80, '/products/sabu.svg');

-- 7) เปิด Realtime ให้ตารางนี้ (เพิ่ม/แก้/ลบที่เครื่องหนึ่ง เครื่องอื่นเห็นทันที)
alter publication supabase_realtime add table public.products;
