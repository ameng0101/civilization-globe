// 按数据重排 README 的文明条目表，保证条数与排序与 civilizations.json 一致
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const data = JSON.parse(readFileSync(resolve(root, 'public', 'data', 'civilizations.json'), 'utf8'));
const readmePath = resolve(root, 'README.md');
const md = readFileSync(readmePath, 'utf8').split(/\r?\n/);

const fmt = (y) => (y < 0 ? `前 ${Math.abs(y)}` : `公元 ${y}`);

const rows = data
  .slice()
  .sort((a, b) => a.startYear - b.startYear || a.endYear - b.endYear)
  .map((c) => {
    const range = c.startYear < 0 && c.endYear < 0
      ? `前 ${Math.abs(c.startYear)}—前 ${Math.abs(c.endYear)}`
      : c.startYear < 0
        ? `前 ${Math.abs(c.startYear)}—${c.endYear < 0 ? `前 ${Math.abs(c.endYear)}` : `公元 ${c.endYear}`}`
        : `公元 ${c.startYear}—${c.endYear}`;
    return `| ${c.name} | ${c.continent} | ${range} | ${c.certainty} | ${c.sources.join('；')} |`;
  });

const headerIdx = md.findIndex((l) => l.startsWith('| 文明 | 大洲 | 时间范围'));
if (headerIdx < 0) throw new Error('未找到表头');
let endIdx = headerIdx + 2;
while (endIdx < md.length && md[endIdx].startsWith('|')) endIdx++;

const next = [...md.slice(0, headerIdx + 2), ...rows, ...md.slice(endIdx)];
writeFileSync(readmePath, next.join('\r\n'), 'utf8');
console.log(`rows=${rows.length}`);
