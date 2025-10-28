<script setup lang="ts">
import { writingKindLabel } from '../mockData'
import { RouterLink } from 'vue-router'

type ApplicationWriting = {
  id: string
  generalWriting?: {
    title?: string
  }
}

const props = defineProps<{
  id: string
  kind: 'P' | 'V'
  writings: ApplicationWriting[]
  isApplied: boolean
}>()
</script>

<template>
  <RouterLink class="normalize-a" :to="`/writing/edit/${props.writings?.[0]?.id ?? ''}`">
    <div class="application-card">
      <img
        v-if="props.isApplied"
        style="width: 3rem; display: inline-block"
        src="/artwork/O.png"
        alt="applied"
      />
      <div>
        <h3>
          <template v-if="props.kind">{{ writingKindLabel[props.kind] }} | </template>
          <slot />
        </h3>
        <template v-if="props.writings?.length">
          <span v-for="writing in props.writings" :key="writing.id">
            {{ writing.generalWriting?.title }}&nbsp;&nbsp;&nbsp;
          </span>
        </template>
        <br />
      </div>
    </div>
  </RouterLink>
</template>
