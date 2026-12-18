<script setup>
import { computed } from 'vue'
import TopSearch from '../components/TopSearch.vue'
import ResourceCard from '../components/ResourceCard.vue'
import BottomNav from '../components/BottomNav.vue'
import { store } from '../store.js'

const favorites = computed(() => store.resources.filter((r) => r.favorite))

function toggleFavorite(id) {
  store.toggleFavorite(id)
}
</script>

<template>
  <section class="page favorites">
    <TopSearch />

    <h2 class="section-title">Избранное</h2>

    <div class="cards-grid">
      <ResourceCard
        v-for="item in favorites"
        :key="item.id"
        :item="item"
        @toggle="toggleFavorite"
      />
    </div>

    <p v-if="!favorites.length" class="empty-note">Пока ничего не добавлено в избранное.</p>

    <BottomNav />
  </section>
</template>
