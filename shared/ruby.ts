/** 「{漢字|かんじ}」形式のルビ記法を分解する（v-forで <ruby> を描くため） */
export interface RubyPart {
  text: string
  ruby?: string
}

export function parseRuby(src: string): RubyPart[] {
  const out: RubyPart[] = []
  const re = /\{([^{}|]+)\|([^{}|]+)\}/g
  let last = 0
  for (const m of src.matchAll(re)) {
    if (m.index! > last) out.push({ text: src.slice(last, m.index) })
    out.push({ text: m[1]!, ruby: m[2]! })
    last = m.index! + m[0].length
  }
  if (last < src.length) out.push({ text: src.slice(last) })
  return out
}

/** ルビ記法を取り除いた本文 */
export const stripRuby = (src: string) => src.replace(/\{([^{}|]+)\|[^{}|]+\}/g, '$1')
