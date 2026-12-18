<script setup>
import Icon from '../components/Icon.vue'
import BottomNav from '../components/BottomNav.vue'
</script>

<template>
  <section class="page account">
    <div class="profile-hero">
      <router-link to="/home" class="profile-hero__back" aria-label="Назад">
        <Icon name="back" :size="32" />
      </router-link>
      <div class="avatar avatar--lg">
        <Icon name="image" :size="38" />
      </div>
      <div class="profile-hero__name">Иван Иванович</div>
    </div>

    <ul class="menu">
      <li>
        <router-link to="/favorites" class="menu__row">
          <span>Избранное</span>
          <Icon name="heart" :size="22" />
        </router-link>
      </li>
      <li>
        <router-link to="/my-calendar" class="menu__row">
          <span>Мой календарь</span>
          <span class="cal-badge cal-badge--sm" aria-hidden="true">28</span>
        </router-link>
      </li>
      <li>
        <router-link to="/settings" class="menu__row">
          <span>Настройки</span>
          <Icon name="gear" :size="22" />
        </router-link>
      </li>
    </ul>

    <BottomNav />
  </section>
</template>
