import { createRouter, createWebHashHistory } from 'vue-router'

import SplashView from './views/SplashView.vue'
import AuthView from './views/AuthView.vue'
import HomeView from './views/HomeView.vue'
import SearchView from './views/SearchView.vue'
import AccountView from './views/AccountView.vue'
import BookingView from './views/BookingView.vue'
import FavoritesView from './views/FavoritesView.vue'
import MyCalendarView from './views/MyCalendarView.vue'
import SettingsView from './views/SettingsView.vue'
import NotificationsView from './views/NotificationsView.vue'
import EditProfileView from './views/EditProfileView.vue'
import EditNameView from './views/EditNameView.vue'
import EditPhotoView from './views/EditPhotoView.vue'
import EditPasswordView from './views/EditPasswordView.vue'
import LockScreenView from './views/LockScreenView.vue'

const routes = [
  { path: '/', name: 'splash', component: SplashView, meta: { bare: true, title: 'Экран загрузки' } },
  { path: '/auth', name: 'auth', component: AuthView, meta: { bare: true, title: 'Авторизация' } },
  { path: '/home', name: 'home', component: HomeView, meta: { nav: true, title: 'Главная страница' } },
  { path: '/search', name: 'search', component: SearchView, meta: { nav: true, title: 'Поиск' } },
  { path: '/account', name: 'account', component: AccountView, meta: { nav: true, title: 'Аккаунт' } },
  { path: '/booking', name: 'booking', component: BookingView, meta: { nav: true, title: 'Календарное бронирование' } },
  { path: '/favorites', name: 'favorites', component: FavoritesView, meta: { nav: true, title: 'Избранное' } },
  { path: '/my-calendar', name: 'my-calendar', component: MyCalendarView, meta: { nav: true, title: 'Мой календарь' } },
  { path: '/settings', name: 'settings', component: SettingsView, meta: { nav: true, title: 'Настройки' } },
  { path: '/notifications', name: 'notifications', component: NotificationsView, meta: { nav: true, title: 'Уведомления' } },
  { path: '/profile/edit', name: 'profile-edit', component: EditProfileView, meta: { nav: true, modal: true, title: 'Редактировать профиль' } },
  { path: '/profile/name', name: 'profile-name', component: EditNameView, meta: { nav: true, modal: true, title: 'Изменить имя' } },
  { path: '/profile/photo', name: 'profile-photo', component: EditPhotoView, meta: { nav: true, modal: true, title: 'Изменить фотографию' } },
  { path: '/profile/password', name: 'profile-password', component: EditPasswordView, meta: { nav: true, modal: true, title: 'Изменить пароль' } },
  { path: '/lock', name: 'lock', component: LockScreenView, meta: { bare: true, title: 'Уведомления на экране блокировки' } },
  { path: '/:pathMatch(.*)*', redirect: '/home' },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = to.meta.title
    ? `${to.meta.title} — Бронирование общих ресурсов`
    : 'Бронирование общих ресурсов'
})

export default router
