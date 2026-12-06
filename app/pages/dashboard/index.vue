<script setup lang="ts">
import { KIND_LABEL, LANGS, MAX_LANGS, type DocKind, type LangCode } from '~~/shared/langs'
definePageMeta({ middleware: 'auth' })
useHead({ title: '管理画面' })
const route = useRoute()
const { data: me, refresh: refreshMe } = await useFetch('/api/me')
const { data: docs, refresh: refreshDocs } = await useFetch('/api/docs')
const kind = ref<DocKind>('notice')
const langs = ref<LangCode[]>(['vi', 'en'])
const text = ref('')
const image = ref<{ mediaType: 'image/jpeg'; data: string } | null>(null)
const preview = ref('')
const busy = ref(false)
const error = ref('')
async function onFile(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  image.value = await fileToJpegBase64(file)
  preview.value = `data:image/jpeg;base64,${image.value.data}`
}
function clearImage() {
  image.value = null
  preview.value = ''
}
function toggle(code: LangCode) {
  if (langs.value.includes(code)) langs.value = langs.value.filter((c) => c !== code)
  else if (langs.value.length < MAX_LANGS) langs.value = [...langs.value, code]
}
async function run() {
  error.value = ''
  busy.value = true
  try {
    track('feature_use', { feature: image.value ? 'photo' : 'text', langs: langs.value.join(',') })
    const { id } = await $fetch('/api/docs', {
      method: 'POST',
      body: { text: text.value || undefined, image: image.value ?? undefined, kind: kind.value, langs: langs.value },
    })
    await navigateTo(`/dashboard/docs/${id}`)
  } catch (e) {
    error.value = apiError(e)
    await refreshMe()
  } finally {
    busy.value = false
  }
}
async function remove(id: string) {
  await $fetch(`/api/docs/${id}`, { method: 'DELETE' })
  await refreshDocs()
}
const fmt = (d: string | Date) => new Date(d).toLocaleDateString('ja-JP')
</script>
<template>
  <div class="page">
    <div class="wrap">
      <div class="dash-head">
        <div>
          <span class="eyebrow">Dashboard</span>
          <h1 style="font-size:26px;margin:0">掲示物をつくる</h1>
        </div>
        <span class="muted">{{ me?.email }}</span>
      </div>
      <div v-if="route.query.billing === 'success'" class="notice" style="margin-bottom:16px">お申し込みありがとうございます。有料プランが有効になりました（反映まで数秒かかることがあります）。</div>
      <BillingCard v-if="me" :me="me" />
      <div class="card" style="margin-top:16px">
        <label>種類</label>
        <div class="row" style="gap:20px">
          <label v-for="(label, key) in KIND_LABEL" :key="key" style="display:flex;gap:8px;align-items:center;margin:0;font-weight:500">
            <input v-model="kind" type="radio" name="kind" :value="key">{{ label }}
          </label>
        </div>
        <label>並べる言語（{{ MAX_LANGS }}つまで。やさしい日本語は必ず入ります）</label>
        <div class="langs">
          <button v-for="l in LANGS" :key="l.code" type="button" :class="['lang', { on: langs.includes(l.code) }]" @click="toggle(l.code)">{{ l.ja }}</button>
        </div>
        <div class="grid2" style="margin-top:8px">
          <div>
            <label>写真から（貼り紙・手順書・ホワイトボード）</label>
            <input type="file" accept="image/*" capture="environment" @change="onFile">
            <div v-if="preview" style="margin-top:10px">
              <img :src="preview" alt="選んだ写真" style="max-height:180px;border-radius:8px;border:1px solid var(--line)">
              <div><button class="quiet sm" @click="clearImage">写真を外す</button></div>
            </div>
            <div class="hint">写真は読み取りにだけ使い、保存しません。</div>
          </div>
          <div>
            <label for="src">または文章を貼り付け</label>
            <textarea id="src" v-model="text" rows="7" placeholder="例：機械を清掃するときは、必ず電源を切ってください。" />
          </div>
        </div>
        <p v-if="error" class="err">{{ error }}</p>
        <div class="row" style="margin-top:16px">
          <button :disabled="busy || (!image && text.trim().length < 2) || !langs.length" @click="run">{{ busy ? 'AIが作成しています（30秒〜1分）…' : '掲示物をつくる' }}</button>
        </div>
      </div>
      <h2 style="font-size:18px;margin-top:40px">作った掲示物</h2>
      <div class="card" style="padding:8px 20px">
        <table v-if="docs?.length">
          <tbody>
            <tr v-for="d in docs" :key="d.id">
              <td style="width:110px" class="muted">{{ fmt(d.createdAt) }}</td>
              <td><NuxtLink :to="`/dashboard/docs/${d.id}`">{{ d.title }}</NuxtLink></td>
              <td style="width:80px;text-align:right"><button class="quiet sm" @click="remove(d.id)">削除</button></td>
            </tr>
          </tbody>
        </table>
        <p v-else class="muted" style="margin:12px 0">まだ掲示物はありません。</p>
      </div>
    </div>
  </div>
</template>
<style scoped>
.langs { display: flex; flex-wrap: wrap; gap: 8px; }
.lang { background: #fff; color: var(--ink-2); border: 1px solid var(--line); font-weight: 500; padding: 7px 14px; }
.lang:hover { background: var(--tint); color: var(--primary); border-color: var(--tint-2); }
.lang.on { background: var(--primary); color: #fff; border-color: var(--primary); }
</style>
