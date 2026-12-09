<script setup lang="ts">
import { withBase } from 'vitepress'

defineProps<{ to: string; destination: string }>()
</script>

<template>
  <a class="blog-back-link" :href="withBase(to)">
    <span aria-hidden="true">←</span> 返回{{ destination }}
  </a>
</template>

<style scoped>
.blog-back-link,
.vp-doc .blog-back-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid var(--blog-border);
  border-radius: 10px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 14px;
  font-weight: 650;
  text-decoration: none;
}

.blog-back-link:hover,
.vp-doc .blog-back-link:hover {
  border-color: #a9c6f0;
  background: #dceaff;
  color: var(--vp-c-brand-2);
}

.blog-back-link:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
</style>
