<script setup>
import { ref } from 'vue'
import Icon from '../components/Icon.vue'
import BottomNav from '../components/BottomNav.vue'
import CalendarMonth from '../components/CalendarMonth.vue'
import { calendar, myEvents } from '../data.js'

const canceled = ref([])

function cancel(day) {
  if (!canceled.value.includes(day)) canceled.value.push(day)
}
</script>

<template>
  <section class="page my-calendar">
    <div class="page-top-back">
      <router-link to="/account" class="back-link" aria-label="Назад">
        <Icon name="back" :size="30" />
      </router-link>
    </div>

    <CalendarMonth
      :year="calendar.year"
      :month-index="calendar.monthIndex"
      :outlined="[21]"
      :filled="[24, 27]"
    />

    <div class="divider divider--events"><span>Ваши события:</span></div>

    <ul class="events">
      <li v-for="ev in myEvents" :key="ev.day" class="events__item">
        <div class="events__date">{{ ev.date }}:</div>
        <div class="events__title">{{ ev.title }}</div>
        <div class="events__row">
          <span class="slots__time">{{ ev.time }}</span>
          <button
            type="button"
            class="btn btn--slot btn--slot-busy"
            :class="{ 'is-canceled': canceled.includes(ev.day) }"
            @click="cancel(ev.day)"
          >
            {{ canceled.includes(ev.day) ? 'Отменено' : 'Отменить' }}
          </button>
        </div>
      </li>
    </ul>

    <BottomNav />
  </section>
</template>
