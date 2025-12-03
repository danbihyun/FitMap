import './assets/base.css'
import './assets/main.css'
import './assets/css/facilityMap.css'
import './assets/css/bottomNav.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)

app.mount('#app')
