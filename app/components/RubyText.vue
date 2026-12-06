<script setup lang="ts">
import { parseRuby } from '~~/shared/ruby'
const props = defineProps<{ text: string }>()
const parts = computed(() => parseRuby(props.text))
</script>
<template>
  <span><template v-for="(p, i) in parts" :key="i"><ruby v-if="p.ruby">{{ p.text }}<rt>{{ p.ruby }}</rt></ruby><template v-else>{{ p.text }}</template></template></span>
</template>
