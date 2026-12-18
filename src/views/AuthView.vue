<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '../components/Icon.vue'

const router = useRouter()
const email = ref('')
const password = ref('')

function submit() {
  router.push('/home')
}
</script>

<template>
  <section class="page page--bare auth">
    <form class="auth__form" @submit.prevent="submit">
      <h1 class="auth__title">Авторизация</h1>

      <label class="field field--icon">
        <Icon name="mail" :size="18" />
        <input v-model="email" type="email" placeholder="Email" autocomplete="email" />
      </label>

      <label class="field field--icon">
        <Icon name="lock" :size="18" />
        <input v-model="password" type="password" placeholder="Password" autocomplete="current-password" />
      </label>

      <div class="auth__forgot">
        <a href="#" @click.prevent>Забыли пароль?</a>
      </div>

      <button class="btn btn--primary auth__submit" type="submit">Войти</button>

      <div class="divider"><span>Или войти с помощью</span></div>

      <div class="auth__socials">
        <button type="button" class="social-btn" aria-label="Войти через Facebook">
          <Icon name="facebook" :size="22" />
        </button>
        <button type="button" class="social-btn" aria-label="Войти через Google">
          <Icon name="google" :size="22" />
        </button>
        <button type="button" class="social-btn" aria-label="Войти через Apple">
          <Icon name="apple" :size="22" />
        </button>
      </div>

      <p class="auth__register">
        У вас нет аккаунта?
        <router-link to="/auth">Регистрация</router-link>
      </p>
    </form>
  </section>
</template>
