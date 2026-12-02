import fs from 'node:fs';

const path = 'public/data/civilizations.json';
const list = JSON.parse(fs.readFileSync(path, 'utf8'));

const add = [
  {
    id: 'minoan',
    name: '米诺斯',
    region: '克里特岛（克诺索斯）',
    lat: 35.3,
    lng: 25.16,
    startYear: -2700,
    endYear: -1450,
    peakYears: [-1900, -1450],
    certainty: '考古测年',
    color: '#cf7bb5',
    description: '爱琴海最早的宫殿文明，克诺索斯、费斯托斯等宫殿以迷宫式布局与壁画、线形文字A为标志；海上贸易通达埃及与黎凡特。约前1450年宫殿遭毁，此后由迈锡尼人主导。年代依考古层位与碳十四测年。',
    sources: [
      'J. Lesley Fitton, Minoans, British Museum Press, 2002'
    ]
  },
  {
    id: 'maurya',
    name: '孔雀王朝',
    region: '印度次大陆北部（华氏城）',
    lat: 25.61,
    lng: 85.14,
    startYear: -322,
    endYear: -185,
    peakYears: [-268, -232],
    certainty: '信史纪年',
    color: '#e0793f',
    description: '旃陀罗笈多·孔雀于前322年前后推翻难陀王朝立国，阿育王时期疆域覆盖次大陆大部，以石柱敕令推行“达摩”治理并弘传佛教。前185年为巽伽王朝取代。年代依佛典、往世书与阿育王铭文互证。',
    sources: [
      'Romila Thapar, Asoka and the Decline of the Mauryas, 3rd ed., Oxford University Press, 2012'
    ]
  },
  {
    id: 'scythia',
    name: '斯基泰',
    region: '黑海北岸至中亚草原（第聂伯河下游）',
    lat: 47.3,
    lng: 34.2,
    startYear: -800,
    endYear: -200,
    peakYears: [-650, -450],
    certainty: '考古测年',
    color: '#6b8fb5',
    description: '欧亚草原的游牧集团，以骑射、库尔干墓葬与“斯基泰三要素”（兵器、马具、动物纹金饰）著称；前7世纪起与黑海希腊殖民城邦、波斯、中原均有接触。前3世纪渐被萨尔马提亚人取代。年代依墓葬与考古学文化分期推定。',
    sources: [
      'Barry Cunliffe, The Scythians: Nomad Warriors of the Steppe, Oxford University Press, 2019'
    ]
  },
  {
    id: 'angkor',
    name: '吴哥（高棉帝国）',
    region: '洞里萨湖平原（吴哥）',
    lat: 13.41,
    lng: 103.87,
    startYear: 802,
    endYear: 1431,
    peakYears: [1113, 1180],
    certainty: '信史纪年',
    color: '#7fb069',
    description: '阇耶跋摩二世于802年建国，以吴哥为都，依托水利系统支撑庞大人口；苏利耶跋摩二世建吴哥窟，阇耶跋摩七世建吴哥通王城与巴戎寺。1431年暹罗攻陷吴哥，都城南迁。年代依碑铭与《柬埔寨编年》互证。',
    sources: [
      'Charles Higham, The Civilization of Angkor, University of California Press, 2001'
    ]
  },
  {
    id: 'abbasid',
    name: '阿拔斯哈里发',
    region: '两河流域（巴格达）',
    lat: 33.31,
    lng: 44.36,
    startYear: 750,
    endYear: 1258,
    peakYears: [786, 833],
    certainty: '信史纪年',
    color: '#b5651d',
    description: '750年推翻倭马亚王朝，762年曼苏尔建巴格达圆城；哈伦·拉希德与马蒙时期设“智慧宫”翻译希腊波斯典籍，形成横跨欧亚非的贸易与学术网络。1258年蒙古军陷巴格达，哈里发制度实亡。年代依阿拉伯史家纪年。',
    sources: [
      'Hugh Kennedy, The Prophet and the Age of the Caliphates, 4th ed., Routledge, 2022'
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
