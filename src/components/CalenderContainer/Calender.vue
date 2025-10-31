<template>
  <div class="w-[70vw] max-w-[500px] min-w-[400px] rounded-t-2xl bg-[#D9D9D9] pt-2">
    <years-but
      v-show="componentRef.isShowYearRef"
      v-model="chosenDay"
      :now="props.now"
      :isShowYear="componentRef.isShowYearRef"
      @choseYear="choseYear"
    />
    <month-but
      v-show="componentRef.isShowMonthRef"
      v-model="chosenDay"
      @goBackYear="goBackYear"
      @choseMonth="choseMonth"
    />
    <div class="" v-if="clickedMon">
      <day-but
        v-show="componentRef.isShowDayRef"
        v-model="chosenDay"
        :clickedMon="clickedMon"
        :copyScheduleList="copyScheduleList"
        :pageStatus="pageStatus"
        @toLastMonth="toLastMonth"
        @toNextMonth="toNextMonth"
        @goBackMonth="goBackMonth"
        @goBackYear="goBackYear"
        @missionDateModeToNormal="missionDateModeToNormal"
      />
    </div>
  </div>
</template>
<script setup>
import { ref, defineProps, computed, watch } from 'vue'
import DayBut from './dayBut.vue'
import MonthBut from './monthBut.vue'
import YearsBut from './yearsBut.vue'

const chosenDay = defineModel('chosenDay')
const pageStatus = defineModel('pageStatus')

const props = defineProps({
  now: Object,
  copyScheduleList: Object,
})

const componentRef = ref({
  isShowYearRef: false,
  isShowMonthRef: false,
  isShowDayRef: true,
})
// 計算年月的日期
const clickedMon = computed(() => {
  if (chosenDay.value.year && chosenDay.value.month) {
    const year = chosenDay.value.year
    const month = chosenDay.value.month
    return {
      year: year,
      month: month,
      firstDate: new Date(Date.UTC(year + 1911, month - 1, 1)),
      lastDate: new Date(Date.UTC(year + 1911, month, 0)),
    }
  }
  return null
})

const emit = defineEmits(['missionDateModeToNormal'])

// 來自YearBut
function choseYear() {
  componentRef.value.isShowYearRef = false
  componentRef.value.isShowMonthRef = true
}

function choseMonth() {
  componentRef.value.isShowMonthRef = false
  componentRef.value.isShowDayRef = true
  pageStatus.value.isShowDayRef = true
}

function toLastMonth() {
  if (chosenDay.value.month === 1) {
    chosenDay.value.year--
    chosenDay.value.month = 12
  } else chosenDay.value.month--
}

function toNextMonth() {
  if (chosenDay.value.month === 12) {
    chosenDay.value.year++
    chosenDay.value.month = 1
  } else chosenDay.value.month++
}

function goBackYear() {
  componentRef.value.isShowYearRef = true
  componentRef.value.isShowMonthRef = false
  pageStatus.value.isShowDayRef = false
}
function goBackMonth() {
  componentRef.value.isShowMonthRef = true
  componentRef.value.isShowDayRef = false
}

function missionDateModeToNormal() {
  emit('missionDateModeToNormal')
}

watch(
  () => componentRef.value.isShowDayRef,
  () => {
    pageStatus.value.isShowDayRef = componentRef.value.isShowDayRef
  },
)
</script>
<style scoped></style>
