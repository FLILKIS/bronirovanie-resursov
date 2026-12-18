<script setup>
import { reactive } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import BottomNav from '../components/BottomNav.vue'

const settings = reactive({
  email: false,
  push: true,
  sms: true,
})

const items = [
  { key: 'email', label: 'Электронная почта' },
  { key: 'push', label: 'Пуш-уведомления' },
  { key: 'sms', label: 'СМС' },
]

function toggle(key) {
  settings[key] = !settings[key]
}
</script>

<template>
  <section class="page notifications">
    <PageHeader title="Уведомления" back-to="/settings" />

    <ul class="toggle-list">
      <li v-for="item in items" :key="item.key" class="toggle-list__row">
        <span>{{ item.label }}</span>
        <button
          type="button"
          class="switch"
          :class="{ 'is-on': settings[item.key] }"
          role="switch"
          :aria-checked="settings[item.key]"
          :aria-label="item.label"
          @click="toggle(item.key)"
        >
          <span class="switch__thumb"></span>
        </button>
      </li>
    </ul>

    <router-link to="/lock" class="preview-link">Предпросмотр уведомлений на экране блокировки</router-link>

    <BottomNav />
  </section>
</template>
