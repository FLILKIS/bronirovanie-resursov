<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import SettingsView from './views/SettingsView.vue'

const route = useRoute()
const isDesktop = ref(false)
let mq = null

const onMqChange = (e) => {
  isDesktop.value = e.matches
}

onMounted(() => {
  mq = window.matchMedia('(min-width: 1024px)')
  isDesktop.value = mq.matches
  mq.addEventListener('change', onMqChange)
})

onBeforeUnmount(() => {
  if (mq) mq.removeEventListener('change', onMqChange)
})

const showModal = computed(() => isDesktop.value && !!route.meta.modal)
</script>

<template>
  <div class="app-shell" :class="{ 'is-desktop': isDesktop, 'is-bare': !!route.meta.bare }">
    <div v-if="isDesktop && !route.meta.bare" class="browser-chrome" aria-hidden="true">
      <div class="chrome-left">
        <span class="chrome-dot chrome-dot--red"></span>
        <span class="chrome-dot chrome-dot--yellow"></span>
        <span class="chrome-dot chrome-dot--green"></span>
        <span class="chrome-tab">
          <span class="chrome-tab__favicon">28</span>
          Бронирование общих ресурсов
        </span>
      </div>
      <div class="chrome-url">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
        https://broni.com
      </div>
      <div class="chrome-right">
        <span>+</span>
        <span>⋯</span>
      </div>
    </div>

    <div class="app-viewport">
      <template v-if="showModal">
        <SettingsView class="backdrop-view" />
        <div class="modal-layer">
          <div class="modal-card">
            <router-view />
          </div>
        </div>
      </template>
      <router-view v-else />
    </div>
  </div>
</template>
