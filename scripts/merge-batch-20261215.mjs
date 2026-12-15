// 合并 2026-12-04 批次（Hermes 产出、此前三次均未入库）并应用人工复核更正
// 用法：node scripts/merge-batch-20261215.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const root = 'F:/AI-deepseek/3D地球文明发展史/civilization-globe';
const target = `${root}/public/data/civilizations.json`;
const batchFile = `${root}/civ-batch-20261204.json`;

const cur = JSON.parse(readFileSync(target, 'utf8'));
const batch = JSON.parse(readFileSync(batchFile, 'utf8'));

// 复核更正（逐条对应 civ-review-20261215.md）
const corrections = {
  parthia: {
    lat: 37.95, // 尼萨（老尼萨）实际坐标，原 36.3/58.0 偏南约 180km
    lng: 58.2,
    description:
      '阿萨息斯一世约前247年脱离塞琉古自立，立都尼萨；米特里达梯一世、米特里达梯二世两朝疆域最广，控丝绸之路中段。前53年卡莱之战击溃罗马克拉苏军团。224年阿尔达希尔一世建萨珊，安息亡。年代依钱币、铭文与希腊罗马文献互证。',
    sources: [
      'Vesta Sarkhosh Curtis & Sarah Stewart (eds.), The Age of the Parthians (The Idea of Iran, Vol. II), I.B. Tauris, 2007',
    ],
  },
  seleucid: {
    lat: 36.2, // 安条克（奥龙特斯河畔），原 35.9/40.4 落在叙利亚东部，偏差约 370km
    lng: 36.16,
    description:
      '塞琉古一世前312年据巴比伦、后取叙利亚，约前300年建都安条克，疆域自小亚细亚横亘至印度河流域，广建希腊化城邦。前3世纪中叶巴克特里亚与帕提亚相继独立，东部渐失；前63年庞培废末王，改为罗马行省。年代依巴比伦编年史与希腊文献互证。',
    sources: ['John D. Grainger, The Rise of the Seleukid Empire (323-223 BC), Pen & Sword, 2014'],
  },
  'israel-judah': {
    peakYears: [-930, -722], // 原 -970 起算落在联合王国（传统叙事），与「信史纪年」不自洽
    description:
      '前930年所罗门之后王国分裂：北国以色列都撒马利亚，南国犹大都耶路撒冷。前722年亚述萨尔贡二世灭北国，前586年新巴比伦毁第一圣殿、犹大被掳；公元70年罗马毁第二圣殿，犹太战争终结。年代依亚述编年、米沙石碑、但丘石碑与希伯来圣经互证。',
    sources: ['J. Maxwell Miller & John H. Hayes, A History of Ancient Israel and Judah (2nd ed.), Westminster John Knox Press, 2006'],
  },
  inca: {
    description:
      '帕查库特克1438年即位后大举扩张，以库斯科为都，道路网络纵贯安第斯，南抵智利中部、北抵哥伦比亚；以米塔劳役与库丘储粮体系支撑庞大疆域。1533年皮萨罗俘杀阿塔瓦尔帕，帝国瓦解。1438年系编年传统纪年，年代依印加口述传统与西班牙编年互证。',
    sources: ['John V. Murra, The Economic Organization of the Inka State, JAI Press, 1980'],
  },
};

const FIELDS = ['id', 'name', 'region', 'lat', 'lng', 'startYear', 'endYear', 'peakYears', 'certainty', 'color', 'description', 'sources', 'continent'];

const added = [];
for (const rec of batch) {
  if (cur.some((c) => c.id === rec.id)) {
    console.log(`skip duplicate: ${rec.id}`);
    continue;
  }
  const merged = { ...rec, ...(corrections[rec.id] ?? {}) };
  const out = {};
  for (const k of FIELDS) out[k] = merged[k];
  const missing = FIELDS.filter((k) => out[k] === undefined);
  if (missing.length) throw new Error(`${rec.id} 缺字段 ${missing.join(',')}`);
  added.push(out);
}

const result = [...cur, ...added];
writeFileSync(target, JSON.stringify(result, null, 2) + '\n', 'utf8');
writeFileSync(`${root}/civ-batch-20261215.json`, JSON.stringify(added, null, 2) + '\n', 'utf8');
console.log(`merged: ${cur.length} -> ${result.length}（新增 ${added.length} 条：${added.map((a) => a.id).join(', ')}）`);
