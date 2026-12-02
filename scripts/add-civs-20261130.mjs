import fs from 'node:fs';

const path = 'public/data/civilizations.json';
const list = JSON.parse(fs.readFileSync(path, 'utf8'));

const add = [
  {
    id: 'gupta',
    name: '笈多王朝',
    region: '印度次大陆北部（摩揭陀、华氏城）',
    lat: 25.61,
    lng: 85.14,
    startYear: 320,
    endYear: 550,
    peakYears: [375, 450],
    certainty: '信史纪年',
    color: '#4bb3c4',
    description: '旃陀罗笈多一世于公元320年前后据摩揭陀兴起，其子沙摩陀罗笈多大幅扩张，旃陀罗笈多二世时期疆域近于次大陆全境；梵文文学、天文学与十进制记数在此期成熟定型。5世纪末受白匈奴（嚈哒）冲击逐步解体。年代依铭文与钱币互证，属信史。',
    sources: [
      'Upinder Singh, A History of Ancient and Early Medieval India: From the Stone Age to the 12th Century, Pearson, 2008'
    ]
  },
  {
    id: 'sasanid',
    name: '萨珊波斯',
    region: '伊朗高原与两河流域（泰西封）',
    lat: 33.09,
    lng: 44.58,
    startYear: 224,
    endYear: 651,
    peakYears: [531, 579],
    certainty: '信史纪年',
    color: '#c47b1d',
    description: '阿尔达希尔一世于224年灭安息王朝立国，以祆教为国教，与罗马—拜占庭长期对峙；霍斯罗一世改革税制军制，泰西封为都。651年末王伊嗣俟三世败亡于阿拉伯军，帝国终结。年代由铭文、钱币与《列王纪》等文献互证。',
    sources: [
      'Touraj Daryaee, Sasanian Persia: The Rise and Fall of an Empire, I.B. Tauris, 2009'
    ]
  },
  {
    id: 'byzantium',
    name: '拜占庭帝国',
    region: '东地中海（君士坦丁堡）',
    lat: 41.01,
    lng: 28.98,
    startYear: 330,
    endYear: 1453,
    peakYears: [527, 565],
    certainty: '信史纪年',
    color: '#7048a8',
    description: '330年君士坦丁堡建都，东罗马以希腊语与基督教为纽带延续逾千年；查士丁尼时期一度收复西地中海大部并编纂《民法大全》。1204年为十字军攻陷，1453年奥斯曼破城，帝国终。起点以建都为标志，学界亦有以395年东西分治为起点者。',
    sources: [
      'Warren Treadgold, A History of the Byzantine State and Society, Stanford University Press, 1997'
    ]
  },
  {
    id: 'sui-tang',
    name: '隋唐',
    region: '中国（长安、洛阳）',
    lat: 34.27,
    lng: 108.94,
    startYear: 581,
    endYear: 907,
    peakYears: [713, 741],
    certainty: '信史纪年',
    color: '#e8c547',
    description: '581年隋文帝结束南北分裂，618年唐承其制；贞观至开元间疆域西抵中亚、东至朝鲜半岛，科举与律令体系定型，长安为当时世界最大都市之一。安史之乱后转衰，907年朱温篡唐。年代依正史纪年，属信史。',
    sources: [
      'Denis Twitchett (ed.), The Cambridge History of China, Vol. 3: Sui and T\'ang China, 589–906, Cambridge University Press, 1979'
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
