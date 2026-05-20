<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
  <div>
    <h1>404 - Page Not Found</h1>
    <p>Sorry, the page you are trying to access does not exist.</p>
    <RouterLink to="/">Back to Home</RouterLink>
  </div>
</template>