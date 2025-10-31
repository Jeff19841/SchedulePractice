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
function handleEdit(selectedPlan) {
  emit('handleEdit', selectedPlan)
}

function handleDelete(index) {
  emit('handleDelete', index)
}

function handleAddMission() {
  emit('handleAddMission')
}

// 返回有無chosenDay相同天且有item存在
const isNoMission = () => {
  const target = props.scheduleList.find((day) => {
    // day是scheduleList for出的每一個項目
    let isDayRange = false

    console.log(day)
    console.log(props.chosenDay)
    // 如果結束日=開始日
    if (
      day.startDate.year === day.endDate.year &&
      day.startDate.month === day.endDate.month &&
      day.startDate.day === day.endDate.day
    ) {
      console.log(1233123)
      console.log(typeof day.startDate.month)
      console.log(typeof props.chosenDay.month)

      isDayRange =
        day.startDate.year === props.chosenDay.year &&
        day.startDate.month == props.chosenDay.month &&
        day.startDate.day == props.chosenDay.day
      if (isDayRange === true) {
        return isDayRange
      }
    }
    // 如果開始日跟結束日不同
    else {
      return false
    }
  })
  console.log(target)

  return target === undefined
}
</script>
<template>
  <div class="pt-3">
    <div class="mb-4 flex min-h-[230px] bg-[#D9D9D9]">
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
        <!-- v-show="!isNoMission()" -->
        <div
          v-for="(dayList, index) in props.scheduleList"
          :key="props.scheduleList.id"
          class="mt-1 flex w-full flex-col gap-4 rounded-2xl px-2"
        >
          <div class="group grid grid-cols-4 items-center justify-between hover:bg-amber-50">
            <!-- 時間表 -->
            <div class="flex flex-col items-center justify-center">
              <span>{{ dayList.startDate.month }}/{{ dayList.startDate.day }}</span>
              <span>{{ dayList.startDate.time }}</span>
              <span>|</span>
              <span>{{ dayList.endDate.month }}/{{ dayList.endDate.day }}</span>
              <span>{{ dayList.endDate.time }}</span>
            </div>

            <!-- content -->
            <div class="col-span-2 min-h-2 overflow-x-auto">{{ dayList.content }}</div>

            <!-- 編輯、刪除 -->
            <div class="hidden gap-2 group-hover:flex">
              <pencil @click="handleEdit(dayList)" class="cursor-pointer" />
              <trash-can @click="handleDelete(index)" class="cursor-pointer" />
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
