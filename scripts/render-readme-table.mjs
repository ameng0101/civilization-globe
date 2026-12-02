import fs from 'node:fs';

const list = JSON.parse(fs.readFileSync('public/data/civilizations.json', 'utf8'));
const y = (v) => (v < 0 ? `前 ${-v}` : `公元 ${v}`);
const range = (c) => {
  const a = y(c.startYear);
  const b = y(c.endYear);
  return a.startsWith('公元') === b.startsWith('公元') ? `${a}—${b.replace('公元 ', '')}` : `${a}—${b}`;
};
const rows = list
  .map((c) => `| ${c.name} | ${c.continent || '—'} | ${range(c)} | ${c.certainty} | ${c.sources.join('；')} |`)
  .join('\n');

const section = `## 文明条目（${list.length} 条）

按起始年排序：

| 文明 | 时间范围 | 可信度 | 来源 |
|---|---|---|---|
${rows}

中国段自黄帝起至明（北京）止共 20 条，逐朝拆分并细分到都城遗址（有熊/新郑、陶寺/襄汾、二里头/偃师、殷/安阳、镐京、洛邑王城、咸阳、长安、洛阳、建康、大兴、临安、应天、紫禁城）；589 年、280 年、1127 年、1421 年等改朝换代年两条并存，为纪年双计口径。外国条目由 Hermes 供数、豆包外部核查来源后合并（Fine 误记与波斯误引已在 merge-batch 更正中修正）。

`;

const readme = fs.readFileSync('README.md', 'utf8');
const start = readme.indexOf('## 文明条目');
const end = readme.indexOf('## 背景音乐');
if (start < 0 || end < 0) throw new Error('section not found');
fs.writeFileSync('README.md', readme.slice(0, start) + section + readme.slice(end), 'utf8');
console.log('README rows:', list.length);
