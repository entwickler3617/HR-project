<template>
  <div>
    <h1>{{ $t('department') }} 목록</h1>
    <input v-model="search" :placeholder="$t('search')" class="input mb-2" />
    <table class="w-full border">
      <thead>
        <tr>
          <th>ID</th><th>부서명</th><th>설명</th><th>상세</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="dept in filtered" :key="dept.id">
          <td>{{ dept.id }}</td>
          <td>{{ dept.name }}</td>
          <td>{{ dept.desc }}</td>
          <td><button @click="showDetail(dept)">{{ $t('detail') }}</button></td>
        </tr>
      </tbody>
    </table>
    <div v-if="detail">
      <h2>{{ $t('detail') }}</h2>
      <div>ID: {{ detail.id }}</div>
      <div>부서명: {{ detail.name }}</div>
      <div>설명: {{ detail.desc }}</div>
      <button @click="detail=null">닫기</button>
    </div>
  </div>
</template>
<script setup>
import { ref, computed } from 'vue';
const departments = ref([
  { id: 1, name: '인사팀', desc: 'HR 관리' },
  { id: 2, name: '개발팀', desc: '개발 관리' },
]);
const search = ref('');
const detail = ref(null);
const filtered = computed(() =>
  departments.value.filter(d => d.name.includes(search.value))
);
function showDetail(dept) { detail.value = dept; }
</script>
