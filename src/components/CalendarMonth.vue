<script setup>
import { ref, computed, watch } from 'vue'
import { buildMonth, WEEKDAYS, MONTHS } from '../data.js'
import Icon from './Icon.vue'

const props = defineProps({
  year: { type: Number, required: true },
  monthIndex: { type: Number, required: true },
  selected: { type: Number, default: null },
  outlined: { type: Array, default: () => [] },
  filled: { type: Array, default: () => [] },
  accent: { type: Array, default: () => [] },
})

const emit = defineEmits(['select'])

const y = ref(props.year)
const m = ref(props.monthIndex)

watch(
  () => [props.year, props.monthIndex],
  ([ny, nm]) => {
    y.value = ny
    m.value = nm
  },
)

const cells = computed(() => buildMonth(y.value, m.value))
const label = computed(() => `${MONTHS[m.value]} ${y.value}`)
const isMay2025 = computed(() => y.value === 2025 && m.value === 4)

const hasMarks = computed(
  () => props.selected !== null || props.outlined.length || props.filled.length || props.accent.length,
)

function prevMonth() {
  if (m.value === 0) {
    m.value = 11
    y.value -= 1
  } else {
    m.value -= 1
  }
}

function nextMonth() {
  if (m.value === 11) {
    m.value = 0
    y.value += 1
  } else {
    m.value += 1
  }
}

function cellClass(cell) {
  const marked = isMay2025.value && cell.inMonth
  return {
    'is-muted': !cell.inMonth,
    'is-selected': marked && props.selected === cell.day,
    'is-outline': marked && props.outlined.includes(cell.day),
    'is-filled': marked && props.filled.includes(cell.day),
    'is-accent': marked && props.accent.includes(cell.day),
  }
}
</script>

<template>
  <div class="cal">
    <div class="cal__head">
      <button type="button" class="cal__nav" aria-label="Предыдущий месяц" @click="prevMonth">
        <Icon name="back" :size="20" />
      </button>
      <span class="cal__title">{{ label }}</span>
      <button type="button" class="cal__nav" aria-label="Следующий месяц" @click="nextMonth">
        <Icon name="chevron" :size="20" />
      </button>
    </div>

    <div class="cal__weekdays">
      <span v-for="w in WEEKDAYS" :key="w">{{ w }}</span>
    </div>

    <div class="cal__grid">
      <button
        v-for="(cell, i) in cells"
        :key="i"
        type="button"
        class="cal__day"
        :class="cellClass(cell)"
        :disabled="!cell.inMonth"
        :aria-pressed="cell.inMonth && (props.selected === cell.day || props.outlined.includes(cell.day) || props.filled.includes(cell.day))"
        @click="cell.inMonth && emit('select', cell)"
      >
        {{ cell.day }}
      </button>
    </div>
  </div>
</template>
