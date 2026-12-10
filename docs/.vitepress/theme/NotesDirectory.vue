<script setup lang="ts">
import { withBase } from 'vitepress'
import { computed } from 'vue'
import BlogBackLink from './BlogBackLink.vue'

const props = defineProps<{
  title: string
  description: string
  parentTitle: string
  parentPath: string
  counts: { value: number; label: string }[]
  listTitle: string
  featured?: boolean
  entries: { title: string; description: string; path: string; standalone?: boolean }[]
}>()

const featuredEntry = computed(() =>
  props.featured && props.entries.length === 1 ? props.entries[0] : undefined,
)
</script>

<template>
  <div class="notes-directory">
    <section class="directory-intro" aria-labelledby="directory-title">
      <BlogBackLink :to="parentPath" :destination="parentTitle" />
      <h1 id="directory-title">{{ title }}</h1>
      <p>{{ description }}</p>
      <ul class="directory-counts" aria-label="内容统计">
        <li v-for="count in counts" :key="count.label">
          <strong>{{ count.value }}</strong> {{ count.label }}
        </li>
      </ul>
    </section>
    <a
      v-if="featuredEntry"
      class="directory-list featured-card"
      :href="withBase(featuredEntry.path)"
    >
      <h2>{{ listTitle }}</h2>
      <div class="featured-entry">
        <span class="entry-copy">
          <span class="entry-title">{{ featuredEntry.title }}</span>
          <span class="entry-description">{{ featuredEntry.description }}</span>
        </span>
        <span class="entry-arrow" aria-hidden="true">→</span>
      </div>
    </a>
    <section v-else class="directory-list" aria-labelledby="directory-list-title">
      <h2 id="directory-list-title">{{ listTitle }}</h2>
      <ul class="entries" :class="{ 'featured-entries': featured }">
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

.featured-card {
  display: block;
  background: #eef5ff;
  transition: background-color 180ms ease, border-color 180ms ease,
    box-shadow 180ms ease, transform 180ms ease;
}

.featured-entry {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  margin-top: 22px;
}

.featured-card .entry-arrow {
  transition: transform 180ms ease;
}

.featured-card:hover,
.featured-card:focus-visible {
  transform: translateY(-3px);
  border-color: #a9c6f0;
  background: #e2eeff;
  box-shadow: 0 10px 24px #2056bb18;
}

.featured-card:hover .entry-arrow,
.featured-card:focus-visible .entry-arrow {
  transform: translateX(5px);
}

.featured-card:active {
  transform: translateY(1px);
  background: #d7e7ff;
  box-shadow: none;
}

h2 {
  font-size: 24px;
  font-weight: 750;
  line-height: 1.35;
}

.entries {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 16px;
}

.entry-link {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  height: 100%;
  padding: 16px 18px;
  border: 1px solid var(--blog-border);
  border-radius: 12px;
  background: #f8fbff;
}

.entry-link:hover,
.entry-link:focus-visible {
  background: var(--vp-c-brand-soft);
  border-color: #a9c6f0;
}

.featured-entries .entry-link {
  background: #eef5ff;
  transition: background-color 180ms ease, border-color 180ms ease,
    box-shadow 180ms ease, transform 180ms ease;
}

.featured-entries .entry-link:hover,
.featured-entries .entry-link:focus-visible {
  background: #e2eeff;
  transform: translateY(-3px);
  box-shadow: 0 8px 18px #2056bb18;
}

.featured-card:focus-visible,
.entry-link:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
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

@media (prefers-reduced-motion: reduce) {
  .featured-card,
  .featured-card .entry-arrow,
  .featured-entries .entry-link {
    transition: none;
  }

  .featured-card:hover,
  .featured-card:focus-visible,
  .featured-card:active,
  .featured-card:hover .entry-arrow,
  .featured-card:focus-visible .entry-arrow,
  .featured-entries .entry-link:hover,
  .featured-entries .entry-link:focus-visible {
    transform: none;
  }
}
</style>
