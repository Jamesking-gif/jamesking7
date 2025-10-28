<template>
  <div class="search-container">
    <h1>작품 통합 검색</h1>
    <div class="search-input-row">
      <input type="text" placeholder="작가 필명 혹은 작품명을 입력" class="search-input" disabled />
      <span class="search-button disabled">검색</span>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.search-container {
  margin-bottom: 20px;
}

.search-input-row {
  display: flex;
}

.search-input {
  width: calc(100% - 120px);
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 5px 0 0 5px;
}

.search-button {
  padding: 10px 20px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 0 5px 5px 0;
  background-color: rgb(122, 122, 122);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.search-button.disabled {
  opacity: 0.5;
}
</style>
