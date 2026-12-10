---
layout: page
title: Java 基础
---

<script setup lang="ts">
import NotesDirectory from '../../../.vitepress/theme/NotesDirectory.vue'
import chapters from './chapters.json'

const entries = chapters.map(chapter => ({
  ...chapter,
  path: '/notes/java-backend/basics/' + chapter.file,
  standalone: true,
}))
</script>

<NotesDirectory
  title="Java 基础"
  description="从 Java 语言、运行环境和数据类型出发，逐章学习面向对象、常用核心类、异常与泛型。"
  parent-title="Java 后端"
  parent-path="/notes/java-backend/"
  :counts="[{ value: entries.length, label: '篇笔记' }]"
  list-title="章节目录"
  :entries="entries"
/>
