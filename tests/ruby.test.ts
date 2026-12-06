import { describe, expect, it } from 'vitest'
import { parseRuby, stripRuby } from '../shared/ruby'

describe('ruby', () => {
  it('ルビ記法を分解する', () => {
    expect(parseRuby('{手|て}を {洗|あら}う')).toEqual([
      { text: '手', ruby: 'て' },
      { text: 'を ' },
      { text: '洗', ruby: 'あら' },
      { text: 'う' },
    ])
  })
  it('記法がなければそのまま', () => {
    expect(parseRuby('すぐ いって ください')).toEqual([{ text: 'すぐ いって ください' }])
  })
  it('記法を取り除く', () => {
    expect(stripRuby('{安全靴|あんぜんぐつ}を はく')).toBe('安全靴を はく')
  })
})
