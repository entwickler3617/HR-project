<template>
  <div>
    <h1>{{ $t('log') }} 목록</h1>
    <table class="w-full border">
      <thead>
        <tr>
          <th>ID</th><th>사용자</th><th>액션</th><th>시간</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="log in logs" :key="log.id">
          <td>{{ log.id }}</td>
          <td>{{ log.user }}</td>
          <td>{{ log.action }}</td>
          <td>{{ log.time }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script setup>
import { ref } from 'vue';
const logs = ref([
  { id: 1, user: '관리자', action: '로그인', time: '2025-09-01 09:00' },
  { id: 2, user: '홍길동', action: '조회', time: '2025-09-02 10:00' },
]);
</script>
