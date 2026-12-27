<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BrandLogo from '@/components/BrandLogo.vue'
import { footerColumns, infrastructure, type SiteLink } from '@/config/siteLinks'
import '@mdui/icons/fork-right.js'
import '@mdui/icons/dns.js'
import '@mdui/icons/cloud.js'
import '@mdui/icons/expand-more.js'
import '@mdui/icons/expand-less.js'

interface FooterProps {
  copyrightName?: string
  icpLicense?: string
  mpsLicense?: string
  gitRepo?: string
  commitHash?: string
}

const props = defineProps<FooterProps>()
const router = useRouter()
const route = useRoute()

const isOpen = ref(false)
const footerBarEl = ref<HTMLElement | null>(null)
const footerHeight = ref(72)
const panelEl = ref<HTMLElement | null>(null)
const colo = ref('——')
let resizeObserver: ResizeObserver | undefined

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1'])

const fetchColoText = async (url: string): Promise<string | null> => {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 4000)
  try {
    const response = await fetch(url, { cache: 'no-store', signal: controller.signal })
    if (!response.ok) return null
    const text = await response.text()
    const match = /^colo=(.+)$/m.exec(text)
    return match?.[1]?.trim() || null
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

const loadColo = async () => {
  const host = window.location.hostname
  const candidates = ['/cdn-cgi/trace']

  if (!LOCAL_HOSTS.has(host)) {
    candidates.push(infrastructure.cdn.traceUrl)
  }

  for (const url of candidates) {
    const value = await fetchColoText(url)
    if (value) {
      colo.value = value
      return
    }
  }
}

const currentYear = computed(() => new Date().getFullYear())
const mpsCode = computed(() => props.mpsLicense?.replace(/\D/g, ''))
const commitHash = computed(() => props.commitHash || 'unknown')
const commitUrl = computed(() => {
  if (!props.gitRepo) return '#'
  return `${props.gitRepo}/commit/${commitHash.value}`
})

const measureFooter = () => {
  if (footerBarEl.value) {
    footerHeight.value = footerBarEl.value.offsetHeight
  }
}

const openPanel = async () => {
  isOpen.value = true
  await nextTick()
  panelEl.value?.focus({ preventScroll: true })
}

const closePanel = () => {
  isOpen.value = false
}

const togglePanel = () => {
  if (isOpen.value) closePanel()
  else openPanel()
}

const handleLink = (event: MouseEvent, link: SiteLink) => {
  if (!link.href) {
    event.preventDefault()
    return
  }

  if (link.href.startsWith('/')) {
    event.preventDefault()
    closePanel()
    router.push(link.href)
    return
  }

  closePanel()
}

const linkTarget = (link: SiteLink) => (link.external && !link.disabled ? '_blank' : undefined)
const linkRel = (link: SiteLink) => (linkTarget(link) === '_blank' ? 'noopener noreferrer' : undefined)

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && isOpen.value) closePanel()
}

watch(isOpen, (open) => {
  document.documentElement.classList.toggle('footer-panel-open', open)
})

watch(
  () => route.fullPath,
  () => closePanel(),
)

onMounted(() => {
  measureFooter()
  if (typeof ResizeObserver !== 'undefined' && footerBarEl.value) {
    resizeObserver = new ResizeObserver(measureFooter)
    resizeObserver.observe(footerBarEl.value)
  }
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', measureFooter)
  void loadColo()
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', measureFooter)
  document.documentElement.classList.remove('footer-panel-open')
})
</script>

<template>
  <footer class="site-footer">
    <Transition name="footer-scrim">
      <div v-if="isOpen" class="footer-scrim" aria-hidden="true" @click="closePanel"></div>
    </Transition>

    <Transition name="footer-panel">
      <section
        v-if="isOpen"
        id="footer-panel"
        ref="panelEl"
        class="footer-panel"
        :style="{ bottom: `${footerHeight}px` }"
        role="dialog"
        aria-modal="true"
        aria-label="站点更多链接"
        tabindex="-1"
      >
        <div class="panel-grabber" aria-hidden="true"></div>

        <div class="shell panel-inner">
          <aside class="panel-brand">
            <BrandLogo />
            <p class="panel-tagline">
              Build. Break. Restart.<br />
              为了我们的幻想乡。
            </p>

            <div class="panel-status">
              <span class="status-dot" aria-hidden="true"></span>
              <span>所有系统运行正常</span>
            </div>
          </aside>

          <div class="panel-columns">
            <div v-for="column in footerColumns" :key="column.title" class="panel-column">
              <h3 class="panel-heading">
                <span>{{ column.title }}</span>
                <span class="panel-rule" aria-hidden="true"></span>
              </h3>
              <template v-for="link in column.links" :key="link.label">
                <span
                  v-if="link.disabled"
                  class="panel-link is-disabled"
                  aria-disabled="true"
                >
                  <span>{{ link.label }}</span>
                  <span class="soon-tag">规划中</span>
                </span>

                <a
                  v-else
                  class="panel-link"
                  :href="link.href"
                  :target="linkTarget(link)"
                  :rel="linkRel(link)"
                  @click="handleLink($event, link)"
                >
                  {{ link.label }}
                </a>
              </template>
            </div>
          </div>
        </div>
      </section>
    </Transition>

    <div ref="footerBarEl" class="footer-bar" :class="{ 'panel-open': isOpen }">
      <div class="shell footer-bar-inner">
        <div class="footer-left">
          <button
            class="infra-pill"
            type="button"
            :aria-label="`${infrastructure.server.label} ${infrastructure.server.value} · ${infrastructure.server.subtitle}`"
            title="查看站点基础设施信息"
            @click="openPanel"
          >
            <span class="pill-icon"><mdui-icon-dns></mdui-icon-dns></span>
            <span class="pill-copy">
              <span class="pill-value">{{ infrastructure.server.value }}</span>
              <span class="pill-subtitle">{{ infrastructure.server.subtitle }}</span>
            </span>
            <span class="pill-live" aria-hidden="true"></span>
          </button>

          <button
            class="infra-pill"
            type="button"
            :aria-label="`${infrastructure.cdn.label} ${infrastructure.cdn.subtitle} ${colo}`"
            title="查看站点基础设施信息"
            @click="openPanel"
          >
            <span class="pill-icon"><mdui-icon-cloud></mdui-icon-cloud></span>
            <span class="pill-copy">
              <span class="pill-value">{{ colo }}</span>
              <span class="pill-subtitle">{{ infrastructure.cdn.subtitle }}</span>
            </span>
            <span class="pill-live" aria-hidden="true"></span>
          </button>
        </div>

        <div class="footer-center">
          <span class="footer-copy">© {{ currentYear }} {{ props.copyrightName }} All rights reserved.</span>
          <span class="footer-beian">
            <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
              {{ props.icpLicense }}
            </a>
            <template v-if="props.mpsLicense">
              <span class="footer-sep" aria-hidden="true">·</span>
              <a
                :href="`https://beian.mps.gov.cn/#/query/webSearch?code=${mpsCode}`"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ props.mpsLicense }}
              </a>
            </template>
          </span>
        </div>

        <div class="footer-right">
          <a
            v-if="props.gitRepo"
            :href="commitUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="version-info"
            title="查看本次部署对应的 Git 提交"
          >
            <mdui-icon-fork-right class="commit-icon"></mdui-icon-fork-right>
            <span>{{ commitHash }}</span>
          </a>
          <div v-else class="version-info">
            <mdui-icon-fork-right class="commit-icon"></mdui-icon-fork-right>
            <span>{{ commitHash }}</span>
          </div>

          <button
            class="footer-toggle"
            type="button"
            :aria-expanded="isOpen"
            :aria-label="isOpen ? '收起链接面板' : '展开链接面板'"
            :title="isOpen ? '收起链接面板' : '展开链接面板'"
            aria-controls="footer-panel"
            @click="togglePanel"
          >
            <mdui-icon-expand-less v-if="!isOpen" class="toggle-icon"></mdui-icon-expand-less>
            <mdui-icon-expand-more v-else class="toggle-icon"></mdui-icon-expand-more>
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  z-index: 100;
}

/* ============ Collapsed bar ============ */
.footer-bar {
  position: relative;
  z-index: 3;
  background: var(--site-surface);
  border-top: 1px solid var(--site-line);
}

/* 面板展开时与底栏无缝相接，不显示横向隔断线 */
.footer-bar.panel-open {
  border-top-color: transparent;
}

.footer-bar-inner {
  min-height: 72px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 20px;
}

.footer-left {
  justify-self: start;
  display: flex;
  align-items: center;
  gap: 10px;
  flex: none;
}

.infra-pill {
  height: 42px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0 15px 0 9px;
  border: 1px solid var(--site-line);
  border-radius: 999px;
  background: transparent;
  color: var(--site-ink);
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    border-color 0.18s ease,
    transform 0.18s ease;
}

.infra-pill:hover {
  background: var(--site-soft);
  border-color: rgba(var(--mdui-color-on-surface), 0.2);
}

.infra-pill:active {
  transform: scale(0.985);
}

.pill-icon {
  width: 26px;
  height: 26px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--site-soft);
  color: var(--site-ink);
  flex: none;
}

.pill-icon mdui-icon-dns,
.pill-icon mdui-icon-cloud {
  font-size: 15px;
}

.pill-copy {
  display: flex;
  flex-direction: column;
  gap: 3px;
  line-height: 1;
  white-space: nowrap;
}

.pill-value {
  font-size: 13px;
  font-weight: 550;
  letter-spacing: -0.01em;
  line-height: 1;
}

.pill-subtitle {
  color: var(--site-ink-soft);
  font-family: var(--site-font-mono);
  font-size: 8px;
  letter-spacing: 0.04em;
  line-height: 1;
}

.pill-live {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--site-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--site-accent) 16%, transparent);
  flex: none;
}

.footer-center {
  justify-self: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-width: 0;
  color: var(--site-ink-soft);
  font-size: 11.5px;
  line-height: 1.4;
  white-space: nowrap;
}

.footer-beian {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 10px;
}

.footer-center a {
  color: inherit;
  text-decoration: none;
}

.footer-center a:hover {
  color: var(--site-ink);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.footer-sep {
  opacity: 0.45;
}

.footer-right {
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.version-info {
  height: 38px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 12px;
  border-radius: 8px;
  color: var(--site-ink-soft);
  font-family: var(--site-font-mono);
  font-size: 11px;
  letter-spacing: 0.02em;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color 0.18s ease,
    color 0.18s ease;
}

.version-info:hover {
  background: var(--site-soft);
  color: var(--site-ink);
}

.commit-icon {
  font-size: 13px;
}

.footer-toggle {
  width: 46px;
  height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--site-ink);
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    color 0.18s ease;
}

.footer-toggle:hover {
  background: var(--site-soft);
}

.footer-toggle:active {
  background: var(--site-line);
}

.toggle-icon {
  font-size: 18px;
}

/* ============ Scrim ============ */
.footer-scrim {
  position: fixed;
  inset: 0;
  z-index: 1;
  background: rgba(0, 0, 0, 0.32);
  -webkit-backdrop-filter: blur(1.5px);
  backdrop-filter: blur(1.5px);
}

.footer-scrim-enter-active,
.footer-scrim-leave-active {
  transition: opacity 0.24s ease;
}

.footer-scrim-enter-from,
.footer-scrim-leave-to {
  opacity: 0;
}

/* ============ Floating panel ============ */
.footer-panel {
  position: fixed;
  left: 0;
  right: 0;
  z-index: 2;
  outline: none;
  max-height: min(72vh, 620px);
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--site-surface);
  border-top: 1px solid var(--site-line);
  border-radius: 26px 26px 0 0;
  box-shadow: 0 -28px 80px rgba(0, 0, 0, 0.18);
}

.panel-grabber {
  width: 38px;
  height: 4px;
  margin: 10px auto 0;
  border-radius: 999px;
  background: var(--site-line-strong);
}

.panel-inner {
  display: grid;
  grid-template-columns: minmax(220px, 0.95fr) minmax(0, 3fr);
  gap: clamp(40px, 6vw, 96px);
  padding-top: 30px;
  padding-bottom: 34px;
}

.panel-brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.panel-tagline {
  margin: 20px 0 0;
  color: var(--site-ink-soft);
  font-size: 14px;
  line-height: 1.6;
}

.panel-status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 22px;
  padding: 7px 11px;
  border: 1px solid var(--site-line);
  border-radius: 999px;
  color: var(--site-ink-soft);
  font-size: 10.5px;
  white-space: nowrap;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--site-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--site-accent) 14%, transparent);
}

.panel-columns {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 28px;
}

.panel-heading {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 12px;
  color: var(--site-ink-soft);
  font-family: var(--site-font-mono);
  font-size: 9.5px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  white-space: nowrap;
}

.panel-rule {
  height: 1px;
  flex: 1;
  min-width: 12px;
  background: var(--site-line);
}

.panel-link {
  display: block;
  width: fit-content;
  padding: 7px 0;
  color: var(--site-ink);
  font-size: 13.5px;
  line-height: 1.35;
  text-decoration: none;
  transition:
    color 0.16s ease,
    transform 0.16s ease;
}

.panel-link:hover {
  color: var(--site-accent);
  transform: translateX(2px);
}

.panel-link.is-disabled {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  color: var(--site-ink-soft);
  opacity: 0.58;
  cursor: default;
}

.panel-link.is-disabled:hover {
  color: var(--site-ink-soft);
  transform: none;
}

.footer-panel-enter-active,
.footer-panel-leave-active {
  transition:
    transform 0.42s cubic-bezier(0.22, 0.8, 0.2, 1),
    opacity 0.28s ease;
}

.footer-panel-enter-from,
.footer-panel-leave-to {
  transform: translateY(100%);
  opacity: 0.7;
}

/* ============ Responsive ============ */
@media (max-width: 1240px) {
  .footer-center {
    white-space: normal;
    text-align: center;
  }

  .footer-beian {
    flex-wrap: wrap;
    justify-content: center;
  }

  .infra-pill {
    padding-left: 8px;
    padding-right: 13px;
  }
}

@media (max-width: 980px) {
  .footer-bar-inner {
    display: flex;
    flex-wrap: wrap;
    padding-top: 10px;
    padding-bottom: 10px;
    gap: 10px 18px;
  }

  .footer-left {
    order: 1;
  }

  .footer-right {
    order: 2;
    margin-left: auto;
  }

  .footer-center {
    order: 3;
    flex-basis: 100%;
    max-width: none;
    font-size: 10px;
  }

  .footer-beian {
    font-size: 9px;
  }

  .panel-inner {
    grid-template-columns: 1fr;
    gap: 30px;
    padding-top: 24px;
  }

  .panel-brand {
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: center;
    gap: 8px 24px;
  }

  .panel-tagline {
    margin: 0;
    font-size: 12.5px;
  }

  .panel-status {
    grid-column: 1 / -1;
    margin-top: 4px;
    width: fit-content;
  }

  .panel-columns {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 32px;
  }
}

@media (max-width: 680px) {
  .footer-bar-inner {
    align-items: flex-start;
  }

  .footer-left {
    flex: 1 1 100%;
  }

  .infra-pill {
    flex: 1;
    justify-content: flex-start;
  }

  .footer-right {
    flex: 1 1 100%;
    justify-content: space-between;
    margin-left: 0;
  }

  .footer-center {
    align-items: flex-start;
    text-align: left;
  }

  .footer-beian {
    justify-content: flex-start;
  }

  .footer-panel {
    max-height: 80vh;
    border-radius: 20px 20px 0 0;
  }

  .panel-columns {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px 24px;
  }
}
</style>
