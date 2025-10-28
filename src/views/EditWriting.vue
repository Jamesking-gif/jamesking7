<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { characterLimit, mockWritingForEdit, writingKindLabel } from '../mockData'

const emit = defineEmits(['updateNav', 'notice'])

const route = useRoute()
const title = ref('')
const textLength = ref(0)
const writing = ref(mockWritingForEdit)
const editorHtml = ref('')
const editorEl = ref<HTMLDivElement | null>(null)

const parsedEditorData = computed(() => {
  try {
    return JSON.parse(writing.value.generalWriting.contentJson)
  } catch (error) {
    console.error('Failed to parse editor json', error)
    return { blocks: [] }
  }
})

type RenderedBlock = {
  key: string
  type: 'header' | 'paragraph' | 'quote'
  text: string
  level?: number
  caption?: string
}

const renderedBlocks = computed<RenderedBlock[]>(() => {
  const rawBlocks = (parsedEditorData.value.blocks ?? []) as Array<any>
  return rawBlocks.map((block, index) => ({
    key: `${index}-${block.type}`,
    type: (block.type ?? 'paragraph') as RenderedBlock['type'],
    text: block.data?.text ?? '',
    level: block.data?.level,
    caption: block.data?.caption
  }))
})

const isExceedLimit = computed(() => textLength.value > characterLimit.max)
const isBelowMinimum = computed(() => textLength.value < characterLimit.min)

function plainTextLength(text: string) {
  if (typeof window === 'undefined') return text.length
  const dummy = document.createElement('div')
  dummy.innerHTML = text
  return dummy.textContent?.length ?? 0
}

function blocksToHtml(blocks: RenderedBlock[]) {
  return blocks
    .map((block) => {
      if (block.type === 'header') {
        const level = block.level ?? 2
        return `<h${level}>${block.text}</h${level}>`
      }
      if (block.type === 'quote') {
        const caption = block.caption ? `<footer>${block.caption}</footer>` : ''
        return `<blockquote>${block.text}${caption}</blockquote>`
      }
      return `<p>${block.text}</p>`
    })
    .join('')
}

function syncEditorFromBlocks() {
  if (!editorEl.value) return
  const html = blocksToHtml(renderedBlocks.value)
  editorHtml.value = html
  editorEl.value.innerHTML = html
  syncTextLengthFromDom()
}

function syncTextLengthFromDom() {
  if (!editorEl.value) return
  const textContent = editorEl.value.textContent ?? ''
  textLength.value = textContent.length
}

function onEditorInput() {
  if (!editorEl.value) return
  editorHtml.value = editorEl.value.innerHTML
  syncTextLengthFromDom()
}

onMounted(() => {
  const id = route.params.writingId
  if (id !== writing.value.id) {
    // 단일 목업만 제공하므로 별도 처리 없음
  }
  title.value = writing.value.generalWriting.title
  syncEditorFromBlocks()
  if (!textLength.value) {
    textLength.value = writing.value.generalWriting.textLen
  }
  emit('updateNav', `${writingKindLabel[writing.value.kind]} 쓰기 - 저장됨`)
})

watch(
  renderedBlocks,
  (blocks) => {
    if (!editorHtml.value) {
      syncEditorFromBlocks()
    } else {
      const total = blocks.reduce((sum, block) => sum + plainTextLength(block.text), 0)
      if (total > 0 && !editorEl.value) {
        textLength.value = total
      }
    }
  },
  { immediate: true }
)

</script>

<template>
  <div v-if="writing">
    <div id="edit-title-container" class="ce-block__content title-centered">
      <input
        placeholder="제목 쓰기"
        required
        v-model="title"
        id="edit-title"
        disabled
      />
      <div class="mock-autosave-pill">자동 저장 완료</div>
      <br />
    </div>

    <div class="mock-editor-shell">
      <div class="mock-editor-toolbar">Editor.js 미리보기</div>
      <div
        ref="editorEl"
        class="mock-editor-content editor-preview"
        contenteditable="true"
        spellcheck="false"
        @input="onEditorInput"
      ></div>
    </div>

    <div style="width: min(650px, 100%); margin: 0 auto;">
      <hr />
      <span style="width: 100%; text-align: right;">총 {{ textLength }}글자</span>

      <button id="button-accent" class="fill-width" style="margin: 2rem 0;">저장하기</button>

      <div class="round-box">
        <h3 style="margin: auto;">저장하기 버튼을 누르기 전에<br />상단의 '저장됨' 문구 확인!</h3>
      </div>

      <div v-if="writing.kind === 'P'">
        <h2 v-if="isExceedLimit" class="round-box" style="font-weight: normal;">
          글자 수 제한을 초과했습니다.<br />
          <small style="font-size: 1rem;">제출할 수 있으나, 감점 대상임을 유의해 주세요.</small>
        </h2>
        <h2 v-if="isBelowMinimum" class="round-box" style="font-weight: normal;">
          글자 수 제한에 미달했습니다.<br />
          <small style="font-size: 1rem;">제출할 수 있으나, 감점 대상임을 유의해 주세요.</small>
        </h2>
      </div>

      <div class="round-box">
        <h2 style="margin: auto;">{{ writingKindLabel[writing.kind] }} 작성 및 심사 기준 안내</h2>
        <template v-if="writing.kind === 'V'">
          1. 운문은 2편을 제출해야 합니다.<br />
          2. 운문은 평균 점수로 시상합니다.
        </template>
        <template v-else-if="writing.kind === 'P'">
          1. 산문은 3쪽(6000자) 이상, 12쪽(20000자) 이하여야 합니다.<br />
          <small>글자 수는 공백을 포함하고, 개행을 미포함합니다.</small><br />
          2. 분량을 지키지 못할 경우, 해당 글은 감점됩니다.
        </template>
        <br />
      </div>

      <div class="round-box">
        <h2 style="margin: auto;">문학제 이후 글 수정 안내</h2>
        1. 글은 본인의 작품 원래 내용에 한하여 적절히 수정되어야 합니다.<br />
        2. 수상작 이외에 작품은 글을 수정하지 않아도 무방합니다.
        <br />
      </div>
    </div>
  </div>
</template>


<style scoped>
.editor-preview {
  min-height: 400px;
  padding: 1.5rem;
  background: var(--cnsalit-white);
  border: solid 1px var(--cnsalit-black);
  border-radius: 0.5rem;
  outline: none;
  font-family: 'RIDIBatang', 'KoPub Batang', serif;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--cnsalit-black);
  max-width: var(--edit-writing-width);
  margin: 0 auto;
  box-sizing: border-box;
  white-space: pre-wrap;
}

.editor-preview:focus {
  box-shadow: inset 0 0 0 3px rgba(146, 137, 112, 0.45);
}

.editor-preview:empty::before {
  content: '여기에 글을 입력하세요.';
  color: rgba(21, 23, 23, 0.35);
}

.title-centered {
  text-align: center;
}

.title-centered #edit-title {
  text-align: center;
}
</style>
