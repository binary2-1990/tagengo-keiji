<script setup lang="ts">
import { langOf, type DocContent, type DocKind } from '~~/shared/langs'
definePageMeta({ middleware: 'auth' })
const route = useRoute()
const { data, refresh } = await useFetch(`/api/docs/${route.params.id}`)
useHead({ title: () => data.value?.title ?? '掲示物' })
const editing = ref(false)
const draft = ref<DocContent | null>(null)
const saving = ref(false)
const error = ref('')
function startEdit() {
  draft.value = JSON.parse(JSON.stringify(data.value!.content))
  editing.value = true
}
async function save() {
  saving.value = true
  error.value = ''
  try {
    await $fetch(`/api/docs/${route.params.id}`, { method: 'PUT', body: draft.value })
    await refresh()
    editing.value = false
  } catch (e) {
    error.value = apiError(e)
  } finally {
    saving.value = false
  }
}
function print() {
  track('feature_use', { feature: 'print' })
  window.print()
}
</script>
<template>
  <div class="page">
    <div v-if="data" class="wrap">
      <div class="no-print">
        <NuxtLink to="/dashboard" class="small">← 管理画面へ</NuxtLink>
        <div class="dash-head" style="margin-top:12px">
          <div>
            <span class="eyebrow">Preview</span>
            <h1 style="font-size:24px;margin:0">{{ data.title }}</h1>
          </div>
          <div class="row">
            <button v-if="!editing" class="secondary" @click="startEdit">文章を手直し</button>
            <button v-if="!editing" @click="print">印刷・PDF保存</button>
          </div>
        </div>
        <div class="notice" style="margin-bottom:20px">AIの翻訳には誤りが含まれることがあります。安全に関わる掲示は、できれば母語の分かる方に一度見てもらってから貼ってください。ふりがなは「{漢字|かんじ}」の形で直せます。</div>
      </div>
      <div v-if="editing && draft" class="card no-print">
        <label>タイトル（やさしい日本語）</label>
        <input v-model="draft.easyTitle">
        <div v-for="(item, i) in draft.items" :key="i" style="margin-top:20px;padding-top:12px;border-top:1px solid var(--line)">
          <label>項目{{ i + 1 }}（やさしい日本語）</label>
          <input v-model="item.easy">
          <div v-for="t in draft.translations" :key="t.lang">
            <label>{{ langOf(t.lang)?.ja }}</label>
            <input v-model="t.items[i]">
          </div>
        </div>
        <p v-if="error" class="err">{{ error }}</p>
        <div class="row" style="margin-top:20px">
          <button :disabled="saving" @click="save">保存</button>
          <button class="quiet" @click="editing = false">やめる</button>
        </div>
      </div>
      <PosterView v-else :content="data.content" :kind="data.kind as DocKind" />
    </div>
  </div>
</template>
