<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import ApplicationCard from '../components/ApplicationCard.vue'
import { mockApplications } from '../mockData'

const emit = defineEmits(['notice', 'updateNav'])

const myApplications = computed(() => mockApplications)

const title = computed(() => {
  const appliedCount = myApplications.value.filter(app => app.isApplied).length
  if (appliedCount === 0) return '아무 지원서도 제출하지 않았습니다'
  if (appliedCount === 1) return '한 개의 지원서가 제출되어 있습니다'
  if (appliedCount === 2) return '두 개의 지원서가 모두 제출되어 있습니다'
  return `${appliedCount}개의 지원서가 제출되어 있습니다`
})

emit('updateNav', '계정')
</script>

<template>
  <h1 style="color: black; font-weight: 700; font-size: 1.8rem;">
    내가 만든 지원서<br />
    <small style="font-size: 1rem; font-weight: normal">
  <span style="color: red; font-weight: bold; font-size: 1.2rem;">
    {{ myApplications.filter(app => app.isApplied).length }}
  </span>
  개의 지원서가 제출되어 있습니다
</small>


  </h1>
  <template v-if="myApplications.length">
    <template v-for="application in myApplications" :key="application.id">
      <ApplicationCard
        :id="application.id"
        :kind="application.kind"
        :writings="application.writings"
        :isApplied="application.isApplied"
      >{{ application.title }}</ApplicationCard>
      <hr />
    </template>
    <br /><br />
  </template>
  <template v-else>
    <div id="align-center" style="margin-top: 4rem;">
      <div id="responsive-box" style="align-items: center;">
        <img class="artwork" src="/artwork/empty.png" alt="empty" />
        <h2>글로 가득 채워볼까요?</h2>
        <RouterLink class="href" to="/writing/edit/mock-writing-prose-1">작품을 등록해 보세요</RouterLink>
      </div>
    </div>
  </template>
</template>
