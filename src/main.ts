import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/css/reset.css'
import setupFontAwesome from './plugins/fontawesome'
import ConfirnPlugin from './plugins/confirm'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)
app.use(ConfirnPlugin)
setupFontAwesome(app)
app.mount('#app')
