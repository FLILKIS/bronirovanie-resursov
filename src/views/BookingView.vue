<script setup>
import { ref, computed, reactive } from 'vue'
import Icon from '../components/Icon.vue'
import BottomNav from '../components/BottomNav.vue'
import CalendarMonth from '../components/CalendarMonth.vue'
import { calendar, timeSlots } from '../data.js'

const selected = ref(21)
const booked = reactive({})

const accentDays = [22, 23, 24, 25, 26, 27, 28, 29, 30, 31]

const slotsTitle = computed(() => `Время на ${selected.value} мая:`)

function onSelect(cell) {
  selected.value = cell.day
}

function book(time) {
  booked[time] = !booked[time]
}
</script>

<template>
  <section class="page booking">
    <div class="page-top-back">
      <router-link to="/home" class="back-link" aria-label="Назад">
        <Icon name="back" :size="30" />
      </router-link>
    </div>

    <CalendarMonth
      :year="calendar.year"
      :month-index="calendar.monthIndex"
      :selected="selected"
      :accent="accentDays"
      @select="onSelect"
    />

    <h2 class="booking__resource">Маникюр в студии «BeMy»</h2>

    <h3 class="booking__subtitle">{{ slotsTitle }}</h3>

    <ul class="slots">
      <li v-for="slot in timeSlots" :key="slot.time" class="slots__row">
        <span class="slots__time">{{ slot.time }}</span>
        <button
          v-if="slot.busy"
          type="button"
          class="btn btn--slot btn--slot-busy"
          disabled
        >
          Время занято
        </button>
        <button
          v-else
          type="button"
          class="btn btn--slot"
          :class="{ 'is-booked': booked[slot.time] }"
          @click="book(slot.time)"
        >
          {{ booked[slot.time] ? 'Забронировано' : 'Забронировать' }}
        </button>
      </li>
    </ul>

    <BottomNav />
  </section>
</template>
