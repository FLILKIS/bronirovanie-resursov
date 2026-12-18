<script setup>
import TopSearch from '../components/TopSearch.vue'
import BottomNav from '../components/BottomNav.vue'
import Icon from '../components/Icon.vue'
import { categories } from '../data.js'
</script>

<template>
  <section class="page search">
    <TopSearch />

    <ul class="category-list">
      <li v-for="cat in categories" :key="cat.name">
        <router-link :to="cat.to" class="category-list__row">
          <span>{{ cat.name }}</span>
          <Icon name="chevron" :size="22" />
        </router-link>
      </li>
    </ul>

    <BottomNav />
  </section>
</template>
