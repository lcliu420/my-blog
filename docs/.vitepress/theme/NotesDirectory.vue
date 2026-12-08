<script setup lang="ts">
import { withBase } from 'vitepress'

defineProps<{
  title: string
  description: string
  parentTitle: string
  parentPath: string
  counts: { value: number; label: string }[]
  listTitle: string
  entries: { title: string; description: string; path: string; standalone?: boolean }[]
}>()
</script>

<template>
  <div class="notes-directory">
    <section class="directory-intro" aria-labelledby="directory-title">
      <a class="parent-link" :href="withBase(parentPath)"><span aria-hidden="true">←</span> {{ parentTitle }}</a>
      <h1 id="directory-title">{{ title }}</h1>
      <p>{{ description }}</p>
      <ul class="directory-counts" aria-label="内容统计">
        <li v-for="count in counts" :key="count.label">
          <strong>{{ count.value }}</strong> {{ count.label }}
        </li>
      </ul>
    </section>
    <section class="directory-list" aria-labelledby="directory-list-title">
      <h2 id="directory-list-title">{{ listTitle }}</h2>
      <ul class="entries">
        <li v-for="entry in entries" :key="entry.path">
          <a
            class="entry-link"
            :href="withBase(entry.path)"
            :target="entry.standalone ? '_self' : undefined"
          >
            <span class="entry-copy">
              <span class="entry-title">{{ entry.title }}</span>
              <span class="entry-description">{{ entry.description }}</span>
            </span>
            <span class="entry-arrow" aria-hidden="true">→</span>
          </a>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.notes-directory {
  width: min(1120px, calc(100% - 64px));
  margin-inline: auto;
  padding-block: 40px 72px;
}

.directory-intro,
.directory-list {
  padding: clamp(24px, 4vw, 44px);
  border: 1px solid var(--blog-border);
  border-radius: 22px;
}

.directory-intro {
  background: linear-gradient(115deg, #fafcff, #eef5ff);
}

.parent-link {
  color: var(--vp-c-brand-1);
  font-size: 14px;
  font-weight: 600;
}

.parent-link:hover {
  text-decoration: underline;
}

h1 {
  margin-top: 14px;
  font-size: clamp(32px, 5vw, 52px);
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -.035em;
}

.directory-intro p {
  max-width: 45em;
  margin-top: 16px;
  color: var(--vp-c-text-2);
  font-size: 16px;
  line-height: 1.75;
}

.directory-counts {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 28px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid var(--blog-border);
  color: var(--vp-c-text-2);
  font-size: 14px;
}

.directory-counts strong {
  margin-right: 4px;
  color: var(--vp-c-text-1);
  font-size: 22px;
}

.directory-list {
  margin-top: 24px;
}

h2 {
  font-size: 24px;
  font-weight: 750;
  line-height: 1.35;
}

.entries {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 24px;
  margin-top: 16px;
}

.entries li {
  border-bottom: 1px solid var(--vp-c-divider);
}

.entries li:only-child {
  grid-column: 1 / -1;
  border-bottom: 0;
}

.entry-link {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  height: 100%;
  padding: 16px 12px;
  border-radius: 10px;
}

.entry-link:hover,
.entry-link:focus-visible {
  background: var(--vp-c-brand-soft);
}

.entry-copy {
  display: grid;
  align-content: start;
  gap: 6px;
}

.entry-title {
  font-size: 17px;
  font-weight: 700;
}

.entry-description {
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.65;
}

.entry-arrow {
  color: var(--vp-c-brand-1);
}

@media (max-width: 680px) {
  .notes-directory {
    width: calc(100% - 32px);
    padding-block: 24px 48px;
  }

  .entries {
    grid-template-columns: 1fr;
  }
}
</style>
