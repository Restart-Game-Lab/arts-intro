<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import BrandLogo from '@/components/BrandLogo.vue'
import { useTheme } from '@/composables/useTheme'
import {
  ACCOUNT_CENTER_URL,
  primaryNavigation,
  type NavItem,
  type NavMenu,
  type SiteLink,
} from '@/config/siteLinks'

import '@mdui/icons/light-mode.js'
import '@mdui/icons/dark-mode.js'
import '@mdui/icons/arrow-outward.js'
import '@mdui/icons/account-circle.js'
import '@mdui/icons/menu.js'
import '@mdui/icons/close.js'

type MenuNavItem = NavItem & { menu: NavMenu }

const homePath = '/'

const { themeIcon, toggleTheme } = useTheme()
const router = useRouter()
const route = useRoute()
const mobileOpen = ref(false)
const mobileMenuOpen = ref<string | null>(null)
const activeMenu = ref<string | null>(null)

const currentPath = computed(() => route.path)
const navItems = computed<NavItem[]>(() => primaryNavigation)
const menuItems = computed<MenuNavItem[]>(() =>
  primaryNavigation.filter((item): item is MenuNavItem => Boolean(item.menu)),
)
const plainItems = computed<NavItem[]>(() => primaryNavigation.filter((item) => !item.menu))

let closeTimer: ReturnType<typeof setTimeout> | undefined

const cancelCloseMenu = () => {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = undefined
  }
}

const openMenu = (item: MenuNavItem) => {
  cancelCloseMenu()
  activeMenu.value = item.label
}

const closeMenu = () => {
  cancelCloseMenu()
  activeMenu.value = null
}

const scheduleCloseMenu = () => {
  cancelCloseMenu()
  closeTimer = setTimeout(() => {
    activeMenu.value = null
    closeTimer = undefined
  }, 160)
}

const isActive = (item: NavItem) => {
  if (!item.href) return false
  if (item.href === currentPath.value) return true
  return item.href !== '/' && currentPath.value.startsWith(item.href)
}

const navigateHome = () => {
  mobileOpen.value = false
  mobileMenuOpen.value = null
  closeMenu()
  if (route.path !== homePath) router.push(homePath)
}

const toggleMobileNav = () => {
  mobileOpen.value = !mobileOpen.value
  if (!mobileOpen.value) mobileMenuOpen.value = null
  closeMenu()
}

const toggleMobileMenu = (item: NavItem) => {
  mobileMenuOpen.value = mobileMenuOpen.value === item.label ? null : item.label
}

const handleLink = (event: MouseEvent, link: SiteLink) => {
  mobileOpen.value = false
  mobileMenuOpen.value = null
  closeMenu()

  if (!link.href) {
    event.preventDefault()
    return
  }

  if (link.href.startsWith('/')) {
    event.preventDefault()
    router.push(link.href)
  }
}

const linkTarget = (link: SiteLink) => (link.external && !link.disabled ? '_blank' : undefined)
const linkRel = (link: SiteLink) => (linkTarget(link) === '_blank' ? 'noopener noreferrer' : undefined)

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    closeMenu()
    mobileMenuOpen.value = null
    mobileOpen.value = false
  }
}

const onResize = () => {
  if (window.innerWidth <= 1100) closeMenu()
}

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
    mobileMenuOpen.value = null
    closeMenu()
  },
)

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
  cancelCloseMenu()
})
</script>

<template>
  <header class="site-header">
    <Transition name="nav-scrim">
      <div v-if="activeMenu" class="nav-scrim" aria-hidden="true" @click="closeMenu"></div>
    </Transition>

    <div class="navbar">
      <div class="shell navbar-inner">
        <button class="brand-button" type="button" aria-label="返回首页" @click="navigateHome">
          <BrandLogo />
        </button>

        <nav class="primary-nav" aria-label="主导航">
          <div
            v-for="(item, index) in menuItems"
            :key="item.label"
            class="nav-item-wrap"
            @mouseenter="openMenu(item)"
            @mouseleave="scheduleCloseMenu"
          >
            <button
              class="nav-link nav-trigger"
              :class="{ open: activeMenu === item.label }"
              type="button"
              aria-haspopup="true"
              :aria-expanded="activeMenu === item.label"
              :aria-controls="`nav-menu-${index}`"
              @click="openMenu(item)"
            >
              {{ item.label }}
              <span class="nav-plus" :class="{ open: activeMenu === item.label }" aria-hidden="true"></span>
            </button>

            <Transition name="mega">
              <div
                v-if="activeMenu === item.label"
                :id="`nav-menu-${index}`"
                class="mega-menu"
                @mouseenter="cancelCloseMenu"
              >
                <div class="mega-card">
                  <div class="mega-main">
                    <div class="mega-columns">
                      <div v-for="column in item.menu.columns" :key="column.title" class="mega-column">
                        <h3 class="mega-heading">
                          <span>{{ column.title }}</span>
                          <span class="mega-rule" aria-hidden="true"></span>
                        </h3>

                        <template v-for="link in column.links" :key="link.label">
                          <span
                            v-if="link.disabled"
                            class="mega-link is-disabled"
                            aria-disabled="true"
                          >
                            <span class="mega-link-copy">
                              <span class="mega-link-label">{{ link.label }}</span>
                            </span>
                            <span class="soon-tag">规划中</span>
                          </span>

                          <a
                            v-else
                            class="mega-link"
                            :href="link.href"
                            :target="linkTarget(link)"
                            :rel="linkRel(link)"
                            @click="handleLink($event, link)"
                          >
                            <span class="mega-link-copy">
                              <span class="mega-link-label">{{ link.label }}</span>
                              <span v-if="link.note" class="mega-link-note">{{ link.note }}</span>
                            </span>
                            <mdui-icon-arrow-outward
                              v-if="link.external"
                              class="mega-link-arrow"
                            ></mdui-icon-arrow-outward>
                          </a>
                        </template>
                      </div>
                    </div>

                    <aside class="mega-promo">
                      <div class="promo-shot" aria-hidden="true">
                        <div class="shot-top">
                          <span class="shot-dots"><i></i><i></i><i></i></span>
                          <span class="shot-name">RESTART EDGE</span>
                          <span class="shot-live"></span>
                        </div>
                        <div class="shot-rows">
                          <div class="shot-row">
                            <span>CN-PKX-01</span>
                            <span class="shot-track"><i style="width: 78%"></i></span>
                            <span>18ms</span>
                          </div>
                          <div class="shot-row">
                            <span>腾讯云EO</span>
                            <span class="shot-track"><i style="width: 64%"></i></span>
                            <span>24ms</span>
                          </div>
                          <div class="shot-row">
                            <span>GLOBAL</span>
                            <span class="shot-track"><i style="width: 88%"></i></span>
                            <span>99.99%</span>
                          </div>
                        </div>
                        <span class="shot-halo"></span>
                      </div>

                      <span class="promo-eyebrow">{{ item.menu.info.eyebrow }}</span>
                      <h3 class="promo-title">{{ item.menu.info.title }}</h3>
                      <p class="promo-desc">{{ item.menu.info.description }}</p>
                    </aside>
                  </div>
                </div>
              </div>
            </Transition>
          </div>

          <a
            v-for="item in plainItems"
            :key="item.label"
            class="nav-link"
            :class="{ active: isActive(item) }"
            :href="item.href"
            @click="handleLink($event, item)"
          >
            {{ item.label }}
          </a>
        </nav>

        <div class="header-actions">
          <mdui-tooltip content="用户中心">
            <a class="icon-button account-button" :href="ACCOUNT_CENTER_URL" aria-label="用户中心">
              <mdui-icon-account-circle></mdui-icon-account-circle>
            </a>
          </mdui-tooltip>

          <mdui-tooltip content="切换主题">
            <button class="icon-button theme-button" type="button" aria-label="切换主题" @click="toggleTheme">
              <component :is="`mdui-icon-${themeIcon}`"></component>
            </button>
          </mdui-tooltip>

          <button
            class="icon-button mobile-menu-button"
            type="button"
            :aria-expanded="mobileOpen"
            aria-label="打开导航"
            @click="toggleMobileNav"
          >
            <mdui-icon-menu v-if="!mobileOpen"></mdui-icon-menu>
            <mdui-icon-close v-else></mdui-icon-close>
          </button>
        </div>
      </div>
    </div>

    <Transition name="mobile-nav">
      <nav v-if="mobileOpen" class="mobile-nav" aria-label="移动端导航">
        <div class="shell mobile-nav-inner">
          <template v-for="item in navItems" :key="item.label">
            <template v-if="item.menu">
              <button
                class="mobile-nav-link mobile-nav-toggle"
                :class="{ open: mobileMenuOpen === item.label }"
                type="button"
                :aria-expanded="mobileMenuOpen === item.label"
                @click="toggleMobileMenu(item)"
              >
                <span>{{ item.label }}</span>
                <span class="nav-plus" :class="{ open: mobileMenuOpen === item.label }" aria-hidden="true"></span>
              </button>

              <div v-if="mobileMenuOpen === item.label" class="mobile-submenu">
                <div
                  v-for="column in item.menu?.columns ?? []"
                  :key="column.title"
                  class="mobile-submenu-group"
                >
                  <span class="mobile-submenu-heading">{{ column.title }}</span>

                  <template v-for="link in column.links" :key="link.label">
                    <a
                      v-if="!link.disabled"
                      class="mobile-submenu-link"
                      :href="link.href"
                      :target="linkTarget(link)"
                      :rel="linkRel(link)"
                      @click="handleLink($event, link)"
                    >
                      <span class="mobile-submenu-copy">
                        <span>{{ link.label }}</span>
                        <span v-if="link.note" class="mobile-submenu-note">{{ link.note }}</span>
                      </span>
                      <mdui-icon-arrow-outward
                        v-if="link.external"
                        class="mobile-submenu-arrow"
                      ></mdui-icon-arrow-outward>
                    </a>

                    <span v-else class="mobile-submenu-link is-disabled" aria-disabled="true">
                      <span>{{ link.label }}</span>
                      <span class="soon-tag">规划中</span>
                    </span>
                  </template>
                </div>
              </div>
            </template>

            <a
              v-else
              class="mobile-nav-link"
              :class="{ active: isActive(item) }"
              :href="item.href"
              @click="handleLink($event, item)"
            >
              <span>{{ item.label }}</span>
              <mdui-icon-arrow-outward class="inline-icon"></mdui-icon-arrow-outward>
            </a>
          </template>
        </div>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.site-header {
  position: relative;
  z-index: 120;
  background: var(--site-surface);
  border-bottom: 1px solid var(--site-line);
}

.navbar {
  position: relative;
  z-index: 3;
  background: var(--site-surface);
}

.navbar-inner {
  height: 76px;
  display: flex;
  align-items: center;
  gap: 46px;
}

.brand-button {
  display: inline-flex;
  align-items: center;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.primary-nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-item-wrap {
  display: inline-flex;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 9px 11px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--site-ink);
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    color 0.18s ease;
}

.nav-link:hover,
.nav-link.open {
  background: var(--site-soft);
}

.nav-link.active {
  background: var(--site-soft);
}

.nav-plus {
  position: relative;
  width: 13px;
  height: 13px;
  opacity: 0.48;
}

.nav-plus::before,
.nav-plus::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  border-radius: 1px;
  background: currentColor;
  transform: translate(-50%, -50%);
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}

.nav-plus::before {
  width: 9px;
  height: 1.4px;
}

.nav-plus::after {
  width: 1.4px;
  height: 9px;
}

.nav-plus.open::after {
  transform: translate(-50%, -50%) scaleY(0);
  opacity: 0;
}

/* Backdrop shared language with the floating footer panel */
.nav-scrim {
  position: fixed;
  inset: 0;
  z-index: 1;
  background: rgba(0, 0, 0, 0.32);
  -webkit-backdrop-filter: blur(1.5px);
  backdrop-filter: blur(1.5px);
}

.nav-scrim-enter-active,
.nav-scrim-leave-active {
  transition: opacity 0.22s ease;
}

.nav-scrim-enter-from,
.nav-scrim-leave-to {
  opacity: 0;
}

/* Mega menu */
.mega-menu {
  position: absolute;
  top: 100%;
  left: 50%;
  z-index: 5;
  width: min(920px, calc(100vw - 48px));
  padding-top: 12px;
  transform: translateX(-50%);
}

.mega-card {
  border: 1px solid var(--site-line);
  border-radius: 14px;
  background: var(--site-surface);
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.16);
  overflow: hidden;
}

.mega-main {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 288px;
  gap: 34px;
  padding: 30px 32px 28px;
}

.mega-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 30px;
  align-content: start;
}

.mega-heading {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 8px;
  color: var(--site-ink-soft);
  font-family: var(--site-font-mono);
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  white-space: nowrap;
}

.mega-rule {
  flex: 1;
  height: 1px;
  min-width: 10px;
  background: var(--site-line);
}

.mega-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  margin-left: -10px;
  padding: 9px 10px;
  border-radius: 6px;
  color: var(--site-ink);
  font-size: 15px;
  font-weight: 500;
  line-height: 1.4;
  text-decoration: none;
  transition:
    background-color 0.16s ease,
    color 0.16s ease;
}

.mega-link:hover {
  background: var(--site-soft);
}

.mega-link.is-disabled {
  color: var(--site-ink-soft);
  font-weight: 400;
  opacity: 0.58;
  cursor: default;
}

.mega-link.is-disabled:hover {
  background: transparent;
}

.mega-link-copy {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.mega-link-label {
  line-height: 1.4;
}

.mega-link-note {
  color: var(--site-ink-soft);
  font-family: var(--site-font-mono);
  font-size: 8.5px;
  font-weight: 400;
  line-height: 1.3;
  letter-spacing: 0.01em;
}

.mega-link-arrow {
  flex: none;
  color: var(--site-ink-soft);
  font-size: 14px;
  opacity: 0.6;
  transition: opacity 0.16s ease;
}

.mega-link:hover .mega-link-arrow {
  opacity: 1;
}

/* Promo card */
.mega-promo {
  display: flex;
  flex-direction: column;
  padding: 16px;
  border: 1px solid var(--site-line);
  border-radius: 12px;
  background: var(--site-soft);
}

.promo-shot {
  position: relative;
  height: 148px;
  padding: 12px;
  margin-bottom: 17px;
  border-radius: 8px;
  overflow: hidden;
  background: #14161a;
  color: #f3f5f8;
}

.shot-top {
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
  z-index: 1;
}

.shot-dots {
  display: inline-flex;
  gap: 3px;
}

.shot-dots i {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.4;
}

.shot-name {
  font-family: var(--site-font-mono);
  font-size: 6.5px;
  letter-spacing: 0.12em;
  opacity: 0.72;
}

.shot-live {
  width: 5px;
  height: 5px;
  margin-left: auto;
  border-radius: 50%;
  background: var(--site-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--site-accent) 22%, transparent);
}

.shot-rows {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 16px;
}

.shot-row {
  display: grid;
  grid-template-columns: 58px minmax(0, 1fr) 38px;
  align-items: center;
  gap: 8px;
  font-family: var(--site-font-mono);
  font-size: 6.5px;
  letter-spacing: 0.03em;
  opacity: 0.8;
}

.shot-track {
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  overflow: hidden;
}

.shot-track i {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--site-accent);
}

.shot-row span:last-child {
  text-align: right;
  opacity: 0.7;
}

.shot-halo {
  position: absolute;
  right: -34px;
  bottom: -50px;
  width: 130px;
  height: 130px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 50%;
}

.shot-halo::after {
  content: '';
  position: absolute;
  inset: 22px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 50%;
}

.promo-eyebrow {
  color: var(--site-accent);
  font-family: var(--site-font-mono);
  font-size: 8px;
  font-weight: 500;
  letter-spacing: 0.12em;
}

.promo-title {
  margin: 8px 0 0;
  color: var(--site-ink);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: -0.015em;
}

.promo-desc {
  margin: 7px 0 0;
  color: var(--site-ink-soft);
  font-size: 11.5px;
  line-height: 1.6;
}

.inline-icon {
  font-size: 14px;
}

/* Header actions */
.header-actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 6px;
}

.icon-button {
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--site-ink);
  cursor: pointer;
  transition: background-color 0.18s ease;
}

.icon-button:hover {
  background: var(--site-soft);
}

.account-button,
.theme-button {
  opacity: 0.72;
}

.account-button:hover,
.theme-button:hover {
  opacity: 1;
}

.account-button mdui-icon-account-circle {
  font-size: 20px;
}

.theme-button mdui-icon-light-mode,
.theme-button mdui-icon-dark-mode {
  font-size: 19px;
}

.mobile-menu-button {
  display: none;
}

.mobile-nav {
  display: none;
}

.mega-enter-active,
.mega-leave-active {
  transition:
    opacity 0.18s ease,
    translate 0.2s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.mega-enter-from,
.mega-leave-to {
  opacity: 0;
  translate: 0 -6px;
}

/* Responsive */
@media (max-width: 1100px) {
  .primary-nav {
    display: none;
  }

  .navbar-inner {
    gap: 20px;
  }

  .mobile-menu-button {
    display: inline-flex;
  }

  .mobile-nav {
    display: block;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 5;
    max-height: calc(100vh - 68px);
    overflow-y: auto;
    background: var(--site-surface);
    border-bottom: 1px solid var(--site-line);
    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.08);
  }

  .mobile-nav-inner {
    padding-top: 14px;
    padding-bottom: 24px;
  }

  .mobile-nav-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 15px 2px;
    border: 0;
    border-bottom: 1px solid var(--site-line);
    background: transparent;
    color: var(--site-ink);
    font-family: inherit;
    font-size: 16px;
    font-weight: 500;
    text-align: left;
    text-decoration: none;
  }

  .mobile-nav-toggle {
    cursor: pointer;
  }

  .mobile-nav-toggle.open {
    color: var(--site-accent);
  }

  .mobile-nav-link.active {
    color: var(--site-accent);
  }

  .mobile-nav-link .inline-icon {
    opacity: 0.34;
  }

  .mobile-submenu {
    padding: 8px 0 14px;
    border-bottom: 1px solid var(--site-line);
  }

  .mobile-submenu-group + .mobile-submenu-group {
    margin-top: 14px;
  }

  .mobile-submenu-heading {
    display: block;
    margin: 8px 2px 4px;
    color: var(--site-ink-soft);
    font-family: var(--site-font-mono);
    font-size: 8.5px;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .mobile-submenu-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 2px 10px 12px;
    border-radius: 6px;
    color: var(--site-ink);
    font-size: 14px;
    text-decoration: none;
  }

  .mobile-submenu-link:hover {
    background: var(--site-soft);
  }

  .mobile-submenu-link.is-disabled {
    color: var(--site-ink-soft);
    opacity: 0.58;
    cursor: default;
  }

  .mobile-submenu-link.is-disabled:hover {
    background: transparent;
  }

  .mobile-submenu-copy {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }

  .mobile-submenu-note {
    color: var(--site-ink-soft);
    font-family: var(--site-font-mono);
    font-size: 8px;
    line-height: 1.3;
  }

  .mobile-submenu-arrow {
    flex: none;
    color: var(--site-ink-soft);
    font-size: 13px;
    opacity: 0.6;
  }
}

@media (max-width: 760px) {
  .navbar-inner {
    height: 68px;
  }

  .header-actions {
    gap: 4px;
  }
}

.mobile-nav-enter-active,
.mobile-nav-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.24s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.mobile-nav-enter-from,
.mobile-nav-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
