<template>
  <div>
    <input type="time" v-model="inputRef" class="bg-red-100" />
    <p></p>
  </div>
</template>
<script setup>
import { ref, watch } from 'vue'

const inputRef = ref()

watch(inputRef, () => {
  console.log(inputRef.value)
})
</script>
<style scoped></style>
