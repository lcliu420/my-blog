---
layout: page
title: Java 并发编程
---

<script setup lang="ts">
import NotesDirectory from '../../../.vitepress/theme/NotesDirectory.vue'
import chapters from './chapters.json'

const entries = chapters.map(chapter => ({
  ...chapter,
  path: '/notes/java-backend/concurrency/' + chapter.file,
  standalone: true,
}))
</script>

<NotesDirectory
  title="Java 并发编程"
  description="从学习路线和多线程基础开始，逐章学习并发安全、锁、JUC 工具与线程池。"
  parent-title="Java 后端"
  parent-path="/notes/java-backend/"
  :counts="[{ value: entries.length, label: '篇笔记' }]"
  list-title="章节目录"
  :entries="entries"
/>
