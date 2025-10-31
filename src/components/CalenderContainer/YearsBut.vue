<template>
  <div class="">
    <p class="mt-2 text-center">請選擇年份</p>
    <div class="mt-4 grid grid-cols-5 rounded-2xl border-gray-200">
      <div v-for="year in years" :key="years.length" class="flex items-center justify-center">
        <button
          class="my-4 w-[10vw] max-w-[60px] rounded-lg border py-2 hover:bg-stone-500"
          @click="choseYear(year)"
        >
          {{ year }}年
        </button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { defineProps, computed } from 'vue'

const chosenDay = defineModel()
const props = defineProps({
  now: Object,
  isShowYear: Boolean,
})
const emit = defineEmits(['choseYear'])

const years = computed(() => {
  const current = props.now.getFullYear() - 1911 //民國
  return Array.from({ length: current - 100 + 1 }, (v, i) => i + 100)
})

function choseYear(y) {
  chosenDay.value.year = y
  emit('choseYear')
}
</script>
<style scoped></style>
