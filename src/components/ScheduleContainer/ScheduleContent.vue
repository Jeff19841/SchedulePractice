<script setup>
import { ref, defineProps, watch } from 'vue'
import List from './List.vue'
import MissionContent from './MissionContent.vue'

const props = defineProps({
  chosenDay: Object,
  now: Object,
  copyScheduleList: Object,
})

const copyScheduleList = defineModel('copyScheduleList')
const pageStatus = defineModel('pageStatus')
const scheduleList = ref([
  {
    id: 1,
    startDate: { year: 114, month: '10', day: '31', time: '10:34' },
    endDate: { year: 114, month: '10', day: '31', time: '10:34' },
    content: 'mm',
  },
]) // 所有行事曆
const scheduleContent = ref(null) // 新增行程輸入框變數
const missionId = ref(0)
const componentMode = ref('normal') // normal,edit,add
const missionDateMode = ref('normal') // normal,arrangeStartDate,arrangeEndDate，控制我在點選新增mission input日期是否要匡日期或是更改另外一天
const selectedItem = ref() // 保存所選行程
const missionTime = ref({
  // 開始年月日時間
  startYear: props.chosenDay.year,
  startMonth: `${String(props.chosenDay.month).padStart(2, '0')}`,
  startDay: `${String(props.chosenDay.day).padStart(2, '0')}`,
  startTime: `${String(props.now.getHours()).padStart(2, '0')}:${String(props.now.getMinutes()).padStart(2, '0')}`,
  // 結束年日月時間
  endYear: props.chosenDay.year,
  endMonth: `${String(props.chosenDay.month).padStart(2, '0')}`,
  endDay: `${String(props.chosenDay.day).padStart(2, '0')}`,
  endTime: `${String(props.now.getHours()).padStart(2, '0')}:${String(props.now.getMinutes()).padStart(2, '0')}`,
})

// 判斷年月日是否同天的回調
const isSameDay = (val) => {
  return (
    val.startDate.year === props.chosenDay.year &&
    val.startDate.month === props.chosenDay.month &&
    val.startDate.day === props.chosenDay.day
  )
}

function handleDone() {
  // 空白返回
  if (!scheduleContent.value) {
    componentMode.value = 'normal'
    return
  }

  missionId.value++

  scheduleList.value.push({
    id: missionId.value,
    startDate: {
      year: missionTime.value.startYear,
      month: missionTime.value.startMonth,
      day: missionTime.value.startDay,
      time: missionTime.value.startTime,
    },
    endDate: {
      year: missionTime.value.endYear,
      month: missionTime.value.endMonth,
      day: missionTime.value.endDay,
      time: missionTime.value.endTime,
    },
    content: scheduleContent.value,
  })

  // 結束切回normal
  componentMode.value = 'normal'
  console.log('目前成功')
}

function handleCancel() {
  componentMode.value = 'normal'
}

function handleDoneEdit() {
  const targetDay = scheduleList.value.find((item) => {
    return item.id === selectedItem.value.id
  })

  // 修改時間與內容
  targetDay.startDate.year = missionTime.value.startYear
  targetDay.startDate.month = missionTime.value.startMonth
  targetDay.startDate.day = missionTime.value.startDay
  targetDay.startDate.time = missionTime.value.startTime
  targetDay.endDate.year = missionTime.value.endYear
  targetDay.endDate.month = missionTime.value.endMonth
  targetDay.endDate.day = missionTime.value.endDay
  targetDay.endDate.time = missionTime.value.endTime
  targetDay.content = scheduleContent.value

  componentMode.value = 'normal'
}

function handleEdit(selectedPlan) {
  componentMode.value = 'edit'

  // 把子組件中的值在父組件中紀錄
  scheduleContent.value = selectedPlan.content

  selectedItem.value = selectedPlan
}

function handleAddMission() {
  componentMode.value = 'add'

  //  新增時更新missionTime為現在所選的日子
  missionTime.value.startYear = props.chosenDay.year
  missionTime.value.startMonth = String(props.chosenDay.month).padStart(2, '0')
  missionTime.value.startDay = String(props.chosenDay.day).padStart(2, '0')
  missionTime.value.endYear = props.chosenDay.year
  missionTime.value.endMonth = String(props.chosenDay.month).padStart(2, '0')
  missionTime.value.endDay = String(props.chosenDay.day).padStart(2, '0')
}

// list上刪除鈕
function handleDelete(selectedPlan) {
  selectedItem.value = [selectedPlan.date, selectedPlan.index]
  const targetDay = scheduleList.value.find((item) => {
    const isSameDay = item.date === selectedItem.value[0]
    return isSameDay
  })
  if (targetDay) {
    targetDay.items.splice(selectedItem.value[1], 1)
  }
}

// 將點擊的input值變為mode
function handleMissionDate(inputVal) {
  if (inputVal === missionDateMode.value) {
    missionDateMode.value = 'normal'
  } else {
    missionDateMode.value = inputVal
  }
}

// 監聽componentMode，變為false會清空內容＋isEditMode為false
watch(
  () => componentMode.value,
  () => {
    if (componentMode.value === 'edit') {
    } else {
      scheduleContent.value = null
    }
  },
)

// 更換日期時依據mode去修改
watch(
  props.chosenDay,
  () => {
    // missionDateMode===normal下面變回行事曆
    if (missionDateMode.value === 'normal') {
      componentMode.value = 'normal'
    } else {
      // 如果不是就依據模式來更改值
      if (missionDateMode.value === 'arrangeStartDate') {
        missionTime.value.startYear = props.chosenDay.year
        missionTime.value.startMonth = props.chosenDay.month
        missionTime.value.startDay = props.chosenDay.day
      } else {
        missionTime.value.endYear = props.chosenDay.year
        missionTime.value.endMonth = props.chosenDay.month
        missionTime.value.endDay = props.chosenDay.day
      }
    }
  },
  { deep: true },
)

// 更新在view上的copyScheduleList
watch(
  scheduleList,
  () => {
    copyScheduleList.value = scheduleList.value
  },
  { deep: true },
)

// 監聽componentMode並回傳給page
watch(
  () => componentMode.value,
  () => {
    const startHour = String(props.now.getHours()).padStart(2, '0')
    const startMin = String(props.now.getMinutes()).padStart(2, '0')
    pageStatus.value.scheduleMode = componentMode.value

    // 是編輯就變為被選擇item的時間，不是就變為預設
    if (componentMode.value !== 'edit') {
      missionTime.value.startTime = `${startHour}:${startMin}`
      missionTime.value.endTime = `${startHour}:${startMin}`
    } else {
      missionTime.value.startTime = selectedItem.value.startDate.time
      missionTime.value.endTime = selectedItem.value.endDate.time
    }
  },
)

// 監聽missionDateMode並回傳給page
watch(
  () => missionDateMode.value,
  () => {
    pageStatus.value.missionDateMode = missionDateMode.value
  },
)
// 監聽pageStatus.value.missionDateMode並更改missionDateMode
watch(
  () => pageStatus.value.missionDateMode,
  () => {
    missionDateMode.value = pageStatus.value.missionDateMode
  },
)
</script>

<template>
  <div class="w-[70vw] max-w-[500px] min-w-[400px] rounded-b-2xl bg-[#D9D9D9]">
    <!-- TODO 檢查待刪區 -->
    {{ scheduleList }}
    <hr />
    {{ selectedItem }}
    <hr />
    {{ componentMode }}

    <!-- 表單 -->
    <list
      v-show="componentMode === 'normal' && pageStatus.isShowDayRef === true"
      :componentMode="componentMode"
      :scheduleList="scheduleList"
      :chosenDay="props.chosenDay"
      :isSameDay="isSameDay"
      @handleEdit="handleEdit"
      @handleDelete="handleDelete"
      @handleAddMission="handleAddMission"
    />
    <!-- 增加事項組件 -->
    <MissionContent
      v-show="componentMode !== 'normal'"
      v-model:schedule-content="scheduleContent"
      v-model:mission-time="missionTime"
      :componentMode="componentMode"
      :chosenDay="props.chosenDay"
      :missionTime="missionTime"
      :missionDateMode="missionDateMode"
      @handleDone="handleDone"
      @handleDoneEdit="handleDoneEdit"
      @handleCancel="handleCancel"
      @handleMissionDate="handleMissionDate"
    />
  </div>
</template>
<style scoped></style>
