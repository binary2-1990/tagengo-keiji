import type { DocContent } from './langs'

/** LPのデモ用（AIを使わず固定の見本を表示） */
export const DEMO: DocContent = {
  title: '作業前の安全確認',
  easyTitle: '{作業|さぎょう}の{前|まえ}に かくにん すること',
  items: [
    { ja: 'ヘルメットと安全靴を必ず着用する', easy: 'ヘルメットと {安全靴|あんぜんぐつ}を かならず つけます。' },
    { ja: '機械の電源を切ってから清掃する', easy: '{機械|きかい}を そうじする ときは、{先|さき}に スイッチを {切|き}ります。' },
    { ja: '回転している部分に手を入れない', easy: '{回|まわ}っている ところに {手|て}を {入|い}れないで ください。' },
    { ja: '異常があれば、すぐにリーダーに伝える', easy: 'おかしい ことが あったら、すぐ リーダーに {言|い}って ください。' },
  ],
  translations: [
    { lang: 'vi', title: 'Kiểm tra an toàn trước khi làm việc', items: ['Luôn đội mũ bảo hộ và mang giày bảo hộ.', 'Tắt máy trước khi vệ sinh.', 'Không được đưa tay vào bộ phận đang quay.', 'Nếu có điều gì bất thường, hãy báo ngay cho trưởng nhóm.'] },
    { lang: 'en', title: 'Safety check before work', items: ['Always wear a helmet and safety shoes.', 'Turn off the machine before cleaning it.', 'Never put your hands into moving parts.', 'If something is wrong, tell your leader right away.'] },
    { lang: 'id', title: 'Pemeriksaan keselamatan sebelum bekerja', items: ['Selalu pakai helm dan sepatu keselamatan.', 'Matikan mesin sebelum membersihkannya.', 'Jangan memasukkan tangan ke bagian yang sedang berputar.', 'Jika ada yang tidak normal, segera beri tahu pemimpin Anda.'] },
    { lang: 'zh-Hans', title: '作业前安全确认', items: ['必须佩戴安全帽和安全鞋。', '清扫前请先关闭机器电源。', '请勿将手伸入正在转动的部位。', '如发现异常，请立即告知组长。'] },
  ],
}
