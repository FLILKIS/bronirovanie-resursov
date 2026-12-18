<script setup>
import Icon from './Icon.vue'

defineProps({
  title: { type: String, required: true },
  backTo: { type: String, default: '/account' },
})
</script>

<template>
  <header class="page-header">
    <router-link :to="backTo" class="page-header__back" aria-label="Назад">
      <Icon name="back" :size="30" />
    </router-link>
    <h1 class="page-header__title">{{ title }}</h1>
    <span class="page-header__spacer"></span>
  </header>
</template>
