<script setup>
import { computed, ref, watch } from 'vue'
import Schedule from '../../../public/icons/Schedule.vue'
import Clock from '../../../public/icons/Clock.vue'

const props = defineProps({
  chosenDay: Object,
  componentMode: String,
  missionDateMode: String,
})

const scheduleContent = defineModel('scheduleContent')
const missionTime = defineModel('missionTime') // startTime,endTime

const showTimeListRef = ref(null) // startTime,endTime,null
const isAlldayCheckBox = ref(false) // 是否整日
const isShowErrorMsg = ref(false)
const isShowSelectDateMSg = ref(false)

// 00:00~24:00的時間
const timeList = computed(() => {
  const result = []
  for (let h = 0; h <= 24; h++) {
    for (let m = 0; m < 60; m += 30) {
      if (h === 24 && m === 30) continue

      const hh = String(h === 24 ? '23' : h).padStart(2, 0)
      const mm = String(m === 0 && h === 24 ? '59' : m).padStart(2, 0)

      result.push(`${hh}:${mm}`)
    }
  }
  return result
})

const emit = defineEmits(['handleDone', 'handleDoneEdit', 'handleCancel', 'handleMissionDate'])

function handleDone() {
  if (rulesFuc() === null) {
    // 合規
    isShowErrorMsg.value = false
  } else {
    // 不合規
    isShowErrorMsg.value = true
    return
  }

  if (scheduleContent.value === '') return
  emit('handleDone')
  isAlldayCheckBox.value = false
}

function handleDoneEdit() {
  if (rulesFuc() === null) {
    // 合規
    isShowErrorMsg.value = false
  } else {
    // 不合規
    isShowErrorMsg.value = true
    return
  }

  if (scheduleContent.value === '') return
  emit('handleDoneEdit')
}

function handleCancel() {
  emit('handleCancel')
}

// 選定是開始、結束時間或是null
function changeShowTimeListRefMode(mode) {
  if (showTimeListRef.value === mode) {
    showTimeListRef.value = null
  } else {
    showTimeListRef.value = mode
  }
}

function liChooseTime(time) {
  if (showTimeListRef.value === null) {
    return
  }

  missionTime.value[showTimeListRef.value] = time
  showTimeListRef.value = null
}

const lastInputVal = ref(null)
function handleMissionDate(inputVal) {
  if (inputVal === lastInputVal.value) {
    isShowSelectDateMSg.value = !isShowSelectDateMSg.value
  } else {
    isShowSelectDateMSg.value = true
  }
  lastInputVal.value = inputVal
  emit('handleMissionDate', inputVal)
}

// 返回規則的結果
const rulesFuc = () => {
  const start = `${missionTime.value.startYear}${String(missionTime.value.startMonth)}${String(missionTime.value.startDay)}${String(
    missionTime.value.startTime.replace(':', ''),
  )}`

  const end = `${missionTime.value.endYear}${String(missionTime.value.endMonth)}${String(missionTime.value.endDay)}${String(
    missionTime.value.endTime.replace(':', ''),
  )}`

  // 沒內容＋結束時間<開始時間
  if (scheduleContent.value === null || scheduleContent.value === '') {
    if (start > end) return '請填寫行程名稱，結束日期不可大於開始日期'
    else {
      return '請填寫行程名稱'
    }
  } else if (start > end) {
    return '結束日期不可大於開始日期'
  } else return null
}

// 監視整日checkbox，時間為00:00~23:59
watch(isAlldayCheckBox, () => {
  if (isAlldayCheckBox.value === true) {
    console.log(missionTime.value)

    // 若為整日，結束日默認開始日整天
    missionTime.value.startTime = '00:00'
    missionTime.value.endYear = missionTime.value.startYear
    missionTime.value.endMonth = missionTime.value.startMonth
    missionTime.value.endDay = missionTime.value.startDay
    missionTime.value.endTime = '23:59'
  }
})

// 監視componentMode，如果時間為整日時間則isAlldayCheckBox = true
watch(
  () => props.componentMode,
  () => {
    if (missionTime.value.startTime === '00:00' && missionTime.value.endTime === '24:00') {
      isAlldayCheckBox.value = true
    }
  },
)

// 監視missionTime來更改isShowSelectDateMSg是否為false
watch(
  missionTime,
  () => {
    isShowSelectDateMSg.value = false
    lastInputVal.value = null
  },
  { deep: true },
)
</script>

<template>
  <div class="rounded-b-2xl bg-[#D9D9D9] p-3">
    <!-- 活動名稱 -->
    <div class="flex w-full items-center px-4">
      <schedule class="mr-4 size-10" />
      <input
        type="text"
        :placeholder="`新增${props.chosenDay.month}月${props.chosenDay.day}日行程`"
        v-model="scheduleContent"
        class="w-full rounded-2xl bg-[#EEEEEE] pl-2 placeholder-gray-400"
      />
    </div>

    <!-- 時間 -->
    <div class="mt-2 flex w-full items-start px-4">
      <clock class="mr-4 size-9" />
      <div class="flex w-full flex-col bg-[#EEEEEE]">
        <!-- 整天 -->
        <div class="flex items-center justify-between bg-[#D9D9D9]">
          <p>整天</p>
          <input type="checkbox" class="size-8 bg-[#D9D9D9]" v-model="isAlldayCheckBox" />
        </div>

        <div v-show="!isAlldayCheckBox" class="bg-[#D9D9D9]">
          <p v-show="isShowSelectDateMSg" class="text-center font-normal text-red-500">
            請選擇日期
          </p>
          <!--時間button -->
          <div class="mt-3 flex justify-between gap-4 px-4">
            <!-- 開始時間 -->
            <div class="flex flex-col items-center gap-3">
              <button
                class="h-6 w-28 rounded-2xl bg-[#EEEEEE] px-2"
                @click="handleMissionDate('arrangeStartDate')"
              >
                {{ missionTime.startMonth }}月{{ missionTime.startDay }}日
              </button>
              <input
                type="time"
                v-model="missionTime.startTime"
                @click.prevent="changeShowTimeListRefMode('startTime')"
                class="h-6 w-32 rounded-2xl bg-[#EEEEEE] px-2"
              />
            </div>
            <p>-</p>
            <div class="flex flex-col items-center gap-3">
              <button
                @click="handleMissionDate('arrangeEndDate')"
                class="h-6 w-28 rounded-2xl bg-[#EEEEEE] px-2 text-center"
              >
                {{ missionTime.endMonth }}月{{ missionTime.endDay }}日
              </button>

              <input
                type="time"
                v-model="missionTime.endTime"
                @click.prevent="changeShowTimeListRefMode('endTime')"
                class="h-6 w-32 rounded-2xl bg-[#EEEEEE] px-2"
              />
            </div>
          </div>

          <!-- 時間每半小時的li -->
          <div v-show="showTimeListRef != null" class="rounded-2xl bg-[#EEEEEE]">
            <div class="mt-4 flex justify-between px-4 py-2">
              <button>
                {{ showTimeListRef === null ? '沒有時間' : missionTime[showTimeListRef] }}
              </button>
              <button class="h-6 w-6 rounded-4xl bg-[#828282]" @click="showTimeListRef = null">
                X
              </button>
            </div>
            <hr />
            <ul class="flex h-40 flex-col overflow-auto pb-2 text-center">
              <li
                v-for="time in timeList"
                :key="timeList.length"
                class="w-full cursor-pointer hover:bg-amber-200"
                @click="liChooseTime(time)"
              >
                {{ time }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- 完成編輯button -->
    <div class="mt-5 flex flex-col items-end">
      <p v-show="isShowErrorMsg" class="pr-2 text-red-500">{{ rulesFuc() }}</p>
      <div class="mt-2 flex items-center justify-end gap-3">
        <button class="rounded-2xl bg-[#EEEEEE] p-1" @click="handleCancel">取消</button>
        <button
          class="rounded-2xl bg-[#EEEEEE] p-1"
          v-show="props.componentMode === 'add'"
          @click="handleDone"
        >
          完成
        </button>
        <button
          class="rounded-2xl bg-[#EEEEEE] p-1"
          v-show="props.componentMode === 'edit'"
          @click="handleDoneEdit"
        >
          編輯完成
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
