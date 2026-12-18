export const resources = [
  {
    id: 1,
    title: 'Фотограф на мероприятие',
    address: 'г. Иркутск',
    category: 'Фотографы',
    favorite: true,
  },
  {
    id: 2,
    title: 'Конференц-зал «Европа»',
    address: 'г. Иркутск, Улица Байкальская, 69',
    category: 'Конференц-залы',
    favorite: true,
  },
  {
    id: 3,
    title: 'Маникюр в студии «BeMy»',
    address: 'г. Иркутск, Улица Дзержинского, 1',
    category: 'Услуги красоты',
    favorite: false,
  },
  {
    id: 4,
    title: 'Автомобиль «Ford Mustang»',
    address: 'г. Иркутск',
    category: 'Транспорт',
    favorite: true,
  },
  {
    id: 5,
    title: 'Проектор Epson EB-X51',
    address: 'г. Иркутск, Улица Ленина, 10',
    category: 'Оборудование',
    favorite: false,
  },
  {
    id: 6,
    title: 'Акустическая система JBL',
    address: 'г. Иркутск, Улица Карла Маркса, 21',
    category: 'Оборудование',
    favorite: false,
  },
  {
    id: 7,
    title: 'Ведущий на корпоратив',
    address: 'г. Иркутск',
    category: 'Персонал',
    favorite: false,
  },
  {
    id: 8,
    title: 'Отель «Байкал» — номер люкс',
    address: 'г. Иркутск, Байкальская, 12',
    category: 'Отели и проживание',
    favorite: false,
  },
]

export const categories = [
  { name: 'Услуги красоты', to: '/home' },
  { name: 'Фотографы', to: '/home' },
  { name: 'Конференц-залы', to: '/home' },
  { name: 'Оборудование', to: '/home' },
  { name: 'Транспорт', to: '/home' },
  { name: 'Персонал', to: '/home' },
  { name: 'Специальные ресурсы', to: '/home' },
  { name: 'Отели и проживание', to: '/home' },
]

export const WEEKDAYS = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС']

export const MONTHS = [
  'ЯНВАРЬ',
  'ФЕВРАЛЬ',
  'МАРТ',
  'АПРЕЛЬ',
  'МАЙ',
  'ИЮНЬ',
  'ИЮЛЬ',
  'АВГУСТ',
  'СЕНТЯБРЬ',
  'ОКТЯБРЬ',
  'НОЯБРЬ',
  'ДЕКАБРЬ',
]

/**
 * Строит сетку месяца (6 недель по 7 дней, неделя начинается с понедельника).
 * Возвращает массив ячеек { day, inMonth, date }.
 */
export function buildMonth(year, monthIndex) {
  const first = new Date(year, monthIndex, 1)
  const jsDay = first.getDay()
  const shift = (jsDay + 6) % 7
  const cells = []
  for (let i = 0; i < 42; i++) {
    const d = new Date(year, monthIndex, 1 - shift + i)
    cells.push({
      day: d.getDate(),
      inMonth: d.getMonth() === monthIndex,
      date: d,
    })
  }
  return cells
}

/** Май 2025 — месяц из макета */
export const calendar = {
  year: 2025,
  monthIndex: 4,
  label: 'МАЙ 2025',
  cells: buildMonth(2025, 4),
}

export const timeSlots = [
  { time: '12:00', busy: false },
  { time: '14:00', busy: true },
  { time: '16:00', busy: false },
  { time: '18:00', busy: false },
  { time: '20:00', busy: false },
]

export const myEvents = [
  { date: '21 мая', day: 21, title: 'Маникюр в студии «BeMy»', time: '14:00' },
  { date: '24 мая', day: 24, title: 'Конференц-зал «Европа»', time: '20:00' },
  { date: '27 мая', day: 27, title: 'Фотограф на мероприятие', time: '16:00' },
]
