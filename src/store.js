import { reactive } from 'vue'
import { resources } from './data.js'

export const store = reactive({
  resources: resources.map((r) => ({ ...r })),
  toggleFavorite(id) {
    const item = this.resources.find((r) => r.id === id)
    if (item) item.favorite = !item.favorite
  },
})
