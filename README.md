# Бронирование общих ресурсов

Учебный проект по вёрстке макета Figma на **Vue 3 + Vite**. Реализованы все экраны мобильной и десктопной версий приложения для бронирования общих ресурсов (только вёрстка, без бэкенда).

**Макет:** [Бронирование общих ресурсов — Figma](https://www.figma.com/design/N7y6vprM04PvIQ657aCFI1/%D0%91%D1%80%D0%BE%D0%BD%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5-%D0%BE%D0%B1%D1%89%D0%B8%D1%85-%D1%80%D0%B5%D1%81%D1%83%D1%80%D1%81%D0%BE%D0%B2?node-id=0-1&p=f)

**Демо (GitHub Pages):** https://flilkis.github.io/bronirovanie-resursov/

## Стек

- Vue 3 (Composition API, `<script setup>`)
- Vue Router 4 (hash-история — удобно для GitHub Pages)
- Vite 6
- Чистый CSS (адаптив: мобильная и десктопная версии)

## Запуск

```bash
npm install
npm run dev      # локальная разработка
npm run build    # сборка в dist/
npm run preview  # предпросмотр сборки
```

## Экраны

| Маршрут | Экран (макет) |
| --- | --- |
| `/` | Экран загрузки |
| `/auth` | Авторизация |
| `/home` | Главная страница |
| `/search` | Поиск |
| `/account` | Аккаунт |
| `/booking` | Календарное бронирование |
| `/favorites` | Избранное |
| `/my-calendar` | Мой календарь |
| `/settings` | Настройки |
| `/notifications` | Уведомления |
| `/profile/edit` | Редактировать профиль |
| `/profile/name` | Изменить имя |
| `/profile/photo` | Изменить фотографию |
| `/profile/password` | Изменить пароль |
| `/lock` | Уведомления на экране блокировки |

На экранах шире 1024px включается десктопная версия: страница оформлена как окно браузера (`https://broni.com`), а экраны редактирования профиля открываются модальными окнами поверх страницы настроек — как в макете.

## Структура

```
bronirovanie-resursov/
├── public/favicon.svg
├── src/
│   ├── App.vue              # каркас: окно браузера на десктопе, модальные окна
│   ├── main.js
│   ├── router.js            # маршруты экранов
│   ├── data.js              # ресурсы, категории, календарь, слоты, события
│   ├── store.js             # простое реактивное состояние избранного
│   ├── style.css            # все стили: мобильная + десктопная версии
│   ├── components/          # Icon, BottomNav, TopSearch, ResourceCard, CalendarMonth, PageHeader
│   └── views/               # 15 экранов приложения
├── index.html
├── vite.config.js
└── package.json
```

## Публикация на GitHub Pages

В `vite.config.js` указано `base: './'`, а роутер использует hash-историю, поэтому сборка из `dist/` работает на GitHub Pages без дополнительных настроек.

Сайт опубликован из ветки `main`, папка `/docs` (туда положена свежая сборка `dist/`). После изменений в исходниках:

```bash
npm run build
# скопировать содержимое dist/ в docs/ и закоммитить
```
