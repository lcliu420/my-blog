<script setup lang="ts">
import { useData, withBase } from 'vitepress'

const { site } = useData()
</script>

<template>
  <div class="blog-home">
    <section class="blog-hero" aria-labelledby="blog-title">
      <div class="hero-copy">
        <h1 id="blog-title">{{ site.title }}</h1>
        <p class="subtitle">我的技术笔记</p>
        <p class="intro">记录学习与工程实践，整理那些值得回头看的问题、答案与项目。</p>
        <div class="hero-actions">
          <a class="hero-link primary" :href="withBase('/notes/')">阅读学习笔记 <span aria-hidden="true">→</span></a>
          <a class="hero-link secondary" :href="withBase('/projects/')">查看开源项目</a>
        </div>
      </div>
      <div class="hero-art">
        <div class="avatar-ring">
          <img :src="withBase('/avatar.jpg')" alt="作者头像" width="702" height="701" fetchpriority="high">
        </div>
      </div>
    </section>

    <section class="recent-notes" aria-labelledby="recent-title">
      <div class="section-header">
        <h2 id="recent-title">最近笔记</h2>
        <a :href="withBase('/notes/')">全部笔记 <span aria-hidden="true">→</span></a>
      </div>
      <a class="note-link" :href="withBase('/hello.html')">
        <div>
          <h3>我的第一篇技术文章</h3>
          <p>示例笔记 · 记录学习与工程实践</p>
        </div>
        <span class="note-arrow" aria-hidden="true">→</span>
      </a>
    </section>
  </div>
</template>

<style scoped>
.blog-home {
  width: min(1120px, calc(100% - 64px));
  margin: 0 auto;
  padding: 56px 0 80px;
}

.blog-hero {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(250px, .7fr);
  align-items: center;
  min-height: 450px;
  padding: clamp(32px, 5vw, 72px);
  overflow: hidden;
  border: 1px solid var(--blog-border);
  border-radius: 28px;
  background: linear-gradient(115deg, #f9fcff 14%, #e9f3ff 100%);
}

.blog-hero::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  background-image:
    linear-gradient(#6294d322 1px, transparent 1px),
    linear-gradient(90deg, #6294d322 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: linear-gradient(90deg, transparent 46%, #000);
  content: '';
}

.hero-copy {
  position: relative;
  z-index: 1;
}

h1 {
  margin: 0;
  font-size: clamp(34px, 4.15vw, 58px);
  font-weight: 800;
  line-height: 1.18;
  letter-spacing: -.045em;
}

.subtitle {
  margin: 16px 0 0;
  color: var(--vp-c-brand-1);
  font-size: clamp(20px, 2.15vw, 28px);
  font-weight: 700;
  line-height: 1.4;
}

.intro {
  max-width: 31em;
  margin: 18px 0 0;
  color: var(--vp-c-text-2);
  font-size: 16px;
  line-height: 1.85;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}

.hero-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 44px;
  padding: 0 17px;
  border: 1px solid transparent;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 650;
}

.primary {
  color: #fff;
  background: var(--vp-c-brand-3);
}

.primary:hover {
  background: var(--vp-c-brand-2);
}

.secondary {
  border-color: var(--blog-border);
  color: var(--vp-c-brand-1);
  background: #fff;
}

.secondary:hover,
.note-link:hover {
  border-color: #98b9e8;
  background: #f6faff;
}

.hero-art {
  display: grid;
  place-items: center;
  padding: 20px;
}

.avatar-ring {
  width: min(100%, 248px);
  border: 7px solid #fff;
  border-radius: 50%;
  box-shadow: 0 0 0 1px #c5dcfa, 0 0 0 15px #d7e8ff8c, 0 18px 38px #2d5d9733;
}

.avatar-ring img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  border-radius: 50%;
  object-fit: cover;
}

.recent-notes {
  margin-top: 42px;
}

.section-header,
.note-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.section-header {
  margin-bottom: 16px;
}

.section-header h2 {
  font-size: 24px;
  font-weight: 750;
}

.section-header a,
.note-arrow {
  color: var(--vp-c-brand-1);
  font-size: 14px;
}

.section-header a:hover {
  text-decoration: underline;
}

.note-link {
  padding: 18px 24px;
  border: 1px solid var(--blog-border);
  border-radius: 14px;
}

.note-link h3 {
  font-size: 16px;
  font-weight: 700;
}

.note-link p {
  margin-top: 3px;
  color: var(--vp-c-text-2);
  font-size: 14px;
}

@media (max-width: 760px) {
  .blog-home {
    width: calc(100% - 32px);
    padding: 24px 0 48px;
  }

  .blog-hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    padding: 30px 22px;
    border-radius: 20px;
    text-align: center;
  }

  .blog-hero::before {
    mask-image: linear-gradient(transparent 42%, #000);
  }

  h1 {
    font-size: clamp(27px, 7.8vw, 42px);
  }

  .intro {
    margin-inline: auto;
  }

  .hero-actions {
    justify-content: center;
    margin-top: 24px;
  }

  .hero-art {
    padding: 8px 14px 14px;
  }

  .avatar-ring {
    width: min(52%, 164px);
  }

  .recent-notes {
    margin-top: 30px;
  }
}
</style>
