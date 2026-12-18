<script setup>
import { useRouter } from 'vue-router'
import PageHeader from '../components/PageHeader.vue'
import BottomNav from '../components/BottomNav.vue'
import Icon from '../components/Icon.vue'

const router = useRouter()

function save() {
  router.push('/profile/edit')
}
</script>

<template>
  <section class="page edit-photo">
    <PageHeader title="Изменить фотографию" back-to="/profile/edit" />

    <div class="upload-row">
      <span>Загрузить фото</span>
      <button type="button" class="icon-btn" aria-label="Выбрать файл">
        <Icon name="paperclip" :size="20" />
      </button>
    </div>

    <p class="preview-label">Предварительный просмотр</p>

    <div class="photo-preview">
      <div class="avatar avatar--lg">
        <Icon name="image" :size="38" />
      </div>
    </div>

    <button type="button" class="btn btn--primary btn--block" @click="save">Сохранить изменения</button>
    <router-link to="/profile/edit" class="cancel-link">Отменить</router-link>

    <BottomNav />
  </section>
</template>
