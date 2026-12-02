import fs from 'node:fs';

const path = 'public/data/civilizations.json';
const list = JSON.parse(fs.readFileSync(path, 'utf8'));

const add = [
  {
    id: 'mycenae',
    name: '迈锡尼',
    region: '伯罗奔尼撒半岛（迈锡尼）',
    lat: 37.73,
    lng: 22.76,
    startYear: -1600,
    endYear: -1100,
    peakYears: [-1400, -1200],
    certainty: '考古测年',
    color: '#e0a94a',
    description: '青铜时代晚期爱琴文明，以迈锡尼、梯林斯的巨石城墙、竖穴墓与黄金面具著称，线形文字B记录希腊语；前1200年前后宫殿体系相继崩溃。年代依考古层位与年代学推定。',
    sources: ['Oliver Dickinson, The Aegean Bronze Age, Cambridge University Press, 1994']
  },
  {
    id: 'phoenicia',
    name: '腓尼基',
    region: '黎凡特海岸（推罗、西顿）',
    lat: 33.27,
    lng: 35.19,
    startYear: -1200,
    endYear: -539,
    peakYears: [-1100, -814],
    certainty: '信史纪年',
    color: '#8a4fa8',
    description: '地中海东岸的城邦群，以推罗紫染料、玻璃与远洋贸易著称，前9世纪起在西地中海建立迦太基等殖民地，并创制辅音字母；前539年归入波斯。年代依亚述、埃及文献与考古。',
    sources: ['María Eugenia Aubet, The Phoenicians and the West, 2nd ed., Cambridge University Press, 2001']
  },
  {
    id: 'eastern-zhou',
    name: '东周（春秋战国）',
    region: '中原（洛邑）',
    lat: 34.62,
    lng: 112.46,
    startYear: -770,
    endYear: -256,
    peakYears: [-770, -476],
    certainty: '信史纪年',
    color: '#3f8fd0',
    description: '平王东迁后王权衰微，诸侯争霸转入兼并，铁器牛耕普及，百家争鸣；前256年赧王卒，秦灭周。年代依《春秋》《左传》《史记》纪年。',
    sources: ['Cho-yun Hsu, Ancient China in Transition, 722-222 B.C., Stanford University Press, 1965']
  },
  {
    id: 'qin',
    name: '秦',
    region: '关中（咸阳）',
    lat: 34.33,
    lng: 108.71,
    startYear: -221,
    endYear: -206,
    peakYears: [-221, -210],
    certainty: '信史纪年',
    color: '#7f8fa6',
    description: '前221年秦王政灭六国称皇帝，统一文字、度量衡与郡县，北筑长城、南征百越；前210年始皇崩，前206年亡于起义。年代依《史记》纪年。',
    sources: ['Mark Edward Lewis, The Early Chinese Empires: Qin and Han, Belknap Press of Harvard University Press, 2007']
  },
  {
    id: 'xiongnu',
    name: '匈奴',
    region: '蒙古高原（鄂尔浑河流域）',
    lat: 47.5,
    lng: 102.0,
    startYear: -209,
    endYear: 90,
    peakYears: [-209, -100],
    certainty: '信史纪年',
    color: '#6b6b8f',
    description: '冒顿单于前209年统一草原诸部，控弦三十余万，与汉朝和战交替；前1世纪内乱分为南北匈奴，南匈奴附汉。年代依《史记》《汉书》纪年。',
    sources: ['Nicola Di Cosmo, Ancient China and Its Enemies, Cambridge University Press, 2002']
  },
  {
    id: 'han',
    name: '汉',
    region: '关中（长安）— 洛阳',
    lat: 34.3,
    lng: 108.87,
    startYear: -202,
    endYear: 220,
    peakYears: [-141, -49],
    certainty: '信史纪年',
    color: '#2bb3a3',
    description: '刘邦前202年称帝都长安，武帝时击匈奴、通西域、独尊儒术；东汉定都洛阳，蔡伦改进造纸。220年曹丕代汉。年代依《史记》《汉书》《后汉书》纪年。',
    sources: ['Mark Edward Lewis, The Early Chinese Empires: Qin and Han, Belknap Press of Harvard University Press, 2007']
  },
  {
    id: 'kushan',
    name: '贵霜帝国',
    region: '犍陀罗（白沙瓦）',
    lat: 34.0,
    lng: 71.9,
    startYear: 30,
    endYear: 375,
    peakYears: [127, 230],
    certainty: '信史纪年',
    color: '#c05a8f',
    description: '原为大月氏五部之一，约公元1世纪统一建国，迦腻色伽时期疆域自中亚抵恒河流域，钱币通行三语、犍陀罗佛教艺术兴盛；约375年为寄多罗贵霜取代。年代依钱币与铭文。',
    sources: ['John M. Rosenfield, The Dynastic Arts of the Kushans, University of California Press, 1967']
  },
  {
    id: 'three-kingdoms',
    name: '三国两晋南北朝',
    region: '建康（南京）',
    lat: 32.06,
    lng: 118.8,
    startYear: 220,
    endYear: 589,
    peakYears: [280, 316],
    certainty: '信史纪年',
    color: '#5c6f9c',
    description: '魏蜀吴鼎立后归晋，西晋短暂统一，永嘉之乱后南北分裂；北方历十六国北朝，南方为东晋宋齐梁陈，佛教东传与民族融合并进。589年隋灭陈。年代依正史纪年。',
    sources: ['Mark Edward Lewis, China Between Empires: The Northern and Southern Dynasties, Belknap Press of Harvard University Press, 2009']
  },
  {
    id: 'song',
    name: '宋',
    region: '中原（开封）',
    lat: 34.8,
    lng: 114.31,
    startYear: 960,
    endYear: 1279,
    peakYears: [1000, 1127],
    certainty: '信史纪年',
    color: '#ecc94a',
    description: '赵匡胤960年建北宋都开封，科举、商品经济与活字印刷、火药、指南针并盛；1127年靖康之变后南渡，1279年崖山败亡。年代依《宋史》纪年。',
    sources: ['Dieter Kuhn, The Age of Confucian Rule: The Song Transformation of China, Belknap Press of Harvard University Press, 2009']
  },
  {
    id: 'mali',
    name: '马里帝国',
    region: '西非尼日尔河上游（尼亚尼）',
    lat: 11.35,
    lng: -8.65,
    startYear: 1235,
    endYear: 1600,
    peakYears: [1312, 1350],
    certainty: '信史纪年',
    color: '#2fa8a0',
    description: '松迪亚塔约1235年建国的西非帝国，控制尼日尔河黄金与食盐商路；曼萨·穆萨在位时朝觐开罗，廷巴克图与杰内成为学术商贸中心。年代依阿拉伯文献与西非编年。',
    sources: ['Nehemia Levtzion, Ancient Ghana and Mali, Methuen, 1973']
  },
  {
    id: 'yuan',
    name: '元',
    region: '大都（北京）',
    lat: 39.9,
    lng: 116.4,
    startYear: 1271,
    endYear: 1368,
    peakYears: [1279, 1320],
    certainty: '信史纪年',
    color: '#8d5a2b',
    description: '忽必烈1271年建国号大元，1279年灭南宋，行省制与驿站贯通欧亚，大都为当时国际都会；1368年明军入大都，北走上都。年代依《元史》纪年。',
    sources: ['Herbert Franke & Denis Twitchett (eds.), The Cambridge History of China, Vol. 6, Cambridge University Press, 1994']
  },
  {
    id: 'ming',
    name: '明',
    region: '南京—北京',
    lat: 32.06,
    lng: 118.8,
    startYear: 1368,
    endYear: 1644,
    peakYears: [1405, 1435],
    certainty: '信史纪年',
    color: '#c94f4f',
    description: '朱元璋1368年称帝于南京，永乐迁都北京、修《永乐大典》、郑和七下西洋；中后期白银经济与市镇繁荣，1644年李自成破北京。年代依《明史》纪年。',
    sources: ['Frederick W. Mote, Imperial China 900-1800, Harvard University Press, 1999']
  },
  {
    id: 'western-zhou',
    name: '西周',
    region: '关中（镐京）',
    lat: 34.22,
    lng: 108.75,
    startYear: -1046,
    endYear: -771,
    peakYears: [-1046, -950],
    certainty: '信史纪年',
    color: '#c94f6d',
    description: '武王伐纣后立国，行分封与宗法，青铜铭文详记政事；成康之治为盛期，前771年犬戎破镐京，平王东迁。年代依夏商周断代工程与青铜器铭文。',
    sources: ['Li Feng, Landscape and Power in Early China, 1045-771 BC, Cambridge University Press, 2006']
  }
];

const ids = new Set(list.map((c) => c.id));
const names = new Set(list.map((c) => c.name));
for (const c of add) {
  if (ids.has(c.id)) throw new Error('duplicate id: ' + c.id);
  if (names.has(c.name)) throw new Error('duplicate name: ' + c.name);
  list.push(c);
}
list.sort((a, b) => a.startYear - b.startYear || a.id.localeCompare(b.id));
fs.writeFileSync(path, JSON.stringify(list, null, 2) + '\n', 'utf8');
console.log('total:', list.length);
console.log(list.map((c) => `${c.startYear}\t${c.name}`).join('\n'));
