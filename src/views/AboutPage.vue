<script setup lang="ts">
import { useEnvStore } from '@/stores/env'
import { usePageTitle } from '@/composables/usePageTitle'

const envStore = useEnvStore()
const appName = envStore.appName

usePageTitle('关于我们', appName)
</script>

<template>
  <div class="page shell">
    <header class="page-hero">
      <span class="page-eyebrow">About</span>
      <h1 class="page-title">关于我们</h1>
      <p class="page-lede">关于 Restart Game Lab 的故事。</p>
    </header>

    <div class="page-content about-layout">
      <article class="about-copy">
        <span class="about-index">01 / STORY</span>
        <p class="about-lead">Restart Game Lab 致力于...</p>
        <p class="about-note">关于实验室的完整故事正在整理中。</p>
      </article>

    </div>
  </div>
</template>

<style scoped>
.about-layout {
  max-width: 760px;
}

.about-copy {
  padding-bottom: 36px;
  border-bottom: 1px solid var(--site-line);
}

.about-index {
  color: var(--site-accent);
  font-family: var(--site-font-mono);
  font-size: 9.5px;
  letter-spacing: 0.12em;
}

.about-lead {
  max-width: 620px;
  margin: 28px 0 0;
  color: var(--site-ink);
  font-size: clamp(20px, 2.2vw, 26px);
  line-height: 1.6;
  letter-spacing: -0.025em;
}

.about-note {
  margin: 28px 0 0;
  padding: 24px;
  border: 1px dashed var(--site-line-strong);
  border-radius: 12px;
  color: var(--site-ink-soft);
  font-size: 13px;
  line-height: 1.7;
  background: color-mix(in srgb, var(--site-surface) 64%, transparent);
}

</style>
