<script setup>
import { computed, ref, watch } from 'vue'
import Pencil from '../../../public/icons/pencil.vue'
import TrashCan from '../../../public/icons/trashCan.vue'

const props = defineProps({
  scheduleList: Object,
  chosenDay: Object,
  isSameDay: Function,
  componentMode: String,
})

const emit = defineEmits(['handleEdit', 'handleDelete', 'handleAddMission'])
function handleEdit(date, item, index) {
  emit('handleEdit', { date, item, index })
}

function handleDelete(date, index) {
  emit('handleDelete', { date, index })
}

function handleAddMission() {
  emit('handleAddMission')
}

// 返回有無chosenDay相同天且有item存在
const isNoMission = () => {
  const target = props.scheduleList.find((day) => {
    return props.isSameDay(day)
  })
  return !target?.items || target.items.length === 0
}
</script>
<template>
  <div class="pt-3">
    <div class="mb-4 flex min-h-[230px] bg-[#D9D9D9] md:bg-blue-100">
      <!-- 左半部：日期、＋號 -->
      <div class="flex max-w-[100px] flex-col items-center justify-between border-r-2 pb-2">
        <span class="px-4 text-2xl">{{ props.chosenDay.day }}</span>
        <button
          v-show="props.chosenDay.day !== null"
          class="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EEEEEE] text-[24px]"
          @click="handleAddMission"
        >
          +
        </button>
      </div>
      <!-- 右側：內容 -->
      <div class="w-full">
        <!-- 有mission -->
        <div
          v-for="dayList in props.scheduleList"
          v-show="!isNoMission()"
          :key="props.scheduleList.id"
          class="mt-1 flex w-full flex-col gap-4 rounded-2xl px-2"
        >
          <!-- mission項目 -->
          <div
            v-for="(mission, index) in dayList.items"
            :key="index"
            v-if="props.isSameDay(dayList)"
            v-show="dayList.items"
            class="group grid grid-cols-4 items-center justify-between hover:bg-amber-50"
          >
            <!-- 時間 -->
            <div class="flex flex-col items-center justify-center">
              <span>{{ mission.startTime }}</span>
              <span>|</span>
              <span>{{ mission.endTime }}</span>
              <span></span>
            </div>
            <div class="col-span-2 min-h-2 overflow-x-auto">{{ mission.content }}</div>
            <div class="hidden gap-2 group-hover:flex">
              <pencil @click="handleEdit(dayList.date, mission, index)" class="cursor-pointer" />
              <trash-can @click="handleDelete(dayList.date, index)" class="cursor-pointer" />
            </div>
          </div>
        </div>
        <!-- 無mission -->
        <div v-show="isNoMission()" class="flex h-full w-full items-center justify-center">
          <p v-show="props.chosenDay.day === null" class="text-2xl">請選擇日期</p>
          <p class="text-2xl" v-show="props.chosenDay.day !== null">今天還沒有任何安排</p>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped></style>
