// 数据校验：字段完整性、枚举、范围、唯一性
// 用法：node scripts/validate-data.mjs [文件路径]
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const target = resolve(__dirname, '..', 'public', 'data', 'civilizations.json');
const file = process.argv[2] ? resolve(process.cwd(), process.argv[2]) : target;

const CERTAINTY = ['考古测年', '信史纪年', '传说估算'];
const CONTINENT = ['中国', '亚洲', '欧洲', '非洲', '美洲'];
const REQUIRED = ['id', 'name', 'region', 'lat', 'lng', 'startYear', 'endYear', 'certainty', 'color', 'description', 'sources'];

const errors = [];
const warnings = [];

let data;
try {
  data = JSON.parse(readFileSync(file, 'utf8'));
} catch (e) {
  console.error(`✗ JSON 解析失败：${e.message}`);
  process.exit(1);
}

if (!Array.isArray(data)) {
  console.error('✗ 顶层必须是数组');
  process.exit(1);
}

const seen = new Set();

data.forEach((c, i) => {
  const at = `第 ${i + 1} 条(${c.id ?? '无 id'})`;

  for (const k of REQUIRED) {
    if (c[k] === undefined || c[k] === null || c[k] === '') errors.push(`${at} 缺字段 ${k}`);
  }

  if (c.id) {
    if (seen.has(c.id)) errors.push(`${at} id 重复`);
    seen.add(c.id);
    if (!/^[a-z0-9-]+$/.test(c.id)) warnings.push(`${at} id 建议只用小写字母数字与连字符`);
  }

  if (typeof c.lat !== 'number' || c.lat < -90 || c.lat > 90) errors.push(`${at} lat 越界`);
  if (typeof c.lng !== 'number' || c.lng < -180 || c.lng > 180) errors.push(`${at} lng 越界`);

  for (const k of ['startYear', 'endYear']) {
    if (!Number.isInteger(c[k])) errors.push(`${at} ${k} 必须是整数`);
  }
  if (Number.isInteger(c.startYear) && Number.isInteger(c.endYear) && c.startYear >= c.endYear) {
    errors.push(`${at} startYear 必须小于 endYear`);
  }

  if (!CERTAINTY.includes(c.certainty)) errors.push(`${at} certainty 不在枚举内：${c.certainty}`);

  if (c.continent === undefined) warnings.push(`${at} 缺 continent，合并前需补大洲分组`);
  else if (!CONTINENT.includes(c.continent)) errors.push(`${at} continent 不在枚举内：${c.continent}`);

  if (c.peakYears !== undefined) {
    if (!Array.isArray(c.peakYears) || c.peakYears.length !== 2) errors.push(`${at} peakYears 必须是 [起, 止]`);
    else {
      const [a, b] = c.peakYears;
      if (!Number.isInteger(a) || !Number.isInteger(b) || a > b) errors.push(`${at} peakYears 数值非法`);
      if (a < c.startYear || b > c.endYear) errors.push(`${at} peakYears 超出主时间范围`);
    }
  }

  if (c.color && !/^#[0-9a-fA-F]{6}$/.test(c.color)) errors.push(`${at} color 必须是 #RRGGBB`);

  if (!Array.isArray(c.sources) || c.sources.length === 0) errors.push(`${at} sources 至少一条`);
  else {
    const blank = c.sources.filter((s) => typeof s !== 'string' || s.trim().length < 4);
    if (blank.length) errors.push(`${at} sources 存在空值或过短条目`);
    const unverified = c.sources.filter((s) => s.includes('未核实'));
    if (unverified.length) warnings.push(`${at} 含「未核实」来源 ${unverified.length} 条，发布前需人工确认`);
  }

  if (typeof c.description === 'string' && c.description.length > 120) {
    warnings.push(`${at} description 超过 120 字`);
  }
  if (typeof c.description === 'string' && /可能|大概|建议以实际为准/.test(c.description)) {
    errors.push(`${at} description 含模糊表述`);
  }
});

console.log(`文件：${file}`);
console.log(`记录数：${data.length}`);
if (warnings.length) {
  console.log(`\n警告 ${warnings.length} 条：`);
  warnings.forEach((w) => console.log(`  ! ${w}`));
}
if (errors.length) {
  console.log(`\n错误 ${errors.length} 条：`);
  errors.forEach((e) => console.log(`  ✗ ${e}`));
  process.exit(1);
}
console.log('\n✓ 校验通过');
