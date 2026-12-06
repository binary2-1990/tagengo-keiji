<script setup lang="ts">
import { langOf, type DocContent, type DocKind } from '~~/shared/langs'
defineProps<{ content: DocContent; kind: DocKind; showOriginal?: boolean }>()
</script>
<template>
  <article class="poster">
    <header>
      <h1><RubyText :text="content.easyTitle" /></h1>
      <div class="tr-titles">
        <span v-for="t in content.translations" :key="t.lang"><b>{{ langOf(t.lang)?.native }}</b>{{ t.title }}</span>
      </div>
    </header>
    <ol>
      <li v-for="(item, i) in content.items" :key="i">
        <span v-if="kind === 'steps'" class="n">{{ i + 1 }}</span>
        <div class="body">
          <p class="easy"><RubyText :text="item.easy" /></p>
          <p v-for="t in content.translations" :key="t.lang" class="tr" :lang="t.lang"><b>{{ langOf(t.lang)?.native }}</b>{{ t.items[i] }}</p>
          <p v-if="showOriginal" class="orig">元の文：{{ item.ja }}</p>
        </div>
      </li>
    </ol>
  </article>
</template>
<style scoped>
.poster { background: #fff; border: 1px solid var(--line); border-radius: 6px; padding: 40px 44px; max-width: 794px; margin: 0 auto; box-shadow: var(--shadow); }
header { border-bottom: 3px solid var(--sky); padding-bottom: 18px; margin-bottom: 8px; }
h1 { font-size: 30px; line-height: 2.1; margin: 0 0 8px; letter-spacing: .04em; }
rt { font-size: .45em; color: var(--ink-2); letter-spacing: 0; }
.tr-titles { display: flex; flex-direction: column; gap: 2px; }
.tr-titles span { font-size: 15px; color: var(--ink-2); display: grid; grid-template-columns: 8.5em 1fr; gap: 8px; align-items: baseline; }
b { font-size: 11px; font-weight: 700; letter-spacing: .06em; color: var(--primary); }
ol { list-style: none; margin: 0; padding: 0; }
li { display: flex; gap: 18px; padding: 18px 0; border-bottom: 1px solid var(--line); break-inside: avoid; }
li:last-child { border-bottom: 0; }
.n { flex: 0 0 40px; height: 40px; border-radius: 50%; background: var(--primary); color: #fff; font-weight: 700; font-size: 18px; display: grid; place-items: center; margin-top: 10px; }
.body { flex: 1; min-width: 0; }
.easy { font-size: 21px; line-height: 2.2; margin: 0 0 4px; font-weight: 700; }
.tr { font-size: 15px; line-height: 1.6; margin: 3px 0; color: var(--ink); display: grid; grid-template-columns: 8.5em 1fr; gap: 8px; align-items: baseline; }
.orig { font-size: 12px; color: var(--muted); margin: 6px 0 0; }
@media (max-width: 640px) { .poster { padding: 24px 18px; } h1 { font-size: 22px; } .easy { font-size: 17px; } .tr, .tr-titles span { grid-template-columns: 1fr; gap: 0; } }
@media print { .poster { border: 0; box-shadow: none; padding: 0; max-width: none; } }
</style>
