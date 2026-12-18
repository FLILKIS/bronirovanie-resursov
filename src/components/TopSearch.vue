<script setup>
import Icon from './Icon.vue'
</script>

<template>
  <div class="top-search">
    <label class="search-pill">
      <Icon name="search" :size="18" />
      <input type="text" placeholder="Поиск" aria-label="Поиск" />
    </label>
    <button type="button" class="search-filter" aria-label="Фильтры">
      <Icon name="filter" :size="21" />
    </button>
    <router-link to="/my-calendar" class="cal-badge" aria-label="Мой календарь">28</router-link>
  </div>
</template>
