<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
let timer = null

onMounted(() => {
  timer = setTimeout(() => router.push('/auth'), 2600)
})

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <section class="splash" @click="router.push('/auth')">
    <svg class="splash__lines" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke="rgba(18, 0, 32, 0.5)" stroke-width="2">
        <path d="M-30 40 C 40 0, 95 95, 170 60 S 300 0, 430 60" />
        <path d="M-30 120 C 50 70, 130 150, 210 120 S 330 80, 430 140" />
        <path d="M-40 210 C 40 150, 110 260, 190 210 S 310 150, 430 230" />
        <path d="M-20 330 C 70 250, 120 380, 205 330 S 320 280, 430 360" />
        <path d="M-40 470 C 60 380, 140 520, 230 460 S 330 400, 430 480" />
        <path d="M-30 620 C 60 520, 150 690, 240 620 S 330 560, 430 660" />
        <path d="M-40 790 C 60 700, 140 860, 250 790 S 340 730, 430 820" />
        <path d="M150 250 C 190 220, 240 250, 250 290 C 260 330, 210 360, 170 340 C 130 320, 120 270, 150 250 Z" />
        <path d="M230 540 C 280 510, 330 560, 320 610 C 310 660, 250 670, 220 630 C 190 590, 190 560, 230 540 Z" />
        <path d="M40 660 C 80 630, 130 670, 125 710 C 120 750, 70 760, 45 730 C 20 700, 10 685, 40 660 Z" />
      </g>
    </svg>

    <div class="splash__content">
      <h1 class="splash__title">Бронирование</h1>
      <p class="splash__subtitle">общих ресурсов</p>
    </div>
  </section>
</template>
