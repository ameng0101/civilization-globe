import fs from 'node:fs';

const path = 'public/data/civilizations.json';
let list = JSON.parse(fs.readFileSync(path, 'utf8'));

// 1) 移除旧的合并条目（中国五帝至夏商、汉、三国两晋南北朝、隋唐、宋、明）
const drop = ['china', 'han', 'three-kingdoms', 'sui-tang', 'song', 'ming'];
list = list.filter((c) => !drop.includes(c.id));

// 2) 已有条目：坐标与地名细分到遗址
const patch = {
  'western-zhou': { lat: 34.21, lng: 108.76, region: '关中（镐京，今西安长安区）' },
  'eastern-zhou': { lat: 34.67, lng: 112.42, region: '中原（洛邑王城，今洛阳）' },
  'qin': { lat: 34.33, lng: 108.71, region: '关中（咸阳，今咸阳窑店）' },
  'yuan': { lat: 39.94, lng: 116.36, region: '大都（今北京北海一带）' }
};
for (const c of list) {
  if (patch[c.id]) Object.assign(c, patch[c.id]);
}

// 3) 新增中国朝代序列 16 条
const add = [
  {
    id: 'huangdi', name: '黄帝', region: '有熊（今河南新郑）', lat: 34.4, lng: 113.74,
    startYear: -2700, endYear: -2600, peakYears: [-2700, -2650],
    certainty: '传说估算', color: '#f0c453',
    description: '传说的部落联盟首领，号轩辕氏，活动中心在熊、涿鹿一带，与炎帝、蚩尤战而后合；后世以之为华夏共祖。年代为传统纪年推算，无同期文字实证。',
    sources: ['《史记·五帝本纪》；夏商周断代工程简本 2000']
  },
  {
    id: 'yaoshunyu', name: '尧舜禹', region: '陶寺（今山西襄汾）', lat: 35.88, lng: 111.5,
    startYear: -2350, endYear: -2070, peakYears: [-2300, -2100],
    certainty: '传说估算', color: '#c98b4a',
    description: '传说的禅让三代，尧都平阳、舜都蒲坂、禹都阳城；陶寺遗址的观象台、城址与大墓为可能的考古对应。年代依传统纪年与陶寺测年推定。',
    sources: ['《尚书·尧典》；夏商周断代工程简本 2000']
  },
  {
    id: 'xia', name: '夏', region: '二里头（今河南偃师）', lat: 34.68, lng: 112.68,
    startYear: -2070, endYear: -1600, peakYears: [-2000, -1700],
    certainty: '考古测年', color: '#d4694f',
    description: '禹子启继位、家天下之始，晚期都斟鄩；二里头遗址的宫城、青铜爵与绿松石龙形器为代表性遗存。年代依二里头碳十四测年与断代工程。',
    sources: ['Li Liu & Xingcan Chen, The Archaeology of China, Cambridge University Press, 2012']
  },
  {
    id: 'shang', name: '商', region: '殷（今河南安阳）—亳', lat: 36.13, lng: 114.3,
    startYear: -1600, endYear: -1046, peakYears: [-1300, -1046],
    certainty: '信史纪年', color: '#e07a2f',
    description: '汤灭夏立国，屡次迁都，盘庚迁殷后稳定；甲骨文与青铜礼器、车马坑构成完整文明证据链。年代依甲骨月食记录与断代工程。',
    sources: ['Li Feng, Early China: A Social and Cultural History, Cambridge University Press, 2013']
  },
  {
    id: 'western-han', name: '西汉', region: '关中（长安，今西安）', lat: 34.3, lng: 108.87,
    startYear: -202, endYear: 8, peakYears: [-141, -49],
    certainty: '信史纪年', color: '#2bb3a3',
    description: '刘邦定都长安，郡国并行，武帝击匈奴、通西域、盐铁官营、独尊儒术；张骞凿空与丝绸之路由此开通。年代依《史记》《汉书》纪年。',
    sources: ['Mark Edward Lewis, The Early Chinese Empires: Qin and Han, Belknap Press of Harvard University Press, 2007']
  },
  {
    id: 'eastern-han', name: '东汉', region: '洛阳（今河南洛阳）', lat: 34.68, lng: 112.45,
    startYear: 25, endYear: 220, peakYears: [57, 105],
    certainty: '信史纪年', color: '#2bb3a3',
    description: '刘秀重建汉室、定都洛阳，班超经营西域，蔡伦改进造纸，太学与谶纬并行；黄巾之后州牧割据。年代依《后汉书》纪年。',
    sources: ['Mark Edward Lewis, The Early Chinese Empires: Qin and Han, Belknap Press of Harvard University Press, 2007']
  },
  {
    id: 'three-kingdoms-wei', name: '三国', region: '洛阳（今河南洛阳）', lat: 34.68, lng: 112.45,
    startYear: 220, endYear: 280, peakYears: [220, 263],
    certainty: '信史纪年', color: '#5c6f9c',
    description: '魏据中原、蜀据益州、吴据江东，鼎立四十余年；屯田、九品中正与江南开发并行。280年晋灭吴。年代依《三国志》纪年。',
    sources: ['Mark Edward Lewis, China Between Empires, Belknap Press of Harvard University Press, 2009']
  },
  {
    id: 'jin', name: '两晋', region: '洛阳—建康（今南京）', lat: 32.06, lng: 118.8,
    startYear: 265, endYear: 420, peakYears: [280, 316],
    certainty: '信史纪年', color: '#c9b38f',
    description: '司马炎代魏建晋、280年统一；永嘉之乱后衣冠南渡，东晋偏安江左，门阀政治与玄学清谈为时代特征。年代依《晋书》纪年。',
    sources: ['Mark Edward Lewis, China Between Empires, Belknap Press of Harvard University Press, 2009']
  },
  {
    id: 'northern-southern', name: '南北朝', region: '建康（今南京）', lat: 32.06, lng: 118.8,
    startYear: 420, endYear: 589, peakYears: [450, 550],
    certainty: '信史纪年', color: '#a05a8f',
    description: '南方宋齐梁陈相继，北方北魏分裂为东西魏、北齐北周；均田、府兵与佛教石窟并兴，民族融合加速。589年隋灭陈。年代依正史纪年。',
    sources: ['Mark Edward Lewis, China Between Empires, Belknap Press of Harvard University Press, 2009']
  },
  {
    id: 'sui', name: '隋', region: '大兴（今西安）', lat: 34.27, lng: 108.94,
    startYear: 581, endYear: 618, peakYears: [589, 610],
    certainty: '信史纪年', color: '#f0d060',
    description: '杨坚代周建隋、589年灭陈重归一统，创三省六部与科举，开凿大运河；炀帝三征高句丽后天下大乱。年代依《隋书》纪年。',
    sources: ['Denis Twitchett (ed.), The Cambridge History of China, Vol. 3, Cambridge University Press, 1979']
  },
  {
    id: 'tang', name: '唐', region: '长安（今西安）', lat: 34.25, lng: 108.9,
    startYear: 618, endYear: 907, peakYears: [627, 755],
    certainty: '信史纪年', color: '#e8b93a',
    description: '李渊建唐都长安，贞观、开元为盛，设安西四镇、羁縻府州，律令、科举与唐诗、佛教宗派成熟；安史之乱后藩镇割据。年代依两《唐书》纪年。',
    sources: ["Mark Edward Lewis, China's Cosmopolitan Empire: The Tang Dynasty, Belknap Press of Harvard University Press, 2009"]
  },
  {
    id: 'five-dynasties', name: '五代十国', region: '开封（今河南开封）', lat: 34.8, lng: 114.31,
    startYear: 907, endYear: 979, peakYears: [923, 959],
    certainty: '信史纪年', color: '#5f9aa8',
    description: '后梁唐晋汉周五朝更替于中原，南方与河东并立十国；雕版印刷、词与山水画转折于此期。979年宋灭北汉收尾。年代依《旧五代史》《新五代史》纪年。',
    sources: ['Denis Twitchett & Paul Jakov Smith (eds.), The Cambridge History of China, Vol. 5 Part 1, Cambridge University Press, 2009']
  },
  {
    id: 'northern-song', name: '北宋', region: '开封（今河南开封）', lat: 34.8, lng: 114.31,
    startYear: 960, endYear: 1127, peakYears: [1000, 1100],
    certainty: '信史纪年', color: '#ecc94a',
    description: '赵匡胤定都开封，重文抑武、科举取士，活字印刷、火药、指南针与交子并出，市镇与海外贸易繁荣；1127年靖康之变。年代依《宋史》纪年。',
    sources: ['Dieter Kuhn, The Age of Confucian Rule, Belknap Press of Harvard University Press, 2009']
  },
  {
    id: 'southern-song', name: '南宋', region: '临安（今浙江杭州）', lat: 30.25, lng: 120.17,
    startYear: 1127, endYear: 1279, peakYears: [1138, 1200],
    certainty: '信史纪年', color: '#ecc94a',
    description: '赵构南渡定都临安，偏安东南百五十年；理学定型、市舶司与海上丝路兴盛，瓷器与刻本远销海外。1279年崖山败亡。年代依《宋史》纪年。',
    sources: ['Dieter Kuhn, The Age of Confucian Rule, Belknap Press of Harvard University Press, 2009']
  },
  {
    id: 'ming-nanjing', name: '明（南京）', region: '应天（今江苏南京）', lat: 32.06, lng: 118.8,
    startYear: 1368, endYear: 1421, peakYears: [1403, 1421],
    certainty: '信史纪年', color: '#c94f4f',
    description: '朱元璋称帝于应天，废丞相、设卫所，编黄册与鱼鳞图册；永乐修《永乐大典》、遣郑和下西洋。1421年正月初一迁都北京。年代依《明史》纪年。',
    sources: ['Frederick W. Mote, Imperial China 900-1800, Harvard University Press, 1999']
  },
  {
    id: 'ming-beijing', name: '明（北京）', region: '北京（今北京紫禁城）', lat: 39.9, lng: 116.4,
    startYear: 1421, endYear: 1644, peakYears: [1421, 1435],
    certainty: '信史纪年', color: '#c94f4f',
    description: '永乐迁都北京，营建紫禁城与天坛，内阁与宦官并立；中后期白银货币化、市镇与通俗文学繁荣，1644年李自成破京。年代依《明史》纪年。',
    sources: ['Frederick W. Mote, Imperial China 900-1800, Harvard University Press, 1999']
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
console.log(list.map((c) => `${c.startYear}\t${c.endYear}\t${c.name}`).join('\n'));
