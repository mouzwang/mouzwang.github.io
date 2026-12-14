<template>
  <div class="blog-preview" aria-hidden="true">
    <div class="bp-sheet">
      <div class="bp-topbar">
        <span class="bp-wordmark">Mouzwang</span>
        <span class="bp-nav-dots"><i></i><i></i><i></i></span>
      </div>
      <div class="bp-body">
        <div class="bp-watermark hollow-text">2026</div>
        <div class="bp-title-strip">把热爱，做成日常工具。</div>
        <div class="bp-lines">
          <span></span>
          <span></span>
          <span class="short"></span>
        </div>
        <div class="bp-chips">
          <span>VitePress</span>
          <span>RSS</span>
          <span>Local Search</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.blog-preview {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--paper-sheet) 0%, var(--vp-c-bg-soft) 100%);
  border: 1px solid var(--vp-c-divider);
  display: grid;
  place-items: center;
  padding: 16px;
}

.bp-sheet {
  width: 100%;
  height: 100%;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  padding: 10px 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: var(--paper-shadow);
}

.bp-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.bp-wordmark {
  font-family: var(--font-brand-script);
  font-size: 16px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.bp-nav-dots {
  display: flex;
  gap: 5px;
}

.bp-nav-dots i {
  width: 14px;
  height: 4px;
  border-radius: 999px;
  background: var(--vp-c-divider);
}

.bp-body {
  position: relative;
  padding-top: 10px;
}

.bp-watermark {
  position: absolute;
  right: 2px;
  top: -8px;
  font-size: 40px;
  font-weight: 900;
  opacity: 0.16;
  line-height: 1;
}

.bp-title-strip {
  display: inline-block;
  padding: 3px 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border-radius: 4px;
  margin-bottom: 8px;
}

.bp-lines {
  display: grid;
  gap: 5px;
  margin-bottom: 10px;
}

.bp-lines span {
  display: block;
  height: 5px;
  border-radius: 3px;
  background: var(--vp-c-bg-mute);
  width: 86%;
}

.bp-lines span.short {
  width: 58%;
}

.bp-chips {
  display: flex;
  gap: 6px;
}

.bp-chips span {
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  font: 500 9px var(--vp-font-family-mono);
  color: var(--vp-c-text-2);
}
</style>
