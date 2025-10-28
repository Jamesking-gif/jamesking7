<script setup lang="ts">
const emit = defineEmits(['updateNav'])
emit('updateNav', '사이트 소개')
</script>

<template>
  <div id="responsive-box">
    <div id="center-container">
      <h1>큰별문학상 소개</h1>
      <p>
        큰별문학상은 학생들이 문학 작품을 공유하고 심사를 받을 수 있는 교내 행사입니다.
        현재 페이지는 UI 미리보기를 위한 목업 버전으로, 실제 서비스에서는 로그인 후 다양한 기능을 이용할 수 있습니다.
      </p>
      <p>
        상단 메뉴를 통해 계정 관리, 작품 목록, 작품 편집 화면을 확인할 수 있습니다.
      </p>
    </div>
  </div>
</template>
