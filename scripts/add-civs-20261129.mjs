// 2026-11-29 第二批扩充：6 条文明（来源均经外网核查）
import { readFileSync, writeFileSync } from 'node:fs';

const target = 'F:/AI-deepseek/3D地球文明发展史/civilization-globe/public/data/civilizations.json';

const batch = [
  {
    id: 'rome',
    name: '古罗马',
    region: '意大利半岛（罗马、坎帕尼亚）',
    lat: 41.89,
    lng: 12.49,
    startYear: -753,
    endYear: 476,
    peakYears: [-27, 180],
    certainty: '信史纪年',
    color: '#b04a3e',
    description:
      '传统纪年以公元前753年建城，前509年共和，前27年奥古斯都确立元首制，图拉真时疆域最广；476年西罗马末代皇帝被废。建城年代属传说，共和以后纪年有文献与铭文支撑。',
    sources: ['Mary Beard, SPQR: A History of Ancient Rome, Profile Books, 2015']
  },
  {
    id: 'assyria',
    name: '亚述（新亚述帝国）',
    region: '两河北部（亚述城、尼尼微）',
    lat: 36.36,
    lng: 43.15,
    startYear: -911,
    endYear: -609,
    peakYears: [-745, -650],
    certainty: '信史纪年',
    color: '#6f7f8f',
    description:
      '前911年重启扩张，前745年提格拉特帕拉沙尔三世推行行省制与人口迁徙，前671年一度征服埃及；前612年尼尼微陷落，前609年帝国终结。',
    sources: ['Mario Liverani, Assyria: The Imperial Mission, Eisenbrauns, 2017']
  },
  {
    id: 'liangzhu',
    name: '良渚',
    region: '长江下游环太湖（余杭良渚）',
    lat: 30.39,
    lng: 119.99,
    startYear: -3300,
    endYear: -2300,
    peakYears: [-3000, -2600],
    certainty: '考古测年',
    color: '#d17b6a',
    description:
      '环太湖流域的史前区域文明，以莫角山台城、外围水利系统与玉琮玉钺为标志；碳十四测年约前3300—前2300年，末期或与洪水及气候事件相关，是否已进入国家阶段学界仍有争论。',
    sources: ['Li Liu & Xingcan Chen, The Archaeology of China, Cambridge University Press, 2012']
  },
  {
    id: 'olmec',
    name: '奥尔梅克',
    region: '墨西哥湾南岸（圣洛伦索、拉文塔）',
    lat: 17.75,
    lng: -94.75,
    startYear: -1200,
    endYear: -400,
    peakYears: [-1000, -600],
    certainty: '考古测年',
    color: '#4f9d8f',
    description:
      '中美洲最早的大型复杂社会，以土台、巨石头像与玉器为标志；约前1200—前400年，前1000—前600年为鼎盛，其图像与信仰体系深刻影响后来的玛雅。',
    sources: ['Michael D. Coe, Javier Urcid & Rex Koontz, Mexico: From the Olmecs to the Aztecs, 8th ed., Thames & Hudson, 2019']
  },
  {
    id: 'hittite',
    name: '赫梯',
    region: '安纳托利亚中部（哈图沙）',
    lat: 40.02,
    lng: 34.62,
    startYear: -1650,
    endYear: -1180,
    peakYears: [-1450, -1250],
    certainty: '信史纪年',
    color: '#9a7b4f',
    description:
      '以哈图沙为都，青铜时代晚期与埃及、巴比伦、亚述并立的强权；前1274年卡迭石之战后与埃及缔结和约，前1180年前后随海上民族冲击而瓦解。',
    sources: ['Trevor Bryce, The Kingdom of the Hittites, new ed., Oxford University Press, 2005']
  },
  {
    id: 'carthage',
    name: '迦太基',
    region: '北非海岸（今突尼斯）',
    lat: 36.85,
    lng: 10.32,
    startYear: -814,
    endYear: -146,
    peakYears: [-400, -264],
    certainty: '信史纪年',
    color: '#5966c4',
    description:
      '腓尼基推罗的殖民地，传统纪年建于前814年；凭海上贸易与舰队立足，前4世纪控制西地中海，经三次布匿战争于前146年为罗马所灭。建城年代属传统纪年。',
    sources: ['Richard Miles, Carthage Must Be Destroyed, Penguin, 2010']
  }
];

const cur = JSON.parse(readFileSync(target, 'utf8'));
const merged = [...cur];
let added = 0;
for (const rec of batch) {
  if (merged.some((c) => c.id === rec.id)) {
    console.log(`skip duplicate: ${rec.id}`);
    continue;
  }
  merged.push(rec);
  added += 1;
}
merged.sort((a, b) => a.startYear - b.startYear || a.endYear - b.endYear);
writeFileSync(target, JSON.stringify(merged, null, 2) + '\n', 'utf8');
console.log(`added ${added}, total ${merged.length}`);
