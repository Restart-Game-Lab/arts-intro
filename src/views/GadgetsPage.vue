<script setup lang="ts">
import { useEnvStore } from '@/stores/env'
import { usePageTitle } from '@/composables/usePageTitle'
import '@mdui/icons/widgets.js'

const envStore = useEnvStore()
const appName = envStore.appName

usePageTitle('小应用', appName)
</script>

<template>
  <div class="page shell">
    <header class="page-hero">
      <span class="page-eyebrow">Gadgets</span>
      <h1 class="page-title">小应用</h1>
      <p class="page-lede">这里包含了一些实用的小工具和实验性质的应用。</p>
    </header>

    <div class="page-content">
      <div class="gadgets-meta">
        <span>LAB TOOLS</span>
        <span class="meta-note">01 / PLACEHOLDER</span>
      </div>

      <article class="gadget-card">
        <div class="gadget-icon">
          <mdui-icon-widgets></mdui-icon-widgets>
        </div>

        <div class="gadget-copy">
          <div class="gadget-title-row">
            <h2>示例应用</h2>
            <span class="gadget-status"><span class="status-dot"></span>占位</span>
          </div>
          <p>这是一个应用占位符。</p>
        </div>

        <span class="gadget-index">01</span>
      </article>
    </div>
  </div>
</template>

<style scoped>
.gadgets-meta {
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

.gadget-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 24px;
  max-width: 760px;
  margin-top: 24px;
  padding: 28px;
  border: 1px solid var(--site-line);
  border-radius: 16px;
  background: var(--site-surface);
  transition:
    transform 0.22s ease,
    border-color 0.22s ease,
    box-shadow 0.22s ease;
}

.gadget-card:hover {
  transform: translateY(-2px);
  border-color: var(--site-line-strong);
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.05);
}

.gadget-icon {
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
  border-radius: 12px;
  background: var(--site-accent);
  color: rgb(var(--mdui-color-on-primary));
}

.gadget-icon mdui-icon-widgets {
  font-size: 22px;
}

.gadget-copy {
  min-width: 0;
}

.gadget-title-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.gadget-copy h2 {
  margin: 0;
  color: var(--site-ink);
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.03em;
}

.gadget-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border: 1px solid var(--site-line);
  border-radius: 999px;
  color: var(--site-ink-soft);
  font-family: var(--site-font-mono);
  font-size: 8.5px;
  letter-spacing: 0.04em;
}

.status-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--site-accent);
}

.gadget-copy p {
  margin: 8px 0 0;
  color: var(--site-ink-soft);
  font-size: 13px;
  line-height: 1.65;
}

.gadget-index {
  position: absolute;
  right: 28px;
  bottom: 24px;
  color: var(--site-ink-soft);
  font-family: var(--site-font-mono);
  font-size: 10px;
  opacity: 0.5;
}

@media (max-width: 560px) {
  .gadget-card {
    align-items: flex-start;
    padding: 22px;
  }

  .gadget-index {
    display: none;
  }
}
</style>
