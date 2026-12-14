import path from 'node:path'
import { writeFileSync } from 'node:fs'
import { defineConfig, createContentLoader, type SiteConfig } from 'vitepress'
import { Feed } from 'feed'

const SITE_URL = 'https://mouzwang.github.io'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Mouzwang',
  titleTemplate: ':title | Mouzwang · 王鱼',
  description: '王鱼（mouzwang）的个人博客与作品集：从大数据底层架构到 iOS 独立开发，记录工程实践、工具创造与生活思考。',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: SITE_URL,
  },

  head: [
    ['meta', { name: 'color-scheme', content: 'light dark' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: 'Mouzwang RSS Feed', href: '/feed.xml' }],
    ['meta', { name: 'author', content: '王鱼 (mouzwang)' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Mouzwang · 王鱼' }],
    ['meta', { property: 'og:title', content: '把热爱，做成日常工具 | Mouzwang' }],
    ['meta', { property: 'og:description', content: '王鱼（mouzwang）的个人博客与作品集：从大数据底层架构到 iOS 独立开发，记录工程实践、工具创造与生活思考。' }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/images/avatar.jpg` }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=JetBrains+Mono:wght@400;500&family=Noto+Serif+SC:wght@600;900&display=swap',
      },
    ],
  ],

  markdown: {
    lineNumbers: false,
    theme: {
      light: 'github-light',
      dark: 'github-dark',
    },
  },

  themeConfig: {
    siteTitle: 'Mouzwang',
    nav: [
      { text: '首页', link: '/' },
      { text: '博客', link: '/blog' },
      { text: '归档', link: '/archive' },
      { text: '项目', link: '/projects' },
      { text: '关于', link: '/about' },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/mouzwang', ariaLabel: 'GitHub' },
      {
        icon: {
          svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="6.18" cy="17.82" r="2.18"/><path d="M4 4.44v2.83c7.03 0 12.73 5.7 12.73 12.73h2.83c0-8.59-6.97-15.56-15.56-15.56zm0 5.66v2.83c3.9 0 7.07 3.17 7.07 7.07h2.83c0-5.47-4.43-9.9-9.9-9.9z"/></svg>',
        },
        link: '/feed.xml',
        ariaLabel: 'RSS 订阅',
      },
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文章',
            buttonAriaLabel: '搜索文章',
          },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除搜索条件',
            displayDetails: '显示详细列表',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },

    outline: {
      level: [2, 3],
      label: '当前页面',
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'medium',
      },
    },

    darkModeSwitchLabel: '外观切换',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',

    footer: {
      message: '基于 VitePress 构建 · 长期主义，持续打磨',
      copyright: `Copyright © 2019–${new Date().getFullYear()} 王鱼 (mouzwang)`,
    },
  },

  buildEnd: async (config: SiteConfig) => {
    const feed = new Feed({
      title: 'Mouzwang · 王鱼的个人博客',
      description: '从大数据底层架构到 iOS 独立开发，记录工程实践、工具创造与生活思考。',
      id: SITE_URL,
      link: SITE_URL,
      language: 'zh-CN',
      image: `${SITE_URL}/images/avatar.jpg`,
      favicon: `${SITE_URL}/favicon.png`,
      copyright: `Copyright © 2019–${new Date().getFullYear()} 王鱼 (mouzwang)`,
      feedLinks: {
        rss: `${SITE_URL}/feed.xml`,
      },
      author: {
        name: '王鱼 (mouzwang)',
        link: 'https://github.com/mouzwang',
      },
    })

    const posts = await createContentLoader('posts/*.md', {
      excerpt: true,
      render: true,
    }).load()

    posts.sort(
      (a, b) =>
        +new Date(b.frontmatter.date as string) -
        +new Date(a.frontmatter.date as string),
    )

    for (const { url, excerpt, frontmatter, html } of posts) {
      if (frontmatter.draft) continue
      feed.addItem({
        title: frontmatter.title,
        id: `${SITE_URL}${url}`,
        link: `${SITE_URL}${url}`,
        description: frontmatter.description || excerpt || '',
        content: html,
        author: [
          {
            name: '王鱼 (mouzwang)',
            link: 'https://github.com/mouzwang',
          },
        ],
        date: new Date(frontmatter.date),
      })
    }

    writeFileSync(path.join(config.outDir, 'feed.xml'), feed.rss2())
  },
})
