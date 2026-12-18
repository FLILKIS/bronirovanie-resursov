<script setup>
import { useRoute } from 'vue-router'
import Icon from './Icon.vue'

const route = useRoute()
</script>

<template>
  <nav class="bottom-nav" aria-label="Основная навигация">
    <router-link to="/search" class="bottom-nav__item" :class="{ 'is-active': route.path === '/search' }" aria-label="Поиск">
      <Icon name="search" :size="25" />
    </router-link>
    <router-link to="/home" class="bottom-nav__item" :class="{ 'is-active': ['/home', '/favorites', '/booking'].includes(route.path) }" aria-label="Главная">
      <Icon name="home" :size="25" />
    </router-link>
    <router-link to="/account" class="bottom-nav__item" :class="{ 'is-active': ['/account', '/settings', '/my-calendar', '/notifications', '/profile/edit', '/profile/name', '/profile/photo', '/profile/password'].includes(route.path) }" aria-label="Аккаунт">
      <Icon name="user" :size="25" />
    </router-link>
  </nav>
</template>
