<script setup lang="ts">
import { useEnvStore } from '@/stores/env'
import { usePageTitle } from '@/composables/usePageTitle'
import '@mdui/icons/arrow-outward.js'

const envStore = useEnvStore()
const appName = envStore.appName

usePageTitle('成员介绍', appName)
</script>

<template>
  <div class="page shell">
    <header class="page-hero">
      <span class="page-eyebrow">Members</span>
      <h1 class="page-title">成员介绍</h1>
      <p class="page-lede">认识一下 Restart Game Lab 的所有成员。</p>
    </header>

    <div class="page-content">
      <div class="members-meta">
        <span>TEAM LIST</span>
        <span class="meta-note">01 / PLACEHOLDER</span>
      </div>

      <div class="member-list">
        <article class="member-row">
          <span class="member-index">01</span>
          <span class="member-avatar">A</span>

          <div class="member-name">
            <h2>Member Name</h2>
            <span>Role / Title</span>
          </div>

          <mdui-icon-arrow-outward class="member-arrow"></mdui-icon-arrow-outward>
        </article>
      </div>
    </div>
  </div>
</template>

<style scoped>
.members-meta {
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

.member-list {
  margin-top: 8px;
}

.member-row {
  display: grid;
  grid-template-columns: 34px 46px minmax(0, 1fr) 24px;
  align-items: center;
  gap: 20px;
  padding: 24px 8px;
  border-bottom: 1px solid var(--site-line);
  transition:
    background-color 0.2s ease,
    padding 0.2s ease;
}

.member-row:hover {
  background: var(--site-soft);
  padding-left: 14px;
  padding-right: 14px;
}

.member-index {
  color: var(--site-ink-soft);
  font-family: var(--site-font-mono);
  font-size: 9.5px;
  letter-spacing: 0.06em;
}

.member-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid var(--site-line);
  border-radius: 50%;
  color: var(--site-ink);
  font-family: var(--site-font-mono);
  font-size: 12px;
}

.member-name h2 {
  margin: 0;
  color: var(--site-ink);
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.03em;
}

.member-name span {
  display: block;
  margin-top: 3px;
  color: var(--site-ink-soft);
  font-family: var(--site-font-mono);
  font-size: 8.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.member-arrow {
  color: var(--site-ink-soft);
  font-size: 16px;
  transition:
    transform 0.2s ease,
    color 0.2s ease;
}

.member-row:hover .member-arrow {
  transform: translate(2px, -2px);
  color: var(--site-ink);
}

@media (max-width: 560px) {
  .member-row {
    grid-template-columns: 28px 42px minmax(0, 1fr) 20px;
    gap: 14px;
    padding: 18px 0;
  }
}
</style>
