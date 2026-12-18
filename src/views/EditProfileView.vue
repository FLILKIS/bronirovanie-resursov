<script setup>
import PageHeader from '../components/PageHeader.vue'
import BottomNav from '../components/BottomNav.vue'
import Icon from '../components/Icon.vue'
</script>

<template>
  <section class="page edit-profile">
    <PageHeader title="Редактировать профиль" back-to="/settings" />

    <ul class="menu">
      <li>
        <router-link to="/profile/name" class="menu__row">
          <span>Изменить имя</span>
          <Icon name="chevron" :size="22" />
        </router-link>
      </li>
      <li>
        <router-link to="/profile/photo" class="menu__row">
          <span>Изменить фотографию</span>
          <Icon name="chevron" :size="22" />
        </router-link>
      </li>
      <li>
        <router-link to="/profile/password" class="menu__row">
          <span>Изменить пароль</span>
          <Icon name="chevron" :size="22" />
        </router-link>
      </li>
      <li>
        <button type="button" class="menu__row menu__row--danger">
          <span>Удалить аккаунт</span>
        </button>
      </li>
    </ul>

    <BottomNav />
  </section>
</template>
