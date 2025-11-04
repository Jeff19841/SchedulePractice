<template>
  <div>
    <left-arrow @click="goBackMonth" class="mt-2 ml-2 size-6 cursor-pointer" />

    <!-- 最上層div -->
    <div class="mt-4 flex items-center px-4 text-3xl">
      <button @click="goBackYear">{{ props.clickedMon.year }} 年</button>
    </div>

    <!-- 日期table -->
    <table class="mt-4 grid grid-cols-7 gap-y-2 rounded-2xl pb-2">
      <th class="mt-2" v-for="weekday in weekdays" :key="weekdays.length">{{ weekday }}</th>
      <!-- 既算當月第一天週幾後空格 -->
      <td v-for="lastMonthDays in props.clickedMon.firstDate.getDay()"></td>
      <td v-for="day in props.clickedMon.lastDate.getDate()">
        <div class="flex flex-col items-center justify-center" :class="isChosenDay(day)">
          <button class="" @click="handleDay(day)">
            {{ day }}
          </button>

          <!--  提示有無任務點 -->
          <div
            class="h-2 w-2 rounded-2xl"
            :class="isMissionDay(day) ? 'bg-amber-500' : 'none'"
          ></div>
        </div>
      </td>
    </table>

    <!-- 月份 -->
    <div class="flex items-center justify-between px-4 text-3xl">
      <button @click="goBackMonth">{{ props.clickedMon.month }}月</button>
      <div class="flex items-center justify-center gap-3">
        <left-arrow @click="toLastMonth" class="rotate-90 cursor-pointer" />
        <left-arrow @click="toNextMonth" class="-rotate-90 cursor-pointer" />
      </div>
    </div>
  </div>
</template>
<script setup>
import { defineProps } from 'vue'
import LeftArrow from '../../../public/icons/leftArrow.vue'

const chosenDay = defineModel()
const props = defineProps({
  clickedMon: Object,
  copyScheduleList: Object,
  pageStatus: [Object, String],
})

const emit = defineEmits([
  'toLastMonth',
  'toNextMonth',
  'goBackMonth',
  'goBackYear',
  'missionDateModeToNormal',
])

const weekdays = ['日', '一', '二', '三', '四', '五', '六']

// 是否為chosenDay
const isChosenDay = (day) => {
  if (chosenDay.value.day === day) {
    if (props.pageStatus.missionDateMode !== 'normal') {
      return 'rounded-4xl bg-green-100'
    } else {
      return 'rounded-4xl bg-red-300'
    }
  } else {
    return 'none'
  }
}

//TODO 那天有無mission以顯示紀錄點
const isMissionDay = (day) => {
  return props.copyScheduleList.some((missionDay) => {
    const startDateStr = `${missionDay.startDate.year}${String(missionDay.startDate.month).padStart(2, '0')}${String(missionDay.startDate.day).padStart(2, '0')}`
    const endDateStr = `${missionDay.endDate.year}${String(missionDay.endDate.month).padStart(2, '0')}${String(missionDay.endDate.day).padStart(2, '0')}`
    // 抓傳進來day以及當前所選的年月
    const chosenDayStr = `${chosenDay.value.year}${String(chosenDay.value.month).padStart(2, '0')}${String(day).padStart(2, '0')}`

    // 結束日 = 開始日
    if (startDateStr === endDateStr) {
      return startDateStr === chosenDayStr
    }

    // 不同日
    return startDateStr <= chosenDayStr && chosenDayStr <= endDateStr
  })
}

function handleDay(day) {
  chosenDay.value.day = day
  if (props.pageStatus.missionDateMode !== 'normal') {
    emit('missionDateModeToNormal')
  }
}
function toLastMonth() {
  emit('toLastMonth')
}
function toNextMonth() {
  emit('toNextMonth')
}
function goBackMonth() {
  chosenDay.value.day = null
  emit('goBackMonth')
}

function goBackYear() {
  chosenDay.value.day = null
  chosenDay.value.month = null
  emit('goBackYear')
}
</script>
<style script></style>
