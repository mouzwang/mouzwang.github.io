# Mouzwang · 王鱼的个人博客

> 把热爱，做成日常工具。  
> 在线访问：[https://mouzwang.github.io](https://mouzwang.github.io)

基于 **VitePress + Vue 3 + TypeScript** 构建的个人博客与作品集，视觉与阅读流灵感参考 [Justin3go](https://justin3go.com/)，融合纸感编辑美学、个人项目展示（[LoveTool](https://github.com/mouzwang/LoveTool)）、空心水印文章流、本地全文搜索与自动 RSS 订阅。

## 主要特性

- **编辑纸感首页**：撕边纸条主标题、故事分镜吸顶章节条、交替图文排布，串联作品、工程理念、成长经历、近期文章与联系方式。
- **LoveTool 专属展示**：支持首页卡片展示、原生 `<dialog>` 架构速览与独立的 `/projects` 深度介绍页。
- **极简博客与归档流**：`/blog` 支持大号空心宋体日期水印、标签即时筛选与阅读时间估算；`/archive` 按年份聚合全部文章。
- **双主题与无障碍**：浅色钴蓝 / 深色暖金自动跟随系统偏好并支持手动切换；尊重 `prefers-reduced-motion`。
- **自动化发布**：内置 `feed.xml`（RSS 2.0）与 `sitemap.xml` 自动生成，推送 `master` 分支即通过 GitHub Actions 自动部署至 GitHub Pages。

## 本地开发

需要 Node.js 20+（推荐 Node 22）。

```bash
npm install
npm run dev      # 启动本地开发预览
npm run build    # 构建生产静态文件至 docs/.vitepress/dist
npm run preview  # 本地预览生产构建结果
```

## 新增文章

在 `docs/posts/` 目录下新建 Markdown 文件（例如 `docs/posts/2026-12-20-my-note.md`），添加如下 Frontmatter 即可自动出现在首页、博客列表、归档页与 RSS 订阅源中：

```markdown
---
title: 文章标题
date: 2026-12-20
category: 独立开发
tags:
  - iOS
  - 工程实践
description: 一段简洁清晰的摘要说明。
---

# 文章标题

正文内容……
```
