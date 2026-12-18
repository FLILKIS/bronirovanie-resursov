<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import PageHeader from '../components/PageHeader.vue'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()
const oldPassword = ref('')
const newPassword = ref('')
const repeatPassword = ref('')

function save() {
  router.push('/profile/edit')
}
</script>

<template>
  <section class="page edit-password">
    <PageHeader title="Изменить пароль" back-to="/profile/edit" />

    <form class="form" @submit.prevent="save">
      <label class="form__group">
        <span class="form__label">Старый пароль</span>
        <input v-model="oldPassword" type="password" class="field field--plain" autocomplete="current-password" />
      </label>

      <label class="form__group">
        <span class="form__label">Новый пароль</span>
        <input v-model="newPassword" type="password" class="field field--plain" autocomplete="new-password" />
      </label>

      <label class="form__group">
        <span class="form__label">Новый пароль еще раз</span>
        <input v-model="repeatPassword" type="password" class="field field--plain" autocomplete="new-password" />
      </label>

      <button type="submit" class="btn btn--primary btn--block">Сохранить изменения</button>
      <router-link to="/profile/edit" class="cancel-link">Отменить</router-link>
    </form>

    <BottomNav />
  </section>
</template>
