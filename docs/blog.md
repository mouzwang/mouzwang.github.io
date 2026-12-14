---
layout: doc
title: 博客
description: 王鱼（mouzwang）的技术博客，记录 iOS 独立开发、LoveTool 架构演进、Spark/Hive 大数据源码与工程实践。
editLink: false
lastUpdated: false
sidebar: false
prev: false
next: false
---

<div class="blog-intro">
  <h1 class="visually-hidden">博客文章列表</h1>
  <p class="blog-summary">
    共收录 <strong>{{ posts.length }}</strong> 篇文章 · 覆盖 iOS 独立开发、大数据源码剖析与工程随笔
  </p>
  <div class="tag-filter-bar" role="group" aria-label="按标签筛选文章">
    <button
      type="button"
      class="filter-pill"
      :class="{ active: activeTag === '' }"
      :aria-pressed="activeTag === ''"
      @click="selectTag('')"
    >
      全部 <span>{{ posts.length }}</span>
    </button>
    <button
      v-for="[tag, count] in tagStats"
      :key="tag"
      type="button"
      class="filter-pill"
      :class="{ active: activeTag === tag }"
      :aria-pressed="activeTag === tag"
      @click="selectTag(tag)"
    >
      {{ tag }} <span>{{ count }}</span>
    </button>
  </div>
</div>

<template v-for="(post, idx) in curPosts" :key="post.url">
  <div class="post-heading-wrap" :class="{ 'is-first': idx === 0 }">
    <div class="post-date hollow-text" aria-hidden="true">{{ post.date.string }}</div>
    <h2 :id="post.title" class="post-title">
      <a :href="post.url">{{ post.title }}</a>
      <a
        class="header-anchor"
        :href="`#${post.title}`"
        :aria-label="`Permalink to &quot;${post.title}&quot;`"
      >​</a>
    </h2>
  </div>
  <div class="post-tags-row">
    <span v-for="tag in post.tags" :key="tag" class="post-tag-pill">{{ tag }}</span>
    <span class="post-read-time">约 {{ post.readingMinutes }} 分钟</span>
  </div>
  <p v-if="post.description" class="post-excerpt">{{ post.description }}</p>
</template>

<div v-if="totalPages > 1" class="pagination-bar" role="navigation" aria-label="文章分页">
  <button
    type="button"
    class="page-btn"
    :disabled="current <= 1"
    @click="goPage(current - 1)"
  >
    ← 上一页
  </button>
  <span class="page-indicator">第 {{ current }} / {{ totalPages }} 页</span>
  <button
    type="button"
    class="page-btn"
    :disabled="current >= totalPages"
    @click="goPage(current + 1)"
  >
    下一页 →
  </button>
</div>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { data as posts } from './.vitepress/theme/posts.data.mts'

const activeTag = ref('')
const current = ref(1)
const pageSize = 10

const tagStats = computed(() => {
  const counts = new Map<string, number>()
  for (const post of posts) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) || 0) + 1)
    }
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1])
})

const filteredPosts = computed(() => {
  if (!activeTag.value) return posts
  return posts.filter((p) => p.tags.includes(activeTag.value))
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredPosts.value.length / pageSize)))

const curPosts = computed(() =>
  filteredPosts.value.slice((current.value - 1) * pageSize, current.value * pageSize),
)

function selectTag(tag: string) {
  activeTag.value = activeTag.value === tag ? '' : tag
  current.value = 1
}

function goPage(pageNum: number) {
  current.value = Math.max(1, Math.min(totalPages.value, pageNum))
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<style scoped>
.blog-intro {
  margin-bottom: 42px;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.blog-summary {
  margin: 0 0 14px;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
}

.tag-filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-block-size: 30px;
  padding: 3px 12px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 12.5px;
  cursor: pointer;
  transition: border-color 0.18s ease, color 0.18s ease, background-color 0.18s ease;
}

.filter-pill span {
  font: 500 11px var(--vp-font-family-mono);
  opacity: 0.68;
}

.filter-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.filter-pill.active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.post-heading-wrap {
  position: relative;
  margin-top: 68px;
  margin-bottom: 10px;
  z-index: 1;
}

.post-heading-wrap.is-first {
  margin-top: 34px;
}

.post-title {
  margin: 0 !important;
  padding-top: 0 !important;
  border-top: 0 !important;
}

.post-title > a:first-child {
  font-weight: 500;
  color: var(--vp-c-brand-1);
  line-height: 1.45;
}

.post-date {
  position: absolute;
  top: -28px;
  left: -10px;
  z-index: -1;
  opacity: 0.15;
  font-size: 74px;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

@media (max-width: 560px) {
  .post-date {
    font-size: 52px;
    top: -20px;
  }
}

.post-tags-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-bottom: 12px;
}

.post-tag-pill {
  display: inline-flex;
  align-items: center;
  padding: 2px 10px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  font-size: 12px;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg);
}

.post-read-time {
  margin-left: 4px;
  font: 400 12px var(--vp-font-family-mono);
  color: var(--vp-c-text-3);
}

.post-excerpt {
  margin: 0;
  font-size: 15px;
  line-height: 1.8;
  color: var(--vp-c-text-1);
}

.pagination-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 56px;
  padding-top: 24px;
  border-top: 1px solid var(--vp-c-divider);
}

.page-btn {
  min-block-size: 36px;
  padding: 6px 16px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
  cursor: pointer;
}

.page-btn:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.page-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.page-indicator {
  font: 500 12.5px var(--vp-font-family-mono);
  color: var(--vp-c-text-2);
}
</style>
