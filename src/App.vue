<template>
  <div class="app-shell">
    <Notice :message="noticeMessage" :importance="noticeImportance" :timestamp="noticeTimestamp" />

    <header>
      <RouterLink to="/" style="height: inherit;">
        <img src="/artwork/cnsalit-logo.svg" style="height: 100%; width: auto;" alt="큰별문학상" />
      </RouterLink>
      <nav>
        &nbsp;{{ saveStatus }}
      </nav>
    </header>

    <div id="container">
      <RouterView
        :penName="penName"
        :userState="userState"
        @updateNav="updateNav"
        @notice="sendNotice"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import Notice from './components/Notice.vue'
import { mockFestivalInfo } from './mockData'

const penName = ref(mockFestivalInfo.penName)
const userState = ref(mockFestivalInfo.userState)
const navText = ref('')
const saveStatus = ref('')
const noticeMessage = ref('')
const noticeImportance = ref(0)
const noticeTimestamp = ref(0)

const router = useRouter()

watch(
  () => router.currentRoute.value.path,
  () => {
    updateNav('')
  }
)

function updateNav(message: string) {
  navText.value = message
}

function sendNotice(message: string, importance: number) {
  const date = new Date()
  noticeMessage.value = message
  noticeImportance.value = importance
  noticeTimestamp.value = date.getTime()
}
</script>

<style scoped>
.app-shell {
  min-height: 100vh;
  background-color: var(--cnsalit-white);
}
</style>
