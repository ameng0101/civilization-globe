import fs from 'node:fs';

const path = 'public/data/civilizations.json';
const list = JSON.parse(fs.readFileSync(path, 'utf8'));

const add = [
  {
    id: 'neo-babylon',
    name: '新巴比伦（迦勒底王朝）',
    region: '两河流域南部（巴比伦城）',
    lat: 32.54,
    lng: 44.42,
    startYear: -626,
    endYear: -539,
    peakYears: [-605, -562],
    certainty: '信史纪年',
    color: '#cf5f8a',
    description: '迦勒底人那波帕拉沙尔于前626年据巴比伦自立，尼布甲尼撒二世时期疆域与建设达顶峰，重修马尔杜克神庙与伊什塔尔门；前539年居鲁士陷巴比伦，王朝终。年代依《巴比伦编年史》等楔形文字文献，属信史。',
    sources: [
      'Paul-Alain Beaulieu, A History of Babylon, 2200 BC–AD 75, Wiley-Blackwell, 2018'
    ]
  },
  {
    id: 'kush',
    name: '库施（纳帕塔—麦罗埃）',
    region: '努比亚尼罗河谷（纳帕塔、麦罗埃）',
    lat: 16.94,
    lng: 33.75,
    startYear: -750,
    endYear: 350,
    peakYears: [-712, -300],
    certainty: '信史纪年',
    color: '#8a9b3e',
    description: '尼罗河第四瀑布以下的努比亚王国，前8世纪卡什塔、皮耶北上，第二十五王朝一度统治埃及全境；前591年前后政治中心由纳帕塔南移麦罗埃，形成自有文字与冶铁传统，约公元350年为阿克苏姆所灭。早期王名与年代部分依赖考古与王室墓葬推定。',
    sources: [
      'László Török, The Kingdom of Kush: Handbook of the Napatan-Meroitic Civilization, Brill, 1997'
    ]
  },
  {
    id: 'aksum',
    name: '阿克苏姆',
    region: '埃塞俄比亚高原北部（阿克苏姆）',
    lat: 14.13,
    lng: 38.72,
    startYear: 100,
    endYear: 940,
    certainty: '信史纪年',
    color: '#2e8b57',
    description: '红海贸易枢纽，自铸金、银、铜三色钱币，花岗岩巨型石碑群为其标志；4世纪埃扎纳王皈依基督教，一度控制也门希木叶尔。7世纪阿拉伯势力兴起后红海贸易受阻，国势渐衰，约10世纪都城废弃。起始年代为学界通行估计，早期阶段具体纪年仍有争议。',
    peakYears: [300, 600],
    sources: [
      'David W. Phillipson, Ancient Ethiopia: Aksum, Its Antecedents and Successors, British Museum Press, 1998'
    ]
  }
];

const ids = new Set(list.map((c) => c.id));
for (const c of add) {
  if (ids.has(c.id)) throw new Error('duplicate id: ' + c.id);
  list.push(c);
}
list.sort((a, b) => a.startYear - b.startYear || a.id.localeCompare(b.id));
fs.writeFileSync(path, JSON.stringify(list, null, 2) + '\n', 'utf8');
console.log('total:', list.length);
console.log(list.map((c) => `${c.startYear}\t${c.id}`).join('\n'));
