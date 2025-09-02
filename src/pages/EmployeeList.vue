<template>
  <div>
    <h1>{{ $t('employee') }} 목록</h1>
    <input v-model="search" :placeholder="$t('search')" class="input mb-2" />
    <table class="w-full border">
      <thead>
        <tr>
          <th>ID</th><th>사번</th><th>이름</th><th>Email</th><th>상세</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="emp in filtered" :key="emp.id">
          <td>{{ emp.id }}</td>
          <td>{{ emp.empNo }}</td>
          <td>{{ emp.name }}</td>
          <td>{{ emp.email }}</td>
          <td><button @click="showDetail(emp)">{{ $t('detail') }}</button></td>
        </tr>
      </tbody>
    </table>
    <div v-if="detail">
      <h2>{{ $t('detail') }}</h2>
      <div>ID: {{ detail.id }}</div>
      <div>사번: {{ detail.empNo }}</div>
      <div>이름: {{ detail.name }}</div>
      <div>Email: {{ detail.email }}</div>
      <button @click="detail=null">닫기</button>
    </div>
  </div>
</template>
<script setup>
import { ref, computed } from 'vue';
const employees = ref([
  { id: 1, empNo: 'E00001', name: '홍길동', email: 'hong@company.com' },
  { id: 2, empNo: 'E00002', name: '김철수', email: 'kim@company.com' },
]);
const search = ref('');
const detail = ref(null);
const filtered = computed(() =>
  employees.value.filter(e => e.name.includes(search.value) || e.empNo.includes(search.value))
);
function showDetail(emp) { detail.value = emp; }
</script>
