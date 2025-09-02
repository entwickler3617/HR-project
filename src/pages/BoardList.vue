<template>
  <div>
    <h1>{{ $t('board') }} 목록</h1>
    <table class="w-full border">
      <thead>
        <tr>
          <th>ID</th><th>제목</th><th>작성자</th><th>작성일</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="board in boards" :key="board.id">
          <td>{{ board.id }}</td>
          <td>{{ board.title }}</td>
          <td>{{ board.author }}</td>
          <td>{{ board.date }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script setup>
import { ref } from 'vue';
const boards = ref([
  { id: 1, title: '공지사항1', author: '관리자', date: '2025-09-01' },
  { id: 2, title: '공지사항2', author: '홍길동', date: '2025-09-02' },
]);
</script>
