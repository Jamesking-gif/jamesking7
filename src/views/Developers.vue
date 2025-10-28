<script setup lang="ts">
const emit = defineEmits(['updateNav'])
emit('updateNav', '개발자')
</script>

<template>
  <div id="responsive-box">
    <div id="center-container">
      <h1>개발자 소개</h1>
      <p>
        큰별문학상 Lite 버전은 김민준이 만든 서비스입니다. 본 모의 프로젝트에서는 실제 백엔드 없이 화면 구성을 확인할 수 있도록 간단한 정적 데이터를 사용하고 있습니다.
      </p>
      <ul>
        <li>프론트엔드: Vue 기반 UI 구성</li>
        <li>백엔드(9차시): 어케하지</li>
      </ul>
    </div>
  </div>
</template>
