<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { mockGoogleAuthorizationUrl, mockFestivalInfo } from '../mockData'

const emit = defineEmits(['updateNav'])

const props = defineProps({
  penName: String,
  userState: {
    type: Number,
    default: mockFestivalInfo.userState
  }
})

const googleAuthorizationUrl = ref(mockGoogleAuthorizationUrl)

watch(
  () => props.userState,
  (state) => {
    if (state === 1) {
      googleAuthorizationUrl.value = mockGoogleAuthorizationUrl
    }
  },
  { immediate: true }
)

const isLoading = computed(() => props.userState === -1)

emit('updateNav', '홈')
</script>

<template>
  <div id="responsive-box">
    <div id="center-container">
      <br /><br />
      <template v-if="!isLoading">
        <div v-if="userState === 1">
          <a v-if="googleAuthorizationUrl" :href="googleAuthorizationUrl">
            <button class="login-with-google-btn" type="button">
              Google 계정으로 로그인
            </button>
          </a>
          <button v-else class="skeleton-box login-with-google-btn" disabled>
            Loading..
          </button>
          <small>@cnsa.hs.kr 계정으로만 사용할 수 있습니다.</small>
        </div>
        <div v-else>
          큰별문학제는
          <h2 style="margin-top: 0">종료되었습니다</h2>
          <p>최종 수정 기한은 6/2 까지입니다</p>
          <p>자기 글의 오탈자를 수정할 수 있습니다</p>
          <br />

          <RouterLink to="/account">
            <button class="fill-width">
              내 지원서 수정하러 가기
            </button>
          </RouterLink>
          <br />

          <RouterLink to="/writing/list/verse"><button class="fill-width">
            운문 보기
          </button></RouterLink>
          <br />

          <RouterLink to="/writing/list/prose"><button class="fill-width">
            산문 보기
          </button></RouterLink>
          <br />

          <RouterLink to="/writing/edit/mock-writing-prose-1"><button class="fill-width" id="button-accent">
            글 수정 화면 보기
          </button></RouterLink>
          <br />

          <RouterLink to="/developers" style="text-decoration: underline">개발자</RouterLink>
          &nbsp;
          <RouterLink to="/introduction" style="text-decoration: underline">사이트 소개</RouterLink>
          <br />
          문제는 <a href="mailto:cnsalit@cnsa.hs.kr">cnsalit@cnsa.hs.kr</a>로 알려주세요
        </div>
        <br />
      </template>
      <template v-else>
        <div class="skeleton-box button"></div>
        <br />
        <div class="skeleton-box button"></div>
        <br />
        <div class="skeleton-box button"></div>
        <br />
        <div class="skeleton-box button"></div>
        <br />
      </template>
    </div>
  </div>
</template>
