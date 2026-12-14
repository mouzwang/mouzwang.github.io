<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { data as posts } from '../posts.data.mts'
import PaperScene from './PaperScene.vue'
import ProfileProjects from './ProfileProjects.vue'
import ProfileTimeline from './ProfileTimeline.vue'

const page = ref<HTMLElement | null>(null)
const active = ref('projects')
const copiedEmail = ref(false)
const reducedMotion = ref(false)

let motionMedia: MediaQueryList | undefined
let scrollFrame = 0

const navItems = [
  { id: 'projects', num: '01', label: '作品' },
  { id: 'about', num: '02', label: '关于' },
  { id: 'journey', num: '03', label: '经历' },
  { id: 'writing', num: '04', label: '写作' },
  { id: 'contact', num: '05', label: '联系' },
]

const recentPosts = computed(() => posts.slice(0, 4))

const skillGroups = [
  {
    title: 'iOS 与独立应用',
    items: ['SwiftUI', 'SwiftData', 'WidgetKit', 'App Intents', 'XcodeGen'],
  },
  {
    title: '大数据与分布式计算',
    items: ['Apache Spark', 'Spark Streaming', 'Hive / HQL', 'Scala', '性能调优'],
  },
  {
    title: 'AI 应用与工程自动化',
    items: ['LLM Workflow', '对话式记账', '本地检索复盘', 'Shell / CI', 'GitHub Actions'],
  },
]

function updateActiveSection() {
  scrollFrame = 0
  if (!page.value) return
  let current = navItems[0].id
  for (const item of navItems) {
    const el = page.value.querySelector<HTMLElement>(`#${item.id}`)
    if (el && el.getBoundingClientRect().top < window.innerHeight * 0.42) {
      current = item.id
    }
  }
  active.value = current
}

function onScroll() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateActiveSection)
}

function jumpTo(event: MouseEvent, id: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
  event.preventDefault()
  const target = id === 'profile-top' ? page.value : page.value?.querySelector<HTMLElement>(`#${id}`)
  if (!target) return
  target.scrollIntoView({
    behavior: reducedMotion.value ? 'instant' : 'smooth',
    block: 'start',
  })
  history.replaceState(history.state, '', `#${id}`)
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText('mouzwang@qq.com')
    copiedEmail.value = true
    window.setTimeout(() => {
      copiedEmail.value = false
    }, 2400)
  } catch {
    window.location.href = 'mailto:mouzwang@qq.com'
  }
}

function syncMotion() {
  reducedMotion.value = motionMedia?.matches ?? false
}

onMounted(() => {
  motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)')
  syncMotion()
  motionMedia.addEventListener('change', syncMotion)
  updateActiveSection()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onUnmounted(() => {
  cancelAnimationFrame(scrollFrame)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  motionMedia?.removeEventListener('change', syncMotion)
})
</script>

<template>
  <main ref="page" id="profile-top" class="profile-home">
    <!-- Hero Spread -->
    <section class="home-hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <div class="identity">
          <img src="/images/avatar.jpg" alt="王鱼的头像" width="44" height="44" />
          <div>
            <p>Hi，我是王鱼（Mouzwang）。</p>
            <span>软件工程师 · 大数据 &amp; 独立工具探索者</span>
          </div>
        </div>

        <p class="hero-kicker">一些工程实践，一些生活工具，一直保持好奇。</p>

        <h1 id="hero-title">
          <span class="title-paper">把热爱，</span>
          <span class="title-paper hero-accent">做成日常工具。</span>
        </h1>

        <p class="hero-intro">写代码，也认真经营生活里的每一个细节。</p>
        <p class="hero-detail">
          从早年钻研 Spark / Hive 大数据底层源码，到如今用 SwiftUI 与 AI 打磨本地优先的 iOS 生活工具箱
          LoveTool。把好奇心做成可以打开使用的作品，把走过的路写成清晰可复盘的文字。
        </p>

        <div class="hero-links">
          <a class="primary-link" href="#projects" @click="jumpTo($event, 'projects')">
            看看我的作品 <span aria-hidden="true">↘</span>
          </a>
          <a class="secondary-link" href="/blog">
            阅读博客 <span aria-hidden="true">↗</span>
          </a>
        </div>

        <span class="hero-pencil" aria-hidden="true">
          <svg viewBox="0 0 220 45">
            <path d="M5 28 C 54 7, 113 38, 199 10 m -19 -2 20 2 -13 18" />
          </svg>
        </span>
      </div>

      <!-- Right Hero Editorial Paper Collage -->
      <div class="hero-art" aria-hidden="true">
        <div class="hero-paper-field"></div>
        <span class="hero-tape"></span>
        <div class="hero-stamp">
          <span>MOUZWANG</span>
          <span>CODE / BUILD / NOTES</span>
        </div>

        <div class="hero-portrait-frame">
          <div class="portrait-inner">
            <img src="/images/avatar.jpg" alt="" width="240" height="240" fetchpriority="high" />
          </div>
          <div class="portrait-meta">
            <span class="portrait-tag">SwiftUI · Spark · AI</span>
            <span class="portrait-name">王鱼 / mouzwang</span>
          </div>
        </div>

        <div class="hero-floating-badge">
          <img src="/images/projects/lovetool-icon.png" alt="" width="34" height="34" />
          <div>
            <strong>LoveTool</strong>
            <span>正在持续打磨中</span>
          </div>
        </div>

        <span class="hero-scribble">hello, world.</span>

        <div class="hero-scroll-caption">
          <div class="hero-counter">
            <span>01</span>
            <i></i>
            <span>05</span>
          </div>
          <p>你好，我是王鱼。</p>
          <span>向下滚动，故事继续 ↓</span>
        </div>
      </div>

      <div class="hero-footnote">
        <span>BUILD. EXPLORE. WRITE.</span>
        <span>长期主义，持续打磨。</span>
      </div>
    </section>

    <!-- Sticky Chapter Navigation -->
    <nav class="section-nav" aria-label="首页章节目录">
      <div class="chapter-caption" aria-hidden="true">
        <span class="chapter-cut"></span>
        <span>故事分镜</span>
      </div>
      <div class="section-links">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          :aria-current="active === item.id ? 'location' : undefined"
          @click="jumpTo($event, item.id)"
        >
          <span class="nav-number">{{ item.num }}</span>
          <span>{{ item.label }}</span>
        </a>
      </div>
      <a class="journal-link" href="/blog">
        阅读博客 <span aria-hidden="true">↗</span>
      </a>
    </nav>

    <!-- Chapter 01: Selected Work -->
    <section id="projects" class="home-section story-spread art-left" aria-labelledby="projects-title">
      <div class="scene-visual">
        <PaperScene
          step="01"
          total="05"
          kicker="SELECTED WORK"
          headline="把小念头，做成真正用得上的产品。"
          subline="故事，从解决生活里的真实问题开始。"
          variant="work"
        />
      </div>
      <div class="spread-copy">
        <header class="section-heading">
          <p class="eyebrow">01 / SELECTED WORK</p>
          <h2 id="projects-title">做些真正用得上的东西。</h2>
          <p class="section-description">
            比起停留在概念里的 Demo，我更喜欢把想法做成每天都会打开的原生工具。从数据模型到交互细节，一点点打磨到顺手。
          </p>
        </header>
        <ProfileProjects />
      </div>
    </section>

    <!-- Chapter 02: About & Engineering Craft -->
    <section id="about" class="home-section story-spread art-right" aria-labelledby="about-title">
      <div class="scene-visual">
        <PaperScene
          step="02"
          total="05"
          kicker="ENGINEERING CRAFT"
          headline="尊重数据边界，保持设计克制。"
          subline="在复杂系统与轻盈体验之间寻找平衡。"
          variant="craft"
        />
      </div>
      <div class="spread-copy">
        <header class="section-heading">
          <p class="eyebrow">02 / ABOUT &amp; CRAFT</p>
          <h2 id="about-title">工程为底，生活为题。</h2>
          <p class="section-description">
            早年从 Apache Spark、Hive 等大数据底座起步，习惯读源码、看执行计划、追根溯源；现在依然保持这份工程洁癖，用它来构建贴近日常的个人软件与 AI 工作流。
          </p>
        </header>

        <div class="craft-cards">
          <article class="craft-card">
            <p class="eyebrow">LOCAL-FIRST PHILOSOPHY</p>
            <h3>先把数据留在自己手里</h3>
            <p>
              在开发 LoveTool 时，我最看重的是清晰的数据边界：账务流水、回忆照片与完整复盘默认保存在设备本地，在线 AI 仅在主动触发时发送必要上下文，用得安心才能用得长久。
            </p>
          </article>

          <article class="craft-card">
            <p class="eyebrow">TOOLBELT &amp; FOCUS</p>
            <h3>常伴手边的技术栈</h3>
            <div class="skill-groups">
              <div v-for="group in skillGroups" :key="group.title" class="skill-group">
                <h4>{{ group.title }}</h4>
                <div class="skill-pills">
                  <span v-for="skill in group.items" :key="skill" class="skill-pill">{{ skill }}</span>
                </div>
              </div>
            </div>
          </article>
        </div>

        <p class="margin-note">
          相信复利的力量：先完成一个干净可用的版本，在真实使用里发现问题，然后持续迭代。
          <a href="/about">了解更多关于我 →</a>
        </p>
      </div>
    </section>

    <!-- Chapter 03: The Journey -->
    <section id="journey" class="home-section story-spread art-left" aria-labelledby="journey-title">
      <div class="scene-visual">
        <PaperScene
          step="03"
          total="05"
          kicker="THE JOURNEY"
          headline="一路走来，继续向前。"
          subline="每一次折腾与记录，都算数。"
          variant="journey"
        />
      </div>
      <div class="spread-copy">
        <header class="section-heading">
          <p class="eyebrow">03 / THE JOURNEY</p>
          <h2 id="journey-title">从底层源码，到个人产品。</h2>
          <p class="section-description">
            记录几个对我很重要的节点：从写下第一篇大数据排障博客，到亲手打造一款每天都在用的 iOS 工具箱。
          </p>
        </header>
        <ProfileTimeline />
        <p class="future-note">下一段故事还在继续写，保持好奇，持续交付。</p>
      </div>
    </section>

    <!-- Chapter 04: Recent Notes -->
    <section id="writing" class="home-section story-spread art-right" aria-labelledby="writing-title">
      <div class="scene-visual">
        <PaperScene
          step="04"
          total="05"
          kicker="RECENT NOTES"
          headline="把踩过的坑，写成清晰的路标。"
          subline="写作是最好的思考整理方式。"
          variant="writing"
        />
      </div>
      <div class="spread-copy">
        <header class="section-heading">
          <p class="eyebrow">04 / RECENT NOTES</p>
          <h2 id="writing-title">最近写下的文字。</h2>
          <p class="section-description">
            涵盖 iOS 本地优先架构、随手记数据迁移、博客重构思考，也保留了 2019 年写下的 Spark / Hive 源码与调优记录。
          </p>
        </header>

        <div class="home-post-list">
          <a v-for="post in recentPosts" :key="post.url" class="home-post-card" :href="post.url">
            <div class="home-post-meta">
              <time :datetime="post.date.iso">{{ post.date.string }}</time>
              <span class="home-post-cat">{{ post.category }}</span>
            </div>
            <h3>{{ post.title }}</h3>
            <p v-if="post.description">{{ post.description }}</p>
            <div v-if="post.tags.length" class="home-post-tags">
              <span v-for="tag in post.tags.slice(0, 4)" :key="tag">{{ tag }}</span>
            </div>
          </a>
        </div>

        <div class="writing-more-row">
          <a class="secondary-link" href="/blog">查看全部博客文章 <span aria-hidden="true">↗</span></a>
          <a class="text-quiet-link" href="/archive">按年份归档浏览 →</a>
        </div>
      </div>
    </section>

    <!-- Chapter 05: Say Hello -->
    <section id="contact" class="home-section story-spread art-left contact-section" aria-labelledby="contact-title">
      <div class="scene-visual">
        <PaperScene
          step="05"
          total="05"
          kicker="SAY HELLO"
          headline="接下来，听你说。"
          subline="新的交流，从一句你好开始。"
          variant="contact"
        />
      </div>
      <div class="spread-copy">
        <div class="contact-letter">
          <span class="letter-corner" aria-hidden="true">↗</span>
          <p class="eyebrow">05 / SAY HELLO</p>
          <h2 id="contact-title">聊聊你的想法。</h2>
          <p class="contact-intro">
            无论是关于 LoveTool 的使用建议、SwiftUI / 大数据工程探讨，还是单纯路过打个招呼，都很欢迎给我发邮件或在 GitHub 交流。
          </p>

          <div class="email-action-row">
            <a class="email-link" href="mailto:mouzwang@qq.com">
              mouzwang@qq.com <span aria-hidden="true">↗</span>
            </a>
            <button type="button" class="copy-email-btn" @click="copyEmail">
              {{ copiedEmail ? '已复制 ✓' : '复制邮箱' }}
            </button>
          </div>
          <p class="visually-hidden" role="status" aria-live="polite">
            {{ copiedEmail ? '已复制邮箱地址 mouzwang@qq.com' : '' }}
          </p>

          <div class="social-links">
            <a href="https://github.com/mouzwang" target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href="https://github.com/mouzwang/LoveTool" target="_blank" rel="noopener noreferrer">
              LoveTool 仓库 <span aria-hidden="true">↗</span>
            </a>
            <a href="/blog">博客文章 <span aria-hidden="true">→</span></a>
            <a href="/feed.xml" target="_blank" rel="noopener noreferrer">
              RSS 订阅 <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Editorial Bottom Strip -->
    <footer class="home-bottom-strip">
      <div>
        <strong class="strip-sign">See you around, Mouzwang</strong>
        <span>王鱼（Mouzwang） · 长期主义，持续打磨。</span>
      </div>
      <a href="#profile-top" class="back-top-link" @click="jumpTo($event, 'profile-top')">
        回到顶部 ↑
      </a>
    </footer>
  </main>
</template>

<style scoped>
.profile-home {
  --home-accent: var(--vp-c-brand-1);
  --scene-size: min(460px, calc((100vw - 176px) / 2));
  --chapter-padding: 132px;
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
  color: var(--vp-c-text-1);
  overflow-x: clip;
}

.hero-copy,
.spread-copy {
  min-width: 0;
  max-width: 100%;
}

/* ==================== HERO ==================== */
.home-hero {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 520px) minmax(0, 480px);
  justify-content: space-between;
  align-items: center;
  gap: 56px;
  min-height: min(760px, calc(100dvh - 80px));
  padding: 52px 0 112px;
}

.identity {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.identity img {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--vp-c-border);
}

.identity p {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  line-height: 1.4;
}

.identity span {
  display: block;
  font-size: 12px;
  color: var(--vp-c-text-3);
  margin-top: 2px;
}

.hero-kicker {
  margin: 0 0 16px;
  font-size: 13px;
  color: var(--vp-c-text-3);
  letter-spacing: 0.02em;
}

.home-hero h1 {
  margin: 0 0 24px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  font-size: clamp(38px, 5vw, 56px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
}

.title-paper {
  display: inline-block;
  padding: 6px 20px 8px 14px;
  background: var(--paper-warm);
  color: var(--vp-c-text-1);
  clip-path: polygon(0 4%, 14% 0, 38% 3%, 68% 0, 100% 3%, 98% 96%, 72% 100%, 40% 97%, 12% 100%, 1% 96%);
  transform: rotate(-0.8deg);
}

.title-paper.hero-accent {
  background: color-mix(in srgb, var(--home-accent) 11%, var(--vp-c-bg));
  color: var(--home-accent);
  transform: rotate(0.6deg);
}

.hero-intro {
  margin: 0 0 10px;
  font-size: 17px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  line-height: 1.6;
}

.hero-detail {
  margin: 0 0 30px;
  font-size: 14.5px;
  line-height: 1.85;
  color: var(--vp-c-text-2);
  max-width: 48ch;
}

.hero-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}

.primary-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-block-size: 46px;
  padding: 0 24px;
  background: var(--home-accent);
  color: var(--vp-c-bg) !important;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  clip-path: var(--paper-button-edge);
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.primary-link:hover {
  opacity: 0.92;
  transform: translateY(-1px);
}

.primary-link:focus-visible {
  clip-path: none;
}

.secondary-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-block-size: 46px;
  padding: 0 20px;
  background: var(--paper-warm);
  color: var(--vp-c-text-1) !important;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  clip-path: var(--paper-button-edge);
  transition: color 0.2s ease, background-color 0.2s ease;
}

.secondary-link:hover {
  color: var(--home-accent) !important;
  background: var(--vp-c-brand-soft);
}

.secondary-link:focus-visible {
  clip-path: none;
}

.hero-pencil {
  display: block;
  width: 175px;
  height: 36px;
  margin: 18px 0 -28px 132px;
  color: var(--home-accent);
  opacity: 0.55;
}

.hero-pencil svg {
  width: 100%;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
}

/* Right Hero Paper Collage */
.hero-art {
  position: relative;
  width: 100%;
  max-width: 460px;
  min-height: 490px;
  justify-self: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  isolation: isolate;
}

.hero-paper-field {
  position: absolute;
  inset: 28px 26px 74px 26px;
  transform: rotate(5deg);
  background:
    repeating-linear-gradient(
      0deg,
      transparent 0 27px,
      color-mix(in srgb, var(--home-accent) 7%, transparent) 27px 28px
    ),
    var(--paper-sheet);
  clip-path: polygon(
    1% 0, 14% 2%, 28% 0, 43% 1%, 57% 0, 72% 2%, 86% 0, 100% 1%,
    98% 25%, 100% 48%, 98% 72%, 99% 100%,
    84% 98%, 70% 100%, 54% 99%, 39% 100%, 22% 98%, 0 99%,
    2% 76%, 0 54%, 2% 28%
  );
  z-index: -1;
}

.hero-tape {
  position: absolute;
  top: 18px;
  left: 38%;
  width: 112px;
  height: 28px;
  background: color-mix(in srgb, var(--home-accent) 16%, var(--vp-c-bg));
  opacity: 0.7;
  transform: rotate(-8deg);
  clip-path: polygon(2% 0, 100% 3%, 97% 28%, 100% 60%, 98% 100%, 0 97%, 3% 62%, 0 26%);
}

.hero-stamp {
  position: absolute;
  right: -4px;
  top: 6px;
  z-index: 3;
  display: grid;
  gap: 3px;
  padding: 8px 10px;
  background: color-mix(in srgb, var(--vp-c-bg) 84%, transparent);
  border: 1px solid var(--home-accent);
  color: var(--home-accent);
  transform: rotate(8deg);
  opacity: 0.78;
  font: 500 8.5px var(--vp-font-family-mono);
}

.hero-stamp span:first-child {
  letter-spacing: 0.2em;
}

.hero-stamp span:last-child {
  font-size: 7.5px;
}

.hero-portrait-frame {
  position: relative;
  width: 268px;
  padding: 12px 12px 16px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  box-shadow: var(--paper-shadow);
  transform: rotate(-2.5deg);
  transition: transform 0.35s ease;
}

@media (prefers-reduced-motion: no-preference) {
  .hero-portrait-frame:hover {
    transform: rotate(-0.5deg) translateY(-3px);
  }
}

.portrait-inner {
  border-radius: 6px;
  overflow: hidden;
  aspect-ratio: 1 / 1;
  background: var(--vp-c-bg-soft);
}

.portrait-inner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.portrait-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
  padding: 0 2px;
}

.portrait-tag {
  font: 500 10px var(--vp-font-family-mono);
  color: var(--home-accent);
}

.portrait-name {
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.hero-floating-badge {
  position: absolute;
  right: 0;
  bottom: 70px;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 12px;
  border-radius: 12px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  box-shadow: var(--paper-shadow);
  transform: rotate(3deg);
}

.hero-floating-badge img {
  width: 34px;
  height: 34px;
  border-radius: 8px;
}

.hero-floating-badge strong {
  display: block;
  font-size: 12px;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.hero-floating-badge span {
  display: block;
  font-size: 10px;
  color: var(--vp-c-text-3);
}

.hero-scribble {
  position: absolute;
  left: 6px;
  bottom: 92px;
  color: var(--home-accent);
  font-family: var(--font-brand-script);
  font-size: 24px;
  font-weight: 600;
  transform: rotate(-7deg);
}

.hero-scroll-caption {
  margin-top: 28px;
  text-align: center;
}

.hero-counter {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font: 500 10px var(--vp-font-family-mono);
  color: var(--vp-c-text-3);
  margin-bottom: 6px;
}

.hero-counter i {
  display: inline-block;
  width: 42px;
  height: 1px;
  background: var(--vp-c-border);
}

.hero-scroll-caption p {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
}

.hero-scroll-caption span {
  display: block;
  margin-top: 4px;
  font-size: 11px;
  color: var(--vp-c-text-3);
}

.hero-footnote {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 20px;
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: var(--vp-c-text-3);
}

.hero-footnote span:first-child {
  font-family: var(--vp-font-family-mono);
  letter-spacing: 0.12em;
}

/* ==================== STICKY CHAPTER NAV ==================== */
.section-nav {
  position: sticky;
  top: var(--vp-nav-height);
  z-index: 20;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 20px;
  align-items: center;
  min-height: 62px;
  padding-block: 8px;
  isolation: isolate;
}

.section-nav::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: color-mix(in srgb, var(--vp-c-bg) 94%, transparent);
  backdrop-filter: blur(10px);
  box-shadow: 0 0 0 100vmax color-mix(in srgb, var(--vp-c-bg) 94%, transparent);
  clip-path: inset(0 -100vmax);
  border-top: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
  pointer-events: none;
}

.chapter-caption {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--vp-c-text-3);
  font: 500 11px var(--vp-font-family-mono);
  letter-spacing: 0.1em;
}

.chapter-cut {
  width: 18px;
  height: 13px;
  border: 1px solid currentColor;
  position: relative;
  transform: rotate(-7deg);
}

.chapter-cut::before {
  content: '';
  position: absolute;
  left: -1px;
  right: -1px;
  top: -5px;
  height: 4px;
  border: 1px solid currentColor;
  background: repeating-linear-gradient(115deg, currentColor 0 3px, transparent 3px 7px);
  transform: rotate(-10deg);
  transform-origin: left bottom;
}

.section-links {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
}

.section-links a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-block-size: 38px;
  padding: 6px 12px;
  font-size: 13px;
  color: var(--vp-c-text-2);
  text-decoration: none;
  white-space: nowrap;
  border-radius: 4px;
  transition: color 0.18s ease, background-color 0.18s ease;
}

.section-links a:hover {
  color: var(--home-accent);
  background: var(--vp-c-bg-soft);
}

.section-links a[aria-current] {
  color: var(--home-accent);
  font-weight: 600;
  background: color-mix(in srgb, var(--home-accent) 10%, var(--vp-c-bg));
  clip-path: polygon(0 3%, 22% 0, 45% 3%, 69% 0, 100% 3%, 99% 97%, 77% 100%, 52% 97%, 28% 100%, 0 97%);
}

.section-links a:focus-visible {
  clip-path: none;
}

.nav-number {
  display: grid;
  place-items: center;
  width: 24px;
  height: 25px;
  border-inline: 1px solid currentColor;
  background:
    repeating-linear-gradient(90deg, currentColor 0 2px, transparent 2px 6px) left top / 100% 2px repeat-x,
    repeating-linear-gradient(90deg, currentColor 0 2px, transparent 2px 6px) left bottom / 100% 2px repeat-x;
  font: 500 9.5px var(--vp-font-family-mono);
  opacity: 0.72;
}

.journal-link {
  justify-self: end;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  color: var(--vp-c-text-2);
  text-decoration: none;
  white-space: nowrap;
}

.journal-link:hover {
  color: var(--home-accent);
}

/* ==================== STORY SPREADS ==================== */
.home-section {
  position: relative;
  padding: var(--chapter-padding) 0;
  scroll-margin-top: calc(var(--vp-nav-height) + 64px);
}

.home-section + .home-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--vp-c-divider);
  transform: rotate(-0.3deg);
  opacity: 0.75;
}

.story-spread {
  display: grid;
  grid-template-columns: minmax(0, var(--scene-size)) minmax(0, 1fr);
  gap: 56px;
  align-items: start;
}

.art-right {
  grid-template-columns: minmax(0, 1fr) minmax(0, var(--scene-size));
}

.art-right .scene-visual {
  grid-column: 2;
  grid-row: 1;
}

.art-right .spread-copy {
  grid-column: 1;
  grid-row: 1;
}

.scene-visual {
  position: sticky;
  top: calc(var(--vp-nav-height) + 104px);
}

.eyebrow {
  margin: 0 0 10px;
  font: 600 11px var(--vp-font-family-mono);
  letter-spacing: 0.14em;
  color: var(--home-accent);
  text-transform: uppercase;
}

.section-heading h2 {
  margin: 0 0 14px;
  font-size: clamp(26px, 3vw, 34px);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.section-description {
  margin: 0 0 28px;
  font-size: 15px;
  line-height: 1.85;
  color: var(--vp-c-text-2);
}

/* Chapter 02: Craft Cards (NO left colored borders!) */
.craft-cards {
  display: grid;
  gap: 18px;
}

.craft-card {
  padding: 24px 26px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.craft-card h3 {
  margin: 0 0 10px;
  font-size: 18px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.craft-card > p:not(.eyebrow) {
  margin: 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

.skill-groups {
  display: grid;
  gap: 14px;
  margin-top: 14px;
}

.skill-group h4 {
  margin: 0 0 8px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.skill-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.skill-pill {
  padding: 4px 11px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  font-size: 12px;
  color: var(--vp-c-text-1);
}

.margin-note {
  margin: 22px 0 0;
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

.margin-note a {
  color: var(--home-accent);
  font-weight: 500;
  text-decoration: none;
  margin-left: 6px;
}

.margin-note a:hover {
  text-decoration: underline;
}

.future-note {
  margin: 28px 0 0;
  font-size: 13.5px;
  color: var(--vp-c-text-3);
  font-style: italic;
}

/* Chapter 04: Recent Writing */
.home-post-list {
  display: grid;
  gap: 14px;
}

.home-post-card {
  display: block;
  padding: 20px 22px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  text-decoration: none;
  transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;
}

.home-post-card:hover {
  border-color: color-mix(in srgb, var(--home-accent) 45%, var(--vp-c-divider));
  background: var(--vp-c-bg-soft);
}

.home-post-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 8px;
}

.home-post-meta time {
  font: 500 12px var(--vp-font-family-mono);
  color: var(--home-accent);
}

.home-post-cat {
  font-size: 11.5px;
  color: var(--vp-c-text-3);
}

.home-post-card h3 {
  margin: 0 0 8px;
  font-size: 16.5px;
  font-weight: 600;
  line-height: 1.45;
  color: var(--vp-c-text-1);
}

.home-post-card:hover h3 {
  color: var(--home-accent);
}

.home-post-card p {
  margin: 0 0 12px;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.home-post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.home-post-tags span {
  padding: 2px 9px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  font-size: 11.5px;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
}

.writing-more-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
  margin-top: 24px;
}

.text-quiet-link {
  font-size: 13.5px;
  color: var(--vp-c-text-2);
  text-decoration: none;
}

.text-quiet-link:hover {
  color: var(--home-accent);
}

/* Chapter 05: Contact Letter */
.contact-letter {
  position: relative;
  padding: 36px 34px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--paper-sheet);
  box-shadow: var(--paper-shadow);
}

.letter-corner {
  position: absolute;
  top: 22px;
  right: 24px;
  font-size: 20px;
  color: var(--home-accent);
  opacity: 0.45;
}

.contact-letter h2 {
  margin: 0 0 12px;
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.contact-intro {
  margin: 0 0 24px;
  font-size: 14.5px;
  line-height: 1.85;
  color: var(--vp-c-text-2);
}

.email-action-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 26px;
}

.email-link {
  font-family: var(--vp-font-family-mono);
  font-size: clamp(15px, 2vw, 19px);
  font-weight: 600;
  color: var(--home-accent) !important;
  text-decoration: none;
  border-bottom: 1.5px solid color-mix(in srgb, var(--home-accent) 40%, transparent);
  padding-bottom: 2px;
}

.email-link:hover {
  border-bottom-color: var(--home-accent);
}

.copy-email-btn {
  min-block-size: 32px;
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 12px;
  cursor: pointer;
  transition: border-color 0.18s ease, color 0.18s ease;
}

.copy-email-btn:hover {
  border-color: var(--home-accent);
  color: var(--home-accent);
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 20px;
  padding-top: 20px;
  border-top: 1px dashed var(--vp-c-divider);
}

.social-links a {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-block-size: 32px;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
  text-decoration: none;
}

.social-links a:hover {
  color: var(--home-accent);
}

/* Bottom Strip */
.home-bottom-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 36px 0 64px;
  border-top: 1px solid var(--vp-c-divider);
}

.strip-sign {
  display: block;
  font-family: var(--font-brand-script);
  font-size: 24px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.home-bottom-strip span {
  font-size: 12.5px;
  color: var(--vp-c-text-3);
}

.back-top-link {
  display: inline-flex;
  align-items: center;
  min-block-size: 36px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  font-size: 12.5px;
  color: var(--vp-c-text-2);
  text-decoration: none;
}

.back-top-link:hover {
  border-color: var(--home-accent);
  color: var(--home-accent);
}

/* ==================== RESPONSIVE ==================== */
@media (max-width: 960px) {
  .profile-home {
    --chapter-padding: 76px;
    width: calc(100% - 32px);
  }

  .home-hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 42px;
    min-height: auto;
    padding: 36px 0 84px;
  }

  .hero-pencil {
    display: none;
  }

  .hero-art {
    min-height: 410px;
  }

  .section-nav {
    grid-template-columns: minmax(0, 1fr);
    gap: 6px;
  }

  .chapter-caption,
  .journal-link {
    display: none;
  }

  .story-spread,
  .art-right {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .art-right .scene-visual,
  .art-right .spread-copy {
    grid-column: auto;
    grid-row: auto;
  }

  .scene-visual {
    position: static;
  }
}

@media (max-width: 520px) {
  .profile-home {
    width: calc(100% - 28px);
  }

  .hero-art {
    overflow: hidden;
    padding: 16px 8px 4px;
  }

  .hero-portrait-frame {
    width: min(232px, calc(100vw - 96px));
  }

  .hero-stamp {
    right: 8px;
    top: 6px;
  }

  .contact-letter {
    padding: 26px 20px;
  }

  .hero-floating-badge {
    right: 8px;
    bottom: 68px;
  }
}
</style>
