<script setup>
import { ref } from 'vue'
import TopSearch from '../components/TopSearch.vue'
import ResourceCard from '../components/ResourceCard.vue'
import BottomNav from '../components/BottomNav.vue'
import { store } from '../store.js'

const tabs = ['Рекомендации', 'Акции', 'Новое']
const activeTab = ref('Рекомендации')

function toggleFavorite(id) {
  store.toggleFavorite(id)
}
</script>

<template>
  <section class="page home">
    <TopSearch />

    <div class="tabs" role="tablist" aria-label="Подборки">
      <button
        v-for="tab in tabs"
        :key="tab"
        type="button"
        role="tab"
        class="tabs__item"
        :class="{ 'is-active': activeTab === tab }"
        :aria-selected="activeTab === tab"
        @click="activeTab = tab"
      >
        {{ tab }}
      </button>
    </div>

    <div class="cards-grid">
      <ResourceCard
        v-for="item in store.resources.slice(0, 6)"
        :key="item.id"
        :item="item"
        @toggle="toggleFavorite"
      />
    </div>

    <BottomNav />
  </section>
</template>
