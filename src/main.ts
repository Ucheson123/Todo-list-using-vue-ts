import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'

// 1. Imported the VueQueryPlugin
import { VueQueryPlugin } from '@tanstack/vue-query'

const app = createApp(App)

app.use(router)

// Vue app use the plugin
app.use(VueQueryPlugin)

app.mount('#app')