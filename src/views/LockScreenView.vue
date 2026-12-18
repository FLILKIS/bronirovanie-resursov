<script setup>
import Icon from '../components/Icon.vue'
</script>

<template>
  <section class="lock-screen">
    <div class="lock-screen__bg" aria-hidden="true">
      <svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="lockTop" cx="50%" cy="0%" r="75%">
            <stop offset="0" stop-color="#c26bf0" />
            <stop offset="0.55" stop-color="#7b2bb5" />
            <stop offset="1" stop-color="#12071c" />
          </radialGradient>
          <radialGradient id="lockBottom" cx="50%" cy="100%" r="60%">
            <stop offset="0" stop-color="#b98cf0" />
            <stop offset="0.5" stop-color="#6c2fa8" />
            <stop offset="1" stop-color="#12071c" />
          </radialGradient>
        </defs>
        <rect width="390" height="844" fill="#0b0710" />
        <rect width="390" height="520" fill="url(#lockTop)" />
        <rect y="520" width="390" height="324" fill="url(#lockBottom)" />
        <circle cx="195" cy="330" r="165" fill="#0a0610" opacity="0.92" />
        <circle cx="195" cy="590" r="165" fill="#0a0610" opacity="0.92" />
        <circle cx="195" cy="330" r="166" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2" />
        <circle cx="195" cy="590" r="166" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2" />
      </svg>
    </div>

    <div class="lock-screen__content">
      <router-link to="/notifications" class="lock-screen__back" aria-label="Назад">‹ Назад</router-link>

      <p class="lock-screen__date">Monday, May 24</p>
      <p class="lock-screen__time">9:41</p>

      <div class="lock-screen__notifications">
        <article class="push">
          <span class="push__icon">28</span>
          <div class="push__body">
            <div class="push__head">
              <span class="push__app">Бронирование</span>
              <span class="push__time">1 мин назад</span>
            </div>
            <p class="push__text">Напоминаем! Сегодня у Вас бронь «Конференц-зал Европа» на 20:00</p>
          </div>
        </article>

        <article class="push">
          <span class="push__icon">28</span>
          <div class="push__body">
            <div class="push__head">
              <span class="push__app">Бронирование</span>
              <span class="push__time">5 мин назад</span>
            </div>
            <p class="push__text">Анастасия забронировала Ваш ресурс «Фотограф на мероприятие» 27 мая на 16:00</p>
          </div>
        </article>
      </div>

      <div class="lock-screen__actions">
        <span class="lock-round"><Icon name="flash" :size="22" /></span>
        <span class="lock-round"><Icon name="camera" :size="22" /></span>
      </div>
      <span class="lock-screen__home" aria-hidden="true"></span>
    </div>
  </section>
</template>
