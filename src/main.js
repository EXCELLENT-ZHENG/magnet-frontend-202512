import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'
import { createPinia } from 'pinia'

const app = createApp(App)
app.use(createPinia())

createApp(App).use(router).mount('#app')
