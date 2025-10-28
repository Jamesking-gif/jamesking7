<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import SearchBar from '../components/SearchBar.vue'
import WritingCard from '../components/WritingCard.vue'
import { mockWritingList } from '../mockData'

const emit = defineEmits(['updateNav'])
const route = useRoute()

const kindKey = ref('verse')
const allWritingOutput = ref<any[]>([])

watchEffect(() => {
  const kind = route.params.kind === 'verse' ? 'verse' : 'prose'
  kindKey.value = kind
  emit('updateNav', kind === 'verse' ? '운문 목록' : '산문 목록')
  const entries = [...(mockWritingList[kind] ?? [])]
  applyWritingList(entries)
})

const koreanKind = computed(() => (kindKey.value === 'verse' ? '운문' : '산문'))

function applyWritingList(writings: any[]) {
  const appliedOnly = writings.filter(
    (w) => w.application && w.application.isApplied === true
  )
  allWritingOutput.value = shuffle([...appliedOnly])
}

function shuffle(array: any[]) {
  const writableArray = array.map((item) => item)
  for (let i = writableArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[writableArray[i], writableArray[j]] = [writableArray[j], writableArray[i]]
  }
  return writableArray
}

function sortByHearts(array: any[]) {
  array.sort((a, b) => {
    if (a.generalWriting.likeNumber > b.generalWriting.likeNumber) return -1
    if (a.generalWriting.likeNumber < b.generalWriting.likeNumber) return 1
    return 0
  })
}

function shuffleOutput() {
  allWritingOutput.value = shuffle([...allWritingOutput.value])
}

function sortByHeartsOutput() {
  sortByHearts(allWritingOutput.value)
  allWritingOutput.value = [...allWritingOutput.value]
}
</script>

<template>
  <div>
    <SearchBar />
    <br />

    <h1 id="title">{{ koreanKind }}</h1>
    <span @click="shuffleOutput" class="normalize-a" style="text-decoration: underline; display: inline-block; margin-right: 1rem;">
      랜덤으로 나열하기
    </span>
    <span @click="sortByHeartsOutput" class="normalize-a" style="text-decoration: underline; display: inline-block;">
      좋아요로 나열하기
    </span>
    <br />
    <br />

    <template v-for="writing in allWritingOutput" :key="writing.id">
      <WritingCard
        :id="writing.id"
        :pen-name="writing.generalWriting.writer.penName"
        :like-number="writing.generalWriting.likeNumber"
        :comment-number="writing.generalWriting.commentNumber"
      >{{ writing.generalWriting.title }}</WritingCard>
      <hr />
    </template>
  </div>
</template>
