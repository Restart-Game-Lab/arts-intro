<template>
  <span class="brand-logo">
    <span class="brand-word">Restart Game Lab</span>
  </span>
</template>

<style scoped>
.brand-logo {
  display: inline-flex;
  align-items: center;
  color: var(--site-ink);
  line-height: 1;
  user-select: none;
  white-space: nowrap;
}

.brand-word {
  font-size: 23px;
  font-weight: 600;
  letter-spacing: -0.045em;
  transform: translateY(-1px);
}

@media (max-width: 760px) {
  .brand-word {
    font-size: 21px;
  }
}
</style>
