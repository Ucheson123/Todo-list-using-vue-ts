<script setup lang="ts">
import { RouterLink } from 'vue-router';
import UploadTodo from './UploadTodo.vue';
import ListOfTodos from './ListOfTodos.vue';
</script>

<template>
  <main class="app-container">
    <nav class="profile-nav">
      <RouterLink to="/profile" aria-label="View My Profile">View My Profile</RouterLink>
    </nav>
    
    <UploadTodo />
    
    <hr class="section-divider" />
    
    <ListOfTodos />
  </main>
</template>