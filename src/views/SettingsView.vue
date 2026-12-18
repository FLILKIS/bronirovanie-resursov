<script setup>
import Icon from '../components/Icon.vue'
import BottomNav from '../components/BottomNav.vue'
</script>

<template>
  <section class="page settings">
    <div class="profile-hero">
      <router-link to="/account" class="profile-hero__back" aria-label="Назад">
        <Icon name="back" :size="32" />
      </router-link>
      <div class="avatar avatar--lg">
        <Icon name="image" :size="38" />
      </div>
      <div class="profile-hero__name">Иван Иванович</div>
    </div>

    <ul class="menu">
      <li>
        <router-link to="/notifications" class="menu__row">
          <span>Уведомления</span>
          <Icon name="chevron" :size="22" />
        </router-link>
      </li>
      <li>
        <router-link to="/profile/edit" class="menu__row">
          <span>Редактировать профиль</span>
          <Icon name="chevron" :size="22" />
        </router-link>
      </li>
      <li>
        <router-link to="/auth" class="menu__row menu__row--danger">
          <span>Выйти из аккаунта</span>
        </router-link>
      </li>
    </ul>

    <BottomNav />
  </section>
</template>
