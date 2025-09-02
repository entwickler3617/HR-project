<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gray-100">
    <div class="w-96 p-8 bg-white rounded shadow">
      <h2 class="text-2xl font-bold mb-6">{{ $t('login') }}</h2>
      <form @submit.prevent="onLogin">
        <input v-model="email" type="email" placeholder="Email" class="input mb-2 w-full" required />
        <input v-model="password" type="password" placeholder="Password" class="input mb-4 w-full" required />
        <button type="submit" class="btn w-full bg-blue-500 text-white">{{ $t('login') }}</button>
      </form>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../store/auth';
const email = ref('');
const password = ref('');
const auth = useAuthStore();
function onLogin() {
  // 실제 API 연동은 추후 구현
  if (email.value && password.value) {
    auth.login({ email: email.value }, 'mock-token');
  }
}
</script>
