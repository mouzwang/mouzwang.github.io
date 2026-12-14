<script setup lang="ts">
const items = [
  {
    time: '2026 — 至今',
    title: '独立生活工具与 AI 工作流实践',
    description:
      '持续打磨 SwiftUI + SwiftData 原生 iOS 应用 LoveTool（爱情工具箱），把多账本 AI 记账、地图回忆与自我复盘沉淀为本地优先的日常工具，并重构个人博客为全新数字花园。',
    current: true,
  },
  {
    time: '2020 — 2025',
    title: '工程沉淀与跨栈探索',
    description:
      '在复杂数据工程与业务系统实践中打磨架构设计、性能优化与工程自动化能力，并逐步向移动端原生开发与 AI 辅助编程工作流延伸。',
    current: false,
  },
  {
    time: '2019',
    title: '大数据源码深潜与博客启程',
    description:
      '在 GitHub Pages 搭起第一版个人技术博客，系统记录 Spark 启动流程源码剖析、Spark Streaming 整合 SQL 与 Hive 代理键数据倾斜的一线排障总结。',
    current: false,
  },
  {
    time: '2018',
    title: '走进开源社区',
    description:
      '注册 GitHub（mouzwang），开始习惯用代码与公开笔记收藏每一次折腾与成长。',
    current: false,
  },
]
</script>

<template>
  <ol class="profile-timeline">
    <li v-for="item in items" :key="item.time" :class="{ current: item.current }">
      <span class="timeline-axis" aria-hidden="true">
        <span class="timeline-dot"></span>
      </span>
      <div class="timeline-content">
        <time>{{ item.time }}</time>
        <strong>{{ item.title }}</strong>
        <p>{{ item.description }}</p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.profile-timeline {
  list-style: none;
  margin: 0;
  padding: 0;
}

.profile-timeline li {
  position: relative;
  display: grid;
  grid-template-columns: 20px 1fr;
  gap: 14px;
  padding-bottom: 28px;
}

.profile-timeline li:last-child {
  padding-bottom: 0;
}

.timeline-axis {
  position: relative;
  display: flex;
  justify-content: center;
}

.timeline-axis::after {
  content: '';
  position: absolute;
  top: 14px;
  bottom: -28px;
  width: 1px;
  background: var(--vp-c-divider);
}

.profile-timeline li:last-child .timeline-axis::after {
  display: none;
}

.timeline-dot {
  position: relative;
  z-index: 1;
  margin-top: 5px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1.5px solid var(--vp-c-text-3);
  background: var(--vp-c-bg);
}

.current .timeline-dot {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 4px var(--vp-c-brand-soft);
}

.timeline-content time {
  display: block;
  margin-bottom: 6px;
  font: 500 11px var(--vp-font-family-mono);
  color: var(--vp-c-text-3);
}

.current .timeline-content time {
  color: var(--vp-c-brand-1);
}

.timeline-content strong {
  display: block;
  font-size: 15.5px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

.timeline-content p {
  margin: 6px 0 0;
  font-size: 13.5px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}
</style>
