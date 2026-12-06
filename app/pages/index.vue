<script setup lang="ts">
import { SITE } from '~~/shared/site'
import { DEMO } from '~~/shared/demo'
import { langOf, type LangCode } from '~~/shared/langs'
useHead({ title: `${SITE.name}｜外国人スタッフに伝わる貼り紙・作業手順を写真から作成` })

const demoLangs = DEMO.translations.map((t) => t.lang)
const picked = ref<LangCode[]>(['vi', 'en'])
function toggle(code: LangCode) {
  track('demo_use', { lang: code })
  if (picked.value.includes(code)) picked.value = picked.value.filter((c) => c !== code)
  else picked.value = [...picked.value, code].slice(-3)
}
const demo = computed(() => ({ ...DEMO, translations: DEMO.translations.filter((t) => picked.value.includes(t.lang)) }))

const faqs = [
  ['どんな言語に対応していますか？', 'ベトナム語、英語、インドネシア語、中国語（簡体字・繁体字）、ネパール語、ミャンマー語、タガログ語、ポルトガル語、スペイン語、タイ語、韓国語の12言語です。1枚に最大3言語と、ルビ付きのやさしい日本語を並べられます。'],
  ['翻訳の正確さは大丈夫ですか？', 'AIの翻訳は日常的な掲示では十分実用的ですが、誤りがゼロではありません。安全に関わる掲示は、母語の分かるスタッフに一度見てもらうことをおすすめします。管理画面から文章を手直しできます。'],
  ['写真はどう扱われますか？', '文字の読み取りのためにAI（Anthropic社のClaude）へ送信しますが、保存しません。AIの学習にも使われません。作った掲示物の文章だけを保存します。'],
  ['どうやって印刷しますか？', '完成した画面で「印刷・PDF保存」を押すと、A4縦で印刷できる形になります。PDFで保存して、LINEやメールで送ることもできます。'],
  ['解約はどうすればいいですか？', '管理画面の「支払い方法・解約」からいつでも手続きできます。作った掲示物は解約後も見られます。'],
]
</script>

<template>
  <div>
    <section class="hero">
      <div class="wrap hero-grid">
        <div>
          <span class="eyebrow">外国人スタッフのいる職場へ</span>
          <h1>その貼り紙、外国人スタッフに伝わっていますか。</h1>
          <p class="lead">いまある貼り紙や作業手順を撮影するだけ。ふりがな付きの「やさしい日本語」と、ベトナム語・英語など母語を並べたA4の掲示物を作ります。</p>
          <div class="row">
            <NuxtLink to="/login" class="btn lg arrow" data-track="hero">無料でつくってみる</NuxtLink>
            <a href="#demo" class="btn lg secondary" data-track="hero_demo">見本を見る</a>
          </div>
          <p class="note">無料プランは月{{ SITE.limits.free }}枚まで。クレジットカード登録は不要です。</p>
        </div>
        <div class="preview" aria-hidden="true">
          <div class="bar"><span>完成イメージ（A4）</span><span class="tag">やさしい日本語＋2言語</span></div>
          <p style="font-weight:700;font-size:18px;line-height:2.1;margin:0"><RubyText :text="DEMO.items[2]!.easy" /></p>
          <p class="small" style="margin:4px 0 0"><b class="muted" style="display:inline-block;width:8.5em">Tiếng Việt</b>{{ DEMO.translations[0]!.items[2] }}</p>
          <p class="small" style="margin:2px 0 12px"><b class="muted" style="display:inline-block;width:8.5em">English</b>{{ DEMO.translations[1]!.items[2] }}</p>
          <div style="border-top:1px dashed var(--line);padding-top:12px">
            <p style="font-weight:700;font-size:18px;line-height:2.1;margin:0"><RubyText :text="DEMO.items[3]!.easy" /></p>
            <p class="small" style="margin:4px 0 0"><b class="muted" style="display:inline-block;width:8.5em">Tiếng Việt</b>{{ DEMO.translations[0]!.items[3] }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section line">
      <div class="wrap grid2" style="align-items:center">
        <div>
          <span class="eyebrow">Background</span>
          <h2>外国人労働者は257万人。13年連続で過去最多です。</h2>
          <p class="lead">工場、倉庫、介護、飲食、建設。日本語の貼り紙だけでは、ルールや危険が伝わらない職場が増えています。厚生労働省の指針も、安全衛生教育は母国語などを使って理解できる方法で行うよう求めています。</p>
          <p class="muted">出典：厚生労働省「外国人雇用状況」の届出状況（令和7年10月末）、外国人労働者の雇用管理の改善等に関して事業主が適切に対処するための指針</p>
        </div>
        <div class="grid2" style="gap:16px">
          <div class="card"><div class="figure">257<small>万人</small></div><p class="small muted" style="margin:6px 0 0">外国人労働者数（2025年10月末）</p></div>
          <div class="card"><div class="figure">13<small>年連続</small></div><p class="small muted" style="margin:6px 0 0">過去最多を更新</p></div>
          <div class="card" style="grid-column:1/-1"><p class="small" style="margin:0">翻訳会社に頼むと1枚ごとに見積もりと日数がかかり、翻訳アプリでは掲示物の形になりません。その間を埋めるサービスです。</p></div>
        </div>
      </div>
    </section>

    <section id="demo" class="section tint">
      <div class="wrap">
        <span class="eyebrow">Sample</span>
        <h2>実際の仕上がり</h2>
        <p class="lead">言語を選ぶと、並べ方が変わります（見本は「作業前の安全確認」）。</p>
        <div class="row" style="margin:20px 0">
          <button v-for="code in demoLangs" :key="code" :class="picked.includes(code) ? '' : 'secondary'" class="sm" @click="toggle(code)">{{ langOf(code)?.ja }}</button>
        </div>
        <PosterView :content="demo" kind="steps" />
      </div>
    </section>

    <section id="how" class="section">
      <div class="wrap">
        <span class="eyebrow">How it works</span>
        <h2>使い方は3ステップ</h2>
        <div class="steps" style="margin-top:32px">
          <div><h3>撮影するか、文章を貼る</h3><p>いまある貼り紙・手順書・ホワイトボードをスマホで撮るだけ。文章の貼り付けでも作れます。</p></div>
          <div><h3>言語を選ぶ</h3><p>スタッフの母語を最大3つ。ふりがな付きのやさしい日本語は必ず入ります。</p></div>
          <div><h3>印刷して貼る</h3><p>A4縦で印刷、またはPDFで保存。気になる言い回しはその場で手直しできます。</p></div>
        </div>
      </div>
    </section>

    <section class="section line">
      <div class="wrap">
        <span class="eyebrow">Use cases</span>
        <h2>こんな掲示に</h2>
        <div class="grid3" style="margin-top:28px">
          <div class="card"><h3>安全ルール</h3><p class="small muted">保護具の着用、立入禁止、機械の清掃手順、フォークリフトの通路</p></div>
          <div class="card"><h3>衛生ルール</h3><p class="small muted">手洗いの手順、異物混入の防止、更衣室の使い方</p></div>
          <div class="card"><h3>作業手順</h3><p class="small muted">機械の操作、検品、ピッキング、介護の申し送り</p></div>
          <div class="card"><h3>職場の決まり</h3><p class="small muted">ゴミの分別、休憩室の使い方、遅刻・欠勤の連絡方法</p></div>
          <div class="card"><h3>寮・社宅</h3><p class="small muted">騒音、ゴミ出しの曜日、火の元の注意</p></div>
          <div class="card"><h3>災害時</h3><p class="small muted">避難経路、地震のときの行動、集合場所</p></div>
        </div>
      </div>
    </section>

    <PricingSection
      :free-items="[`掲示物の作成 月${SITE.limits.free}枚`, '最大3言語＋やさしい日本語', 'A4印刷・PDF保存', '文章の手直し']"
      :paid-items="[`掲示物の作成 月${SITE.limits.paid}枚まで`, '最大3言語＋やさしい日本語', 'A4印刷・PDF保存', '作った掲示物はずっと保存']"
    />

    <section id="faq" class="section line">
      <div class="wrap mid">
        <span class="eyebrow">FAQ</span>
        <h2>よくある質問</h2>
        <details v-for="[q, a] in faqs" :key="q"><summary>{{ q }}</summary><p>{{ a }}</p></details>
      </div>
    </section>

    <section class="section tint center">
      <div class="wrap mid">
        <h2>まずは、いちばん大事な貼り紙を1枚。</h2>
        <p class="lead">登録はメールアドレスだけ。無料プランで月{{ SITE.limits.free }}枚まで作れます。</p>
        <NuxtLink to="/login" class="btn lg arrow" data-track="footer">無料でつくってみる</NuxtLink>
      </div>
    </section>
  </div>
</template>
