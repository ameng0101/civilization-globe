import { readFileSync, writeFileSync } from 'node:fs';

const target = 'F:/AI-deepseek/3D地球文明发展史/civilization-globe/public/data/civilizations.json';
const batchFile = 'F:/AI-Hermes/knowledge-base/civilization-globe/civ-batch-20261129.json';

const cur = JSON.parse(readFileSync(target, 'utf8'));
const batch = JSON.parse(readFileSync(batchFile, 'utf8'));

// 来源更正：Hermes 原写 M. I. Finley / Harvard 1980，经查证实为 John V. A. Fine, Jr. 1983；
// 波斯条目原引 Tarn（巴克特里亚专著，与阿契美尼德断代无关），改用 Briant 2002（已核实）。
const fixes = {
  greece: ['John V. A. Fine, Jr., The Ancient Greeks: A Critical History, Harvard University Press (Belknap), 1983'],
  'persia-achemenid': ['Pierre Briant, From Cyrus to Alexander: A History of the Persian Empire, Eisenbrauns, 2002'],
};

const added = [];
for (const rec of batch) {
  if (cur.some((c) => c.id === rec.id)) { console.log(`skip duplicate: ${rec.id}`); continue; }
  const out = { ...rec };
  if (fixes[rec.id]) { out.sources = fixes[rec.id]; console.log(`source fixed: ${rec.id}`); }
  added.push(out);
}

const merged = [...cur, ...added];
writeFileSync(target, JSON.stringify(merged, null, 2) + '\n', 'utf8');
console.log(`merged: ${cur.length} -> ${merged.length}`);
