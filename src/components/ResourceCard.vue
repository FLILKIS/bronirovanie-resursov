<script setup>
import Icon from './Icon.vue'

defineProps({
  item: { type: Object, required: true },
})

defineEmits(['toggle'])
</script>

<template>
  <article class="res-card">
    <div class="res-card__photo"></div>
    <div class="res-card__row">
      <div class="res-card__text">
        <h3 class="res-card__title">{{ item.title }}</h3>
        <p class="res-card__address">{{ item.address }}</p>
      </div>
      <div class="res-card__actions">
        <button
          type="button"
          class="res-card__fav"
          :class="{ 'is-active': item.favorite }"
          :aria-label="item.favorite ? 'Убрать из избранного' : 'В избранное'"
          :aria-pressed="item.favorite"
          @click="$emit('toggle', item.id)"
        >
          <Icon :name="item.favorite ? 'heart-fill' : 'heart'" :size="19" />
        </button>
        <button type="button" class="res-card__more" aria-label="Подробнее">
          <Icon name="dots" :size="20" />
        </button>
      </div>
    </div>
  </article>
</template>
