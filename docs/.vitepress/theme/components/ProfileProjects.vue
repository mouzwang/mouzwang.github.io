<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import LoveToolPreview from './LoveToolPreview.vue'
import BlogPreview from './BlogPreview.vue'

const reducedMotion = ref(false)
const dialogRef = ref<HTMLDialogElement | null>(null)
let motionQuery: MediaQueryList | undefined

function syncMotion() {
  reducedMotion.value = motionQuery?.matches ?? false
}

function handlePointerMove(event: PointerEvent) {
  if (reducedMotion.value || (event.pointerType && event.pointerType !== 'mouse')) return
  const el = event.currentTarget as HTMLElement | null
  if (!el) return
  const rect = el.getBoundingClientRect()
  if (!rect.width || !rect.height) return
  const x = Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5))
  const y = Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5))
  el.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`)
  el.style.setProperty('--tilt-y', `${(x * 5).toFixed(2)}deg`)
}

function resetPointer(event: PointerEvent) {
  const el = event.currentTarget as HTMLElement | null
  if (!el) return
  el.style.removeProperty('--tilt-x')
  el.style.removeProperty('--tilt-y')
}

function openLoveToolModal() {
  dialogRef.value?.showModal()
}

function closeLoveToolModal() {
  dialogRef.value?.close()
}

// Progressive fallback for closedby="any" in browsers without native support
let pressedOutside = false
function isOutsideDialog(e: PointerEvent, dialog: HTMLDialogElement) {
  const r = dialog.getBoundingClientRect()
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
}
function onDialogPointerDown(e: PointerEvent) {
  if ('closedBy' in HTMLDialogElement.prototype) return
  if (dialogRef.value) pressedOutside = isOutsideDialog(e, dialogRef.value)
}
function onDialogPointerUp(e: PointerEvent) {
  if ('closedBy' in HTMLDialogElement.prototype) return
  if (dialogRef.value && pressedOutside && isOutsideDialog(e, dialogRef.value)) {
    dialogRef.value.close()
  }
  pressedOutside = false
}

const moreProjects = [
  {
    name: 'LoveTool · 随手记迁移与 162 项分类引擎',
    url: '/posts/2026-12-12-suishouji-migration-and-category-system',
    external: false,
    description: '支持随手记表格幂等导入、导入撤回保护与 14 个支出大类 + 122 个二级分类的无损原位升级。',
  },
  {
    name: 'LoveTool · iOS Personal Team 自动续签脚本',
    url: 'https://github.com/mouzwang/LoveTool#真机安装与自动续签',
    external: true,
    description: '描述文件临期检测、设备可达校验与保留数据容器的无感覆盖安装工具链。',
  },
  {
    name: '大数据工程与源码剖析笔记集',
    url: '/archive',
    external: false,
    description: '围绕 Spark 启动 RPC 流程源码、Spark Streaming 整合 SQL 与 Hive 代理键数据倾斜的一线排查沉淀。',
  },
]

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  syncMotion()
  motionQuery.addEventListener('change', syncMotion)
})

onUnmounted(() => {
  motionQuery?.removeEventListener('change', syncMotion)
})
</script>

<template>
  <div class="profile-projects">
    <div class="profile-project-grid">
      <!-- Project 01: LoveTool -->
      <article class="profile-project-card">
        <a
          class="profile-project-media-link"
          href="https://github.com/mouzwang/LoveTool"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="在 GitHub 查看 爱情工具箱 LoveTool"
        >
          <div class="profile-project-media" @pointermove="handlePointerMove" @pointerleave="resetPointer">
            <LoveToolPreview />
          </div>
        </a>
        <div class="profile-project-copy">
          <div class="profile-project-caption" aria-hidden="true">
            <span class="profile-project-number">01</span>
            <span class="profile-project-domain">github.com/mouzwang/LoveTool</span>
          </div>
          <div class="profile-project-title">
            <a href="https://github.com/mouzwang/LoveTool" target="_blank" rel="noopener noreferrer">
              <strong>爱情工具箱 · LoveTool</strong>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p>
            使用 SwiftUI 与 SwiftData 构建的本地优先 iOS 生活工具箱，集成多账本 AI 记账、地图与地球回忆、经验检索复盘、语音快捷指令与桌面小组件。
          </p>
          <div class="project-card-actions">
            <button type="button" class="project-chip-btn" @click="openLoveToolModal">
              快速预览架构
            </button>
            <a class="project-chip-link" href="/projects">
              完整介绍 <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </article>

      <!-- Project 02: Personal Blog -->
      <article class="profile-project-card">
        <a
          class="profile-project-media-link"
          href="https://github.com/mouzwang/mouzwang.github.io"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="在 GitHub 查看 Mouzwang 个人博客源码"
        >
          <div class="profile-project-media" @pointermove="handlePointerMove" @pointerleave="resetPointer">
            <BlogPreview />
          </div>
        </a>
        <div class="profile-project-copy">
          <div class="profile-project-caption" aria-hidden="true">
            <span class="profile-project-number">02</span>
            <span class="profile-project-domain">mouzwang.github.io</span>
          </div>
          <div class="profile-project-title">
            <a href="https://github.com/mouzwang/mouzwang.github.io" target="_blank" rel="noopener noreferrer">
              <strong>Mouzwang 数字花园</strong>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p>
            基于 VitePress 打造的纸感编辑美学个人博客，内置本地全文检索、空心水印时间流、自动 RSS 订阅与 GitHub Actions 持续部署。
          </p>
          <div class="project-card-actions">
            <a class="project-chip-link" href="/posts/2026-12-10-rebuilding-personal-blog-with-vitepress">
              设计手记 <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </article>
    </div>

    <section class="profile-more-projects" aria-labelledby="more-projects-title">
      <h3 id="more-projects-title">更多实践与模块</h3>
      <ul class="profile-project-list">
        <li v-for="item in moreProjects" :key="item.name">
          <a
            class="profile-project-row"
            :href="item.url"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener noreferrer' : undefined"
          >
            <span class="profile-project-row-name">
              <strong>{{ item.name }}</strong>
              <span class="profile-project-row-arrow" aria-hidden="true">{{ item.external ? '↗' : '→' }}</span>
            </span>
            <span class="profile-project-row-description">{{ item.description }}</span>
          </a>
        </li>
      </ul>
    </section>

    <!-- Native Modal Dialog for LoveTool Quick Preview (Modern Web Guidance) -->
    <dialog
      ref="dialogRef"
      class="lovetool-dialog"
      closedby="any"
      aria-labelledby="lt-dialog-title"
      @pointerdown="onDialogPointerDown"
      @pointerup="onDialogPointerUp"
    >
      <div class="lt-dialog-inner">
        <header class="lt-dialog-header">
          <div class="lt-dialog-brand">
            <img src="/images/projects/lovetool-icon.png" alt="LoveTool 应用图标" width="48" height="48" />
            <div>
              <h1 id="lt-dialog-title">爱情工具箱（LoveTool）</h1>
              <p>SwiftUI · SwiftData (Schema V4) · iOS 17+ · 本地优先</p>
            </div>
          </div>
          <button
            type="button"
            class="lt-dialog-close"
            aria-label="关闭窗口"
            autofocus
            @click="closeLoveToolModal"
          >
            ×
          </button>
        </header>

        <div class="lt-dialog-body">
          <p class="lt-dialog-lead">
            一款面向日常生活的原生 iOS 工具箱，把「记账」「回忆」与「改进自己」三个高频生活场景收敛在克制、本地优先的数据边界内。
          </p>

          <div class="lt-dialog-grid">
            <div class="lt-dialog-cell">
              <h2>多账本与 AI 记账</h2>
              <p>支持多账本、资产账户、周期记账、退款与收支统计；复用自配模型支持对话记账与截图快捷入口，兼容随手记 162 项分类与幂等导入。</p>
            </div>
            <div class="lt-dialog-cell">
              <h2>地图与地球回忆</h2>
              <p>用地图、3D 地球与照片卡片收藏共同走过的地点与日常，全部回忆素材保存在本机。</p>
            </div>
            <div class="lt-dialog-cell">
              <h2>改进自己与桌面组件</h2>
              <p>导入个人经验文本并本地检索，基于来源进行对话与确认后保存复盘；配合语音快捷指令与中号桌面组件展示精简建议。</p>
            </div>
            <div class="lt-dialog-cell">
              <h2>数据边界与工程保障</h2>
              <p>原文、账务与完整对话不上传第三方云端；内置局域网同步、SwiftData V2→V4 显式迁移及 Personal Team 自动续签脚本。</p>
            </div>
          </div>
        </div>

        <footer class="lt-dialog-footer">
          <a class="lt-dialog-cta" href="https://github.com/mouzwang/LoveTool" target="_blank" rel="noopener noreferrer">
            前往 GitHub 仓库 ↗
          </a>
          <a class="lt-dialog-secondary" href="/posts/2026-12-14-lovetool-ios-local-first-architecture" @click="closeLoveToolModal">
            阅读架构拆解文章 →
          </a>
        </footer>
      </div>
    </dialog>
  </div>
</template>

<style scoped>
.profile-projects {
  width: 100%;
  margin: 28px 0 12px;
}

.profile-project-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px 24px;
}

@media (max-width: 720px) {
  .profile-project-grid {
    grid-template-columns: 1fr;
  }
}

.profile-project-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.profile-project-media-link {
  display: block;
  text-decoration: none;
}

.profile-project-media {
  perspective: 900px;
  transition: transform 0.22s ease;
  transform: rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg));
}

.profile-project-copy {
  padding: 0 2px;
}

.profile-project-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font: 500 11px var(--vp-font-family-mono);
  color: var(--vp-c-text-3);
  margin-bottom: 6px;
}

.profile-project-number {
  color: var(--vp-c-brand-1);
}

.profile-project-title a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 17px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: color 0.18s ease;
}

.profile-project-title a:hover {
  color: var(--vp-c-brand-1);
}

.profile-project-copy > p {
  margin: 6px 0 0;
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

.project-card-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 12px;
}

.project-chip-btn,
.project-chip-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-block-size: 30px;
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: border-color 0.18s ease, color 0.18s ease, background-color 0.18s ease;
}

.project-chip-btn:hover,
.project-chip-link:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.profile-more-projects {
  margin-top: 40px;
}

.profile-more-projects h3 {
  position: relative;
  display: inline-block;
  margin: 0 0 20px;
  padding: 0 2px 7px;
  color: var(--vp-c-text-1);
  font-size: 17px;
  font-weight: 600;
  line-height: 1.4;
}

.profile-more-projects h3::after {
  content: '';
  position: absolute;
  left: 0;
  right: -6px;
  bottom: 1px;
  height: 5px;
  border-bottom: 2px solid color-mix(in srgb, var(--vp-c-brand-1) 48%, transparent);
  border-radius: 0 0 50% 35%;
  transform: rotate(-1.5deg);
}

.profile-project-list {
  display: grid;
  gap: 10px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.profile-project-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 13px 16px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  text-decoration: none;
  transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;
}

.profile-project-row:hover {
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 45%, var(--vp-c-divider));
  background: var(--vp-c-bg-soft);
}

.profile-project-row-name {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 14.5px;
  color: var(--vp-c-text-1);
}

.profile-project-row-name strong {
  font-weight: 600;
}

.profile-project-row-arrow {
  color: var(--vp-c-text-3);
  transition: color 0.18s ease, transform 0.18s ease;
}

.profile-project-row:hover .profile-project-row-arrow {
  color: var(--vp-c-brand-1);
  transform: translate(2px, -1px);
}

.profile-project-row-description {
  font-size: 13px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

/* Modal Dialog Styling */
.lt-dialog-inner {
  padding: 24px 26px;
}

.lt-dialog-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.lt-dialog-brand {
  display: flex;
  align-items: center;
  gap: 14px;
}

.lt-dialog-brand img {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
}

.lt-dialog-brand h1 {
  margin: 0;
  font-size: 19px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.lt-dialog-brand p {
  margin: 4px 0 0;
  font: 500 12px var(--vp-font-family-mono);
  color: var(--vp-c-text-2);
}

.lt-dialog-close {
  display: grid;
  place-items: center;
  min-inline-size: 34px;
  min-block-size: 34px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}

.lt-dialog-close:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.lt-dialog-body {
  padding: 18px 0;
}

.lt-dialog-lead {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

.lt-dialog-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

@media (max-width: 560px) {
  .lt-dialog-grid {
    grid-template-columns: 1fr;
  }
}

.lt-dialog-cell {
  padding: 14px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.lt-dialog-cell h2 {
  margin: 0 0 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.lt-dialog-cell p {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.lt-dialog-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid var(--vp-c-divider);
}

.lt-dialog-cta {
  display: inline-flex;
  align-items: center;
  min-block-size: 38px;
  padding: 0 18px;
  border-radius: 8px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg) !important;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
}

.lt-dialog-secondary {
  display: inline-flex;
  align-items: center;
  min-block-size: 38px;
  padding: 0 14px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
  color: var(--vp-c-text-1);
  font-size: 13.5px;
  font-weight: 500;
  text-decoration: none;
}

.lt-dialog-secondary:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
</style>
