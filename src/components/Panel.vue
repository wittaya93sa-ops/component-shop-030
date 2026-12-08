<!-- src/components/Panel.vue — กรอบใช้ซ้ำ มีช่องให้พ่อเติมเนื้อหา (สัปดาห์ 10)
     #header = แถบหัว · default = เนื้อหาหลัก · #footer = แถบท้าย -->
<template>
  <section class="panel">
    <header class="panel-head">
      <h2><slot name="header">ร้านค้าชุมชน</slot></h2>
    </header>
    <div class="panel-body">
      <slot>ยังไม่มีเนื้อหา</slot>
    </div>
    <footer v-if="$slots.footer" class="panel-foot">
      <slot name="footer"></slot>
    </footer>
  </section>
</template>

<style scoped>
.panel {
  border: 2px solid var(--c-primary);
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--c-bg);
}
.panel-head {
  background: var(--c-primary);
  color: var(--c-on-primary);
  padding: 0.75rem 1rem;
}
.panel-head h2 {
  margin: 0;
  font-size: 1.25rem;
}
.panel-body {
  padding: 1rem;
}
.panel-foot {
  background: var(--c-surface);
  border-top: 1px solid var(--c-border);
  padding: 1rem;
}
</style>
