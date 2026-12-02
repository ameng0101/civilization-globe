// 追加 1644—1840 段文明条目（一次性脚本）
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const file = resolve(__dirname, '..', 'public', 'data', 'civilizations.json');
const data = JSON.parse(readFileSync(file, 'utf8'));

const fresh = [
  {
    id: 'qing',
    name: '清',
    region: '北京（京师）',
    lat: 39.9,
    lng: 116.4,
    startYear: 1644,
    endYear: 1912,
    peakYears: [1683, 1796],
    certainty: '信史纪年',
    color: '#6f8fbf',
    description: '满洲入关后建立的大一统王朝，都京师；康熙平定三藩、收台湾，乾隆时疆域极盛，人口与赋税规模均超前代。',
    sources: [
      '《清史稿》本纪一至二十五，中华书局点校本',
      'Willard J. Peterson (ed.), The Cambridge History of China, Vol. 9, Part 1, Cambridge University Press, 2016'
    ],
    continent: '中国'
  },
  {
    id: 'mughal',
    name: '莫卧儿帝国',
    region: '北印度（德里—阿格拉）',
    lat: 28.66,
    lng: 77.23,
    startYear: 1526,
    endYear: 1857,
    peakYears: [1556, 1707],
    certainty: '信史纪年',
    color: '#c9a227',
    description: '巴布尔自喀布尔南下建立的印度伊斯兰帝国，阿克巴至奥朗则布时期控制次大陆大部，泰姬陵为其建筑代表。',
    sources: ['John F. Richards, The Mughal Empire, New Cambridge History of India I.5, Cambridge University Press, 1993'],
    continent: '亚洲'
  },
  {
    id: 'ottoman',
    name: '奥斯曼帝国',
    region: '小亚细亚与巴尔干（伊斯坦布尔）',
    lat: 41.01,
    lng: 28.98,
    startYear: 1299,
    endYear: 1922,
    peakYears: [1520, 1683],
    certainty: '信史纪年',
    color: '#b5543f',
    description: '横跨欧亚非三洲的伊斯兰帝国，1453 年攻取君士坦丁堡后以伊斯坦布尔为都，苏莱曼一世时达鼎盛。',
    sources: ['Caroline Finkel, Osman’s Dream: The History of the Ottoman Empire, Basic Books, 2006'],
    continent: '亚洲'
  },
  {
    id: 'russian-empire',
    name: '俄罗斯帝国',
    region: '东欧与北亚（圣彼得堡）',
    lat: 59.93,
    lng: 30.32,
    startYear: 1721,
    endYear: 1917,
    peakYears: [1762, 1825],
    certainty: '信史纪年',
    color: '#8f6fbf',
    description: '彼得一世改称皇帝后形成的帝国，都圣彼得堡；叶卡捷琳娜二世与亚历山大一世时期向黑海、高加索与中亚扩张。',
    sources: ['Dominic Lieven, Empire: The Russian Empire and Its Rivals, Yale University Press, 2000'],
    continent: '欧洲'
  },
  {
    id: 'edo',
    name: '江户幕府',
    region: '日本本州（江户）',
    lat: 35.68,
    lng: 139.69,
    startYear: 1603,
    endYear: 1868,
    peakYears: [1680, 1780],
    certainty: '信史纪年',
    color: '#5f9f8f',
    description: '德川家康受封征夷大将军后以江户为政厅，实行幕藩体制与锁国政策，元禄年间城市与商业文化兴盛。',
    sources: ['John W. Hall (ed.), The Cambridge History of Japan, Vol. 4: Early Modern Japan, Cambridge University Press, 1991'],
    continent: '亚洲'
  },
  {
    id: 'ethiopia',
    name: '埃塞俄比亚帝国',
    region: '东非高原（贡德尔）',
    lat: 12.6,
    lng: 37.47,
    startYear: 1270,
    endYear: 1974,
    peakYears: [1632, 1769],
    certainty: '信史纪年',
    color: '#7fae5f',
    description: '所罗门王朝取代扎格维后建立的高原帝国，以贡德尔为都，保留基督教王权传统并抵御沿海伊斯兰势力。',
    sources: ['Taddesse Tamrat, Church and State in Ethiopia 1270–1527, Clarendon Press, 1972'],
    continent: '非洲'
  }
];

const existing = new Set(data.map((c) => c.id));
for (const c of fresh) {
  if (existing.has(c.id)) throw new Error(`id 已存在：${c.id}`);
  data.push(c);
}

writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log(`now ${data.length} entries`);
