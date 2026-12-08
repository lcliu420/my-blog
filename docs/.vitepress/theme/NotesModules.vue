<script setup lang="ts">
import { withBase } from 'vitepress'

const modules = [
  {
    title: 'Java 后端',
    description: 'Java 基础、JVM 与并发、Spring Boot、MySQL、Redis 和后端项目实践。',
    path: '/notes/java-backend/',
  },
  {
    title: 'Agent 开发',
    description: '大模型应用基础、工具调用、RAG、工作流、评测与调试。',
    path: '/notes/agent/',
  },
]
</script>

<template>
  <div class="notes-modules">
    <a
      v-for="module in modules"
      :key="module.path"
      class="module-card"
      :href="withBase(module.path)"
    >
      <span class="module-title">
        {{ module.title }}
        <span class="module-arrow" aria-hidden="true">→</span>
      </span>
      <span class="module-description">{{ module.description }}</span>
    </a>
  </div>
</template>

<style scoped>
.notes-modules {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 28px;
}

.vp-doc .module-card {
  display: grid;
  align-content: start;
  gap: 12px;
  padding: 24px;
  border: 1px solid var(--blog-border);
  border-radius: 14px;
  background: #f6faff;
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.vp-doc .module-card:hover,
.vp-doc .module-card:focus-visible {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.module-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 20px;
  font-weight: 700;
}

.module-arrow {
  color: var(--vp-c-brand-1);
}

.module-description {
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.75;
}

@media (max-width: 639px) {
  .notes-modules {
    grid-template-columns: 1fr;
  }
}
</style>
