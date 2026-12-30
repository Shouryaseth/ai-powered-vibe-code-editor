<script setup>
import { ref } from "vue";
const count = ref(0);
</script>

<template>
  <main style="font-family: sans-serif; padding: 2rem; text-align: center;">
    <h1>VibeCode Vue Playground</h1>
    <button @click="count++">Count is {{ count }}</button>
  </main>
</template>
