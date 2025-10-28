<script setup lang="ts">
import { RouterLink } from 'vue-router'

const props = defineProps<{
  id: string
  penName?: string
  likeNumber?: number
  commentNumber?: number
}>()

const href = `/writing/edit/${props.id}`
</script>

<template>
  <RouterLink :to="href" class="normalize-a">
    <br />
    <div class="list-title">
      <h3><slot /></h3>
    </div>
    <div v-if="props.penName">- {{ props.penName }}</div>
    <small style="display: flex; align-items: center;">
      <span class="material-symbols-outlined">favorite</span>{{ props.likeNumber ?? 0 }}
      <span>&nbsp;| <span class="material-symbols-outlined">comment</span>{{ props.commentNumber ?? 0 }}</span>
    </small>
    <br />
  </RouterLink>
</template>
