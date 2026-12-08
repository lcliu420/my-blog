---
layout: page
title: Java 后端
---

<script setup lang="ts">
import NotesDirectory from '../../.vitepress/theme/NotesDirectory.vue'
import chapters from './concurrency/chapters.json'

const series = {
  title: 'Java 并发编程',
  description: '从多线程基础出发，理解 Java 内存模型、锁机制和线程池，配合代码和交互练习巩固概念。',
  path: '/notes/java-backend/concurrency/',
}
</script>

<NotesDirectory
  title="Java 后端"
  description="记录 Java 基础、JVM 与并发、Spring Boot、MySQL、Redis，以及后端项目中的实践。"
  parent-title="学习笔记"
  parent-path="/notes/"
  :counts="[{ value: 1, label: '个专栏' }, { value: chapters.length, label: '篇笔记' }]"
  list-title="专栏目录"
  featured
  :entries="[series]"
/>
