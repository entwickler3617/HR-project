import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { createI18n } from 'vue-i18n';
import App from './App.vue';
import router from './router';
import messages from './locales/messages';
import './style.css';

const pinia = createPinia();
const i18n = createI18n({
  locale: 'ko', // set locale
  fallbackLocale: 'en', // set fallback locale
  messages, // set locale messages
});

const app = createApp(App);

app.use(pinia);
app.use(router);
app.use(i18n);

app.mount('#app');

