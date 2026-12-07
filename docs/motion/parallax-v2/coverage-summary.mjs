import { readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const data = JSON.parse(await readFile(new URL('../../../coverage/coverage-final.json', import.meta.url), 'utf8'));
const metric = hits => {
  const total = hits.length;
  const covered = hits.filter(hit => hit > 0).length;
  return { total, covered, skipped: 0, pct: total ? Math.floor(10000 * covered / total) / 100 : 100 };
};
const feature = file => /\/src\/website\/raw-form-v2\//.test(file) || /\/src\/main\.tsx$/.test(file);
const runtime = file => feature(file) || /\/src\/components\/(Button\/Button|Tabs\/Tabs)\.tsx$/.test(file);
const group = predicate => {
  const files = Object.keys(data).filter(predicate);
  const statements = [], functions = [], branches = [], lines = [];
  for (const file of files) {
    const coverage = data[file];
    statements.push(...Object.values(coverage.s));
    functions.push(...Object.values(coverage.f));
    branches.push(...Object.values(coverage.b).flat());
    const lineHits = new Map();
    for (const [id, location] of Object.entries(coverage.statementMap)) {
      const line = location.start.line;
      lineHits.set(line, Math.max(lineHits.get(line) || 0, coverage.s[id]));
    }
    lines.push(...lineHits.values());
  }
  return { files: files.map(file => file.slice(file.lastIndexOf('/src/') + 1)), summary: { statements: metric(statements), branches: metric(branches), functions: metric(functions), lines: metric(lines) } };
};
const result = {
  date: new Date().toISOString(),
  repository: group(() => true),
  productionFeatureAndEntries: group(feature),
  productionIncludingSharedButtonAndTabs: group(runtime),
  note: 'One all-project coverage run; nothing excluded for these summaries. The root production entry, V2 preview entry, monochrome archive mount and historical exploration mounts remain included, even when unexecuted by stories. Browser verification is reported separately and is not added to instrumented coverage.',
};
// Clover reports executable lines as statements; verify aggregation against the runner's own report.
const clover = await readFile(new URL('../../../coverage/clover.xml', import.meta.url), 'utf8');
const totals = clover.match(/<metrics statements="(\d+)" coveredstatements="(\d+)"/);
assert.equal(result.repository.summary.lines.total, Number(totals[1]));
assert.equal(result.repository.summary.lines.covered, Number(totals[2]));
assert.ok(result.productionFeatureAndEntries.files.includes('src/website/raw-form-v2/main.tsx'));
await writeFile(new URL('coverage-summary.json', import.meta.url), `${JSON.stringify(result, null, 2)}\n`);
for (const [name, value] of Object.entries(result)) {
  if (value?.summary) console.log(name, JSON.stringify(value.summary));
}
