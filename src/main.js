import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
import './assets/bootstrap-theme.css'
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { createLocalStoragePersistPlugin } from '@/utils/persistPinia'
import { useThemeStore } from '@/stores/theme'

const app = createApp(App)

const pinia = createPinia()
pinia.use(createLocalStoragePersistPlugin())
app.use(pinia)
app.use(router)
app.mount('#app')

// After mount so document is available
useThemeStore().init()
