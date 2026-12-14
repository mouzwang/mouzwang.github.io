---
layout: doc
title: 归档
description: 按年份归档浏览王鱼（mouzwang）的全部技术文章与思考记录。
editLink: false
lastUpdated: false
sidebar: false
prev: false
next: false
---

<h1 class="visually-hidden">文章时间归档</h1>

<div class="archive-summary">
  共 <strong>{{ posts.length }}</strong> 篇文章，横跨 <strong>{{ postGroups.size }}</strong> 个写作年份
</div>

<template v-for="[year, postGroup] in postGroups" :key="year">
  <h2 :id="year" class="archive-year-heading">
    <a
      class="header-anchor"
      :href="`#${year}`"
      :aria-label="`Permalink to &quot;${year}&quot;`"
    >​</a>
    <span class="post-year hollow-text">{{ year }}</span>
  </h2>

  <ul class="archive-list">
    <li v-for="post in postGroup" :key="post.url" class="post-row">
      <a class="post-link" :href="post.url">{{ post.title }}</a>
      <span class="post-row-right">
        <span class="post-cat">{{ post.category }}</span>
        <time class="post-date" :datetime="post.date.iso">{{ post.date.monthDay }}</time>
      </span>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { data as posts, type PostItem } from './.vitepress/theme/posts.data.mts'

const postGroups = computed(() => {
  const groups = new Map<string, PostItem[]>()
  for (const post of posts) {
    const year = post.date.year
    if (!groups.has(year)) groups.set(year, [])
    groups.get(year)!.push(post)
  }
  return groups
})
</script>

<style scoped>
.archive-summary {
  margin-bottom: 42px;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
}

.archive-year-heading {
  position: relative;
  margin-top: 72px;
  margin-bottom: 18px;
  padding-top: 0;
  border-top: 0;
  min-height: 54px;
  z-index: 1;
}

.archive-year-heading:first-of-type {
  margin-top: 28px;
}

.post-year {
  position: absolute;
  top: -12px;
  left: -8px;
  z-index: -1;
  opacity: 0.16;
  font-size: 84px;
  font-weight: 900;
  line-height: 1;
  white-space: nowrap;
}

@media (max-width: 560px) {
  .post-year {
    font-size: 62px;
  }
}

.archive-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.post-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 4px;
  border-bottom: 1px dashed color-mix(in srgb, var(--vp-c-divider) 75%, transparent);
}

.post-row:last-child {
  border-bottom: 0;
}

.post-link {
  font-size: 15.5px;
  font-weight: 450;
  color: var(--vp-c-brand-1);
  line-height: 1.55;
}

.post-row-right {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.post-cat {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

@media (max-width: 560px) {
  .post-cat {
    display: none;
  }
}

.post-date {
  font: 400 13px var(--vp-font-family-mono);
  color: var(--vp-c-text-2);
  opacity: 0.72;
}
</style>
