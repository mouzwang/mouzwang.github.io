<template>
  <div class="lt-preview" aria-hidden="true">
    <div class="lt-grid-bg"></div>
    <div class="lt-content">
      <div class="lt-brand-col">
        <img
          class="lt-app-icon"
          src="/images/projects/lovetool-icon.png"
          alt=""
          width="84"
          height="84"
          loading="lazy"
        />
        <div class="lt-badge-row">
          <span class="lt-pill">iOS 17+</span>
          <span class="lt-pill">SwiftUI</span>
        </div>
      </div>
      <div class="lt-modules-col">
        <div class="lt-mini-card">
          <span class="lt-dot lt-dot-green"></span>
          <div>
            <strong>多账本 &amp; AI 记账</strong>
            <span>162 项分类 · 随手记迁移 · 周期记账</span>
          </div>
        </div>
        <div class="lt-mini-card">
          <span class="lt-dot lt-dot-coral"></span>
          <div>
            <strong>地图与地球回忆</strong>
            <span>本地照片足迹 · 隐私不离机</span>
          </div>
        </div>
        <div class="lt-mini-card">
          <span class="lt-dot lt-dot-gold"></span>
          <div>
            <strong>改进自己 &amp; 桌面组件</strong>
            <span>语音快捷指令 · 本地检索复盘</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lt-preview {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 10px;
  background: linear-gradient(135deg, #fbf7ee 0%, #f1f6f1 55%, #eef3fb 100%);
  border: 1px solid var(--vp-c-divider);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

:global(.dark) .lt-preview {
  background: linear-gradient(135deg, #22201b 0%, #1d2521 55%, #1d212c 100%);
}

.lt-grid-bg {
  position: absolute;
  inset: 0;
  opacity: 0.45;
  background-image: radial-gradient(color-mix(in srgb, var(--vp-c-brand-1) 20%, transparent) 1px, transparent 1px);
  background-size: 16px 16px;
}

.lt-content {
  position: relative;
  z-index: 1;
  width: 100%;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 14px;
  align-items: center;
}

.lt-brand-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.lt-app-icon {
  width: 72px;
  height: 72px;
  border-radius: 18px;
  object-fit: cover;
  box-shadow: 0 10px 24px -10px rgba(24, 58, 42, 0.32);
  border: 1px solid rgba(255, 255, 255, 0.7);
}

.lt-badge-row {
  display: flex;
  gap: 4px;
}

.lt-pill {
  padding: 2px 7px;
  border-radius: 999px;
  font: 500 9px var(--vp-font-family-mono);
  background: color-mix(in srgb, var(--vp-c-bg) 88%, transparent);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
}

.lt-modules-col {
  display: grid;
  gap: 7px;
  min-width: 0;
}

.lt-mini-card {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 10px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--vp-c-bg) 90%, transparent);
  border: 1px solid var(--vp-c-divider);
  box-shadow: 0 2px 8px -6px rgba(0, 0, 0, 0.14);
}

.lt-mini-card strong {
  display: block;
  font-size: 11px;
  line-height: 1.3;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.lt-mini-card span {
  display: block;
  font-size: 9.5px;
  line-height: 1.3;
  color: var(--vp-c-text-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.lt-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}

.lt-dot-green { background: #1e9e63; }
.lt-dot-coral { background: #e36b54; }
.lt-dot-gold { background: #d49b24; }
</style>
