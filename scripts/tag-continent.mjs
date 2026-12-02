import fs from 'node:fs';

const path = 'public/data/civilizations.json';
const list = JSON.parse(fs.readFileSync(path, 'utf8'));

// 按地理与少量特例归类大洲：中国境内遗址单列，其余按经纬度落洲
function classify(c) {
  if (c.name.includes('匈奴')) return '亚洲';
  if (c.name.includes('斯基泰')) return '欧洲';
  if (c.name.includes('迦太基')) return '非洲';
  if (c.lat >= 18 && c.lat <= 46 && c.lng >= 97 && c.lng <= 127) return '中国';
  if (c.lng >= -12 && c.lng <= 32 && c.lat >= 34) return '欧洲';
  if (c.lng >= -25 && c.lng <= 40 && c.lat <= 33) return '非洲';
  if (c.lng < -25) return '美洲';
  return '亚洲';
}

for (const c of list) c.continent = classify(c);
fs.writeFileSync(path, JSON.stringify(list, null, 2) + '\n', 'utf8');

const tally = {};
list.forEach((c) => (tally[c.continent] = (tally[c.continent] || 0) + 1));
console.log('total:', list.length, JSON.stringify(tally));
