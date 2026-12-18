<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import PageHeader from '../components/PageHeader.vue'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()
const firstName = ref('Иван')
const lastName = ref('Иванович')

function save() {
  router.push('/profile/edit')
}
</script>

<template>
  <section class="page edit-name">
    <PageHeader title="Изменить имя" back-to="/profile/edit" />

    <form class="form" @submit.prevent="save">
      <label class="form__group">
        <span class="form__label">Имя</span>
        <input v-model="firstName" type="text" class="field field--plain" autocomplete="given-name" />
      </label>

      <label class="form__group">
        <span class="form__label">Фамилия</span>
        <input v-model="lastName" type="text" class="field field--plain" autocomplete="family-name" />
      </label>

      <button type="submit" class="btn btn--primary btn--block">Сохранить изменения</button>
      <router-link to="/profile/edit" class="cancel-link">Отменить</router-link>
    </form>

    <BottomNav />
  </section>
</template>
