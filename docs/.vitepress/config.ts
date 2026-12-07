import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '批评小笨蛋的空间',
  description: '我的技术笔记，记录学习与工程实践。',
  appearance: false,
  head: [['link', { rel: 'icon', type: 'image/jpeg', href: '/avatar.jpg' }]],
  themeConfig: {
    logo: '/avatar.jpg',
    nav: [
      { text: '首页', link: '/' },
      { text: '学习笔记', link: '/notes/', activeMatch: '^/(notes/|hello(?:\\.html)?$)' },
      { text: '开源项目', link: '/projects/' },
      { text: '关于作者', link: '/about/' },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/lcliu420' }],
    outline: { label: '本页目录' },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',
    skipToContentLabel: '跳转到内容',
  },
})
