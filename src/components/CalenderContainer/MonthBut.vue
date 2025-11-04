<template>
  <div class="">
    <left-arrow @click="goBackYear" class="mt-2 ml-2 size-6 cursor-pointer" />
    <div class="mt-2 flex items-center gap-4 px-4 text-3xl">
      <button @click="goBackYear">{{ chosenDay.year }} 年</button>
    </div>

    <div class="mt-4 grid grid-cols-5 rounded-2xl border-gray-200">
      <div v-for="month in 12" class="m-2 flex items-center justify-center">
        <button
          class="w-[10vw] max-w-[60px] rounded-lg border hover:bg-stone-500"
          @click="choseMonth(month)"
        >
          {{ month }}月
        </button>
      </div>
    </div>
  </div>
</template>
<script setup>
import LeftArrow from '../../../public/icons/leftArrow.vue'

const chosenDay = defineModel()
const emit = defineEmits(['goBackYear', 'choseMonth'])

function choseMonth(m) {
  chosenDay.value.month = m
  emit('choseMonth')
}

function toLastYear() {
  chosenDay.value.year--
}

function toNextMonth() {
  chosenDay.value.year++
}

function goBackYear() {
  chosenDay.value.month = null
  emit('goBackYear')
}
</script>
<style scoped></style>
