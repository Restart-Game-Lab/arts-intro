<script setup lang="ts">
import { useEnvStore } from '@/stores/env'
import { usePageTitle } from '@/composables/usePageTitle'
import '@mdui/icons/folder-open.js'

const envStore = useEnvStore()
const appName = envStore.appName

usePageTitle('项目一览', appName)
</script>

<template>
  <div class="page shell">
    <header class="page-hero">
      <span class="page-eyebrow">Projects</span>
      <h1 class="page-title">项目一览</h1>
      <p class="page-lede">这里展示了 Restart Game Lab 正在进行或已完成的项目。</p>
    </header>

    <div class="page-content">
      <div class="projects-meta">
        <span>PROJECT LIST</span>
        <span class="meta-note">0 ITEMS PUBLISHED</span>
      </div>

      <article class="project-empty">
        <div class="empty-visual" aria-hidden="true">
          <span class="empty-orbit orbit-a"></span>
          <span class="empty-orbit orbit-b"></span>
          <mdui-icon-folder-open class="empty-icon"></mdui-icon-folder-open>
        </div>

        <div class="empty-copy">
          <span class="empty-eyebrow">PROJECT PLACEHOLDER</span>
          <h2>Project Placeholder</h2>
          <p>更多精彩项目即将上线...</p>
        </div>

        <span class="empty-index">00</span>
      </article>
    </div>
  </div>
</template>

<style scoped>
.projects-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--site-line);
  color: var(--site-ink-soft);
  font-family: var(--site-font-mono);
  font-size: 9.5px;
  letter-spacing: 0.08em;
}

.meta-note {
  opacity: 0.64;
}

.project-empty {
  position: relative;
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  align-items: center;
  gap: clamp(32px, 6vw, 88px);
  min-height: 300px;
  margin-top: 24px;
  padding: clamp(32px, 5vw, 64px);
  border: 1px dashed var(--site-line-strong);
  border-radius: 16px;
  background: color-mix(in srgb, var(--site-surface) 64%, transparent);
}

.empty-visual {
  position: relative;
  width: 190px;
  height: 190px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.empty-orbit {
  position: absolute;
  border: 1px solid var(--site-line);
  border-radius: 50%;
}

.orbit-a {
  inset: 22px;
}

.orbit-b {
  inset: 0;
  opacity: 0.6;
}

.empty-icon {
  font-size: 34px;
  color: var(--site-ink-soft);
}

.empty-copy {
  max-width: 560px;
}

.empty-eyebrow {
  color: var(--site-accent);
  font-family: var(--site-font-mono);
  font-size: 9.5px;
  letter-spacing: 0.12em;
}

.empty-copy h2 {
  margin: 14px 0 0;
  color: var(--site-ink);
  font-size: clamp(28px, 3vw, 40px);
  font-weight: 500;
  letter-spacing: -0.035em;
}

.empty-copy p {
  margin: 12px 0 0;
  color: var(--site-ink-soft);
  font-size: 14px;
  line-height: 1.7;
}

.empty-index {
  position: absolute;
  right: clamp(24px, 4vw, 48px);
  bottom: clamp(20px, 3vw, 32px);
  color: var(--site-ink-soft);
  font-family: var(--site-font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  opacity: 0.5;
}

@media (max-width: 780px) {
  .project-empty {
    grid-template-columns: 1fr;
    gap: 28px;
    min-height: 0;
  }

  .empty-visual {
    width: 120px;
    height: 120px;
  }

  .empty-index {
    display: none;
  }
}
</style>
