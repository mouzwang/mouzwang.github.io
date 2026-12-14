---
layout: doc
title: 个人项目
description: 王鱼（mouzwang）的个人独立项目展示：爱情工具箱（LoveTool）iOS 原生应用与个人数字花园。
editLink: false
lastUpdated: false
sidebar: false
prev: false
next: false
---

# 个人项目

从一个日常里反复遇到的小痛点出发，把它做成每天都能顺手打开的工具。这里记录我正在维护的个人作品与工程实践。

## 01 · 爱情工具箱（LoveTool）

<div class="project-hero-banner">
  <img src="/images/projects/lovetool-icon.png" alt="爱情工具箱 LoveTool 应用图标" width="96" height="96" />
  <div class="project-hero-info">
    <div class="project-badges">
      <span>SwiftUI</span>
      <span>SwiftData (V4)</span>
      <span>iOS 17+</span>
      <span>WidgetKit</span>
      <span>本地优先</span>
    </div>
    <p>
      使用 <strong>SwiftUI</strong> 与 <strong>SwiftData</strong> 构建的原生 iOS 生活工具箱。首页收敛了「记账」「回忆」与「改进自己」三个高频生活场景，以清晰的数据边界和流畅的原生体验为核心原则持续迭代。
    </p>
    <div class="project-links-row">
      <a class="proj-btn-primary" href="https://github.com/mouzwang/LoveTool" target="_blank" rel="noopener noreferrer">
        GitHub 仓库 ↗
      </a>
      <a class="proj-btn-secondary" href="/posts/2026-12-14-lovetool-ios-local-first-architecture">
        阅读架构笔记 →
      </a>
      <a class="proj-btn-secondary" href="/posts/2026-12-12-suishouji-migration-and-category-system">
        随手记迁移设计 →
      </a>
    </div>
  </div>
</div>

### 核心功能模块

<div class="feature-grid">
  <div class="feature-item">
    <h4>多账本与 AI 记账</h4>
    <p>支持多账本、多资产账户、收支统计、交易录入与编辑、周期记账、退款与交易元数据。支持复用用户自配的 AI 模型，实现对话式记账与截图快捷入口。</p>
  </div>
  <div class="feature-item">
    <h4>162 项分类与随手记迁移</h4>
    <p>内置 14 个支出一级 + 122 个支出二级、3 个收入一级 + 23 个收入二级完整分类体系与专用图标，支持随手记表格幂等导入、导入撤回保护与局域网同步。</p>
  </div>
  <div class="feature-item">
    <h4>地图与地球回忆</h4>
    <p>通过地图标记、地球视角与照片编辑收藏共同走过的足迹与生活片段，所有回忆素材完整保存在本机。</p>
  </div>
  <div class="feature-item">
    <h4>改进自己与桌面组件</h4>
    <p>支持导入个人经验文本并本地检索，基于来源进行对话并在确认后保存复盘；搭配语音快捷指令与中号桌面组件，在主屏幕即可回顾精简建议。</p>
  </div>
</div>

### 数据隐私边界与工程实践

- **本地优先（Local-First）**：账务数据、经验原文、回忆照片与完整对话均保存在设备本地；桌面组件仅读取本地结果快照。在线 AI 能力仅在用户启用后向当前自配模型服务商发送必要上下文。
- **可演进的数据层**：采用 `SwiftData` 显式版本迁移计划（`V2 -> V3 -> V4`），并在领域层通过 `LedgerMath` 与 `LedgerScope` 保障财务精度与跨账本转账可见性。
- **Personal Team 自动续签**：配套 `scripts/auto_resign.sh` 工具链，在描述文件临期且真机可达时自动构建、校验并无感覆盖安装，完整保留现有本地数据容器。

---

## 02 · Mouzwang 数字花园（本站）

基于 **VitePress + Vue 3 + TypeScript** 构建的个人博客与作品集，受 [Justin3go](https://justin3go.com/) 的纸感编辑美学启发，结合个人经历重新组织结构：

- **视觉与交互**：浅色钴蓝 + 深色暖金双主题、纸感撕边标题条、故事分镜吸顶导航、空心宋体水印博客流与年份归档页。
- **阅读体验**：内置本地中文全文搜索（`⌘K`）、按标签即时筛选、阅读时间估算、自动生成的 `feed.xml` RSS 订阅与 `sitemap.xml`。
- **自动化发布**：通过 GitHub Actions 在每次推送 `master` 分支后自动构建并部署到 GitHub Pages。

- 仓库地址：[github.com/mouzwang/mouzwang.github.io](https://github.com/mouzwang/mouzwang.github.io)
- 重构记录：[时隔七年重构个人博客：从 Hexo 迁移到 VitePress 与极简编辑美学](/posts/2026-12-10-rebuilding-personal-blog-with-vitepress)

<style scoped>
.project-hero-banner {
  display: flex;
  align-items: flex-start;
  gap: 22px;
  padding: 24px;
  margin: 20px 0 28px;
  border-radius: 14px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.project-hero-banner img {
  width: 92px;
  height: 92px;
  border-radius: 22px;
  flex-shrink: 0;
  border: 1px solid var(--vp-c-border);
  box-shadow: var(--paper-shadow);
}

.project-hero-info {
  flex: 1;
  min-width: 0;
}

.project-hero-info p {
  margin: 10px 0 16px;
  font-size: 14.5px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

.project-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.project-badges span {
  padding: 2px 10px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  font: 500 11.5px var(--vp-font-family-mono);
  color: var(--vp-c-brand-1);
}

.project-links-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.proj-btn-primary {
  display: inline-flex;
  align-items: center;
  min-block-size: 36px;
  padding: 0 16px;
  border-radius: 8px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg) !important;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none !important;
}

.proj-btn-secondary {
  display: inline-flex;
  align-items: center;
  min-block-size: 36px;
  padding: 0 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1) !important;
  font-size: 13.5px;
  text-decoration: none !important;
}

.proj-btn-secondary:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1) !important;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin: 18px 0 28px;
}

.feature-item {
  padding: 18px 20px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.feature-item h4 {
  margin: 0 0 8px;
  font-size: 15px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.feature-item p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

@media (max-width: 640px) {
  .project-hero-banner {
    flex-direction: column;
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>
