<script setup>
import { ref } from 'vue'
import Calender from '@/components/CalenderContainer/calender.vue'
import ScheduleContent from '@/components/ScheduleContainer/ScheduleContent.vue'
import InputPrc from '@/components/ScheduleContainer/inputPrc.vue'
const now = new Date()

// 子組件變數
const chosenDay = ref({
  year: now.getFullYear() - 1911,
  month: now.getMonth() + 1,
  day: now.getDate(),
})

const pageRef = ref({
  isShowCalender: true,
})
const pageStatus = ref({
  scheduleMode: 'normal', // normal,edit,add
  missionDateMode: 'normal', // normal,arrangeStartDate,arrangeEndDate
  isShowDayRef: true,
})
const copyScheduleList = ref([])

function missionDateModeToNormal() {
  pageStatus.value.missionDateMode = 'normal'
}
</script>

<template>
  <div class="flex min-h-screen w-screen flex-col items-center justify-center bg-gray-200">
    <div class="flex items-center justify-center gap-2">
      {{ pageStatus.isShowDayRef }}
      <button
        @click="pageRef.isShowCalender = !pageRef.isShowCalender"
        class="rounded-2xl bg-[#EEEEEE] p-4"
      >
        行事曆
      </button>
    </div>
    <transition name="calendarCss">
      <div v-show="pageRef.isShowCalender" class="transform delay-100 ease-in-out">
        <calender
          v-model:chosenDay="chosenDay"
          v-model:page-status="pageStatus"
          :now="now"
          :copyScheduleList="copyScheduleList"
          @missionDateModeToNormal="missionDateModeToNormal"
        />
        <schedule-content
          :chosenDay="chosenDay"
          :isShowSchedule="pageRef.isShowSchedule"
          :now="now"
          v-model:copy-schedule-list="copyScheduleList"
          v-model:page-status="pageStatus"
        />
      </div>
    </transition>
  </div>
</template>

<style scoped>
.calendarCss-enter-active,
.calendarCss-leave-active {
  transition: all 0.6s ease;
}

.calendarCss-enter-from,
.calendarCss-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

.calendarCss-enter-to,
.calendarCss-leave-from {
  opacity: 1;
  transform: scale(1);
}
</style>
