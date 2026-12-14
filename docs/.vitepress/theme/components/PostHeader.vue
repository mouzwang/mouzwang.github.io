<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute } from 'vitepress'
import { data as posts } from '../posts.data.mts'

const { frontmatter } = useData()
const route = useRoute()

const isPost = computed(() => route.path.startsWith('/posts/'))

const matchedPost = computed(() => {
  const normalized = route.path.replace(/\.html$/, '')
  return posts.find((p) => p.url.replace(/\.html$/, '') === normalized)
})

const displayDate = computed(() => {
  if (matchedPost.value) return matchedPost.value.date.string
  if (!frontmatter.value.date) return ''
  const d = new Date(frontmatter.value.date)
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`
})

const tags = computed<string[]>(() =>
  Array.isArray(frontmatter.value.tags) ? frontmatter.value.tags : [],
)
</script>

<template>
  <div v-if="isPost" class="post-header-wrap">
    <div class="post-back-bar">
      <a class="post-back-link" href="/blog">
        <span aria-hidden="true">←</span>
        <span>返回博客列表</span>
      </a>
    </div>
    <div class="post-doc-meta">
      <time v-if="displayDate" :datetime="matchedPost?.date.iso">{{ displayDate }}</time>
      <template v-if="frontmatter.category">
        <span class="meta-sep" aria-hidden="true">/</span>
        <span>{{ frontmatter.category }}</span>
      </template>
      <template v-if="matchedPost?.readingMinutes">
        <span class="meta-sep" aria-hidden="true">/</span>
        <span>约 {{ matchedPost.readingMinutes }} 分钟阅读</span>
      </template>
      <div v-if="tags.length" class="post-doc-tags">
        <span v-for="tag in tags" :key="tag" class="post-doc-tag">{{ tag }}</span>
      </div>
    </div>
  </div>
</template>
