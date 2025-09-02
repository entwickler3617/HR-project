<template>
  <div>
    <h1>{{ $t('role') }} 목록</h1>
    <table class="w-full border">
      <thead>
        <tr>
          <th>ID</th><th>권한명</th><th>설명</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="role in roles" :key="role.id">
          <td>{{ role.id }}</td>
          <td>{{ role.name }}</td>
          <td>{{ role.desc }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script setup>
import { ref } from 'vue';
const roles = ref([
  { id: 1, name: '관리자', desc: '모든 권한' },
  { id: 2, name: '사용자', desc: '일반 권한' },
]);
</script>
