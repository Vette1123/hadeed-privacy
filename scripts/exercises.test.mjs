// node --test scripts/exercises.test.mjs
// The library is 1,274 pages from one data file, so a mistake is never on one page only.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildAll, DATA, exerciseKeys, GROUPS, instead } from './build-exercises.mjs';
import { countAr, GEAR, gymAr, MUSCLES } from './exercise-words.mjs';
import { repo } from './site-pages.mjs';

const files = buildAll();
const home = GROUPS.find((g) => g.slug === 'home').list;

test('every exercise has its words in both languages, its drawing and its still', () => {
  for (const e of DATA.exercises) {
    assert.equal(e.steps.ar.length, e.steps.en.length, `${e.slug}: steps`);
    assert.ok(/[؀-ۿ]/.test(e.name.ar), `${e.slug}: Arabic name is not Arabic`);
    for (const f of [`${e.art}.svg`, `t/${e.art}.webp`]) assert.ok(fs.existsSync(path.join(repo, 'go-img/exercises', f)), `${e.slug}: ${f}`);
    assert.ok(MUSCLES[e.primary] && e.secondary.every((m) => MUSCLES[m]), `${e.slug}: muscle with no words`);
    assert.equal(DATA.tips[e.tips].ar.length, DATA.tips[e.tips].en.length);
  }
});

test('no two pages share an address, group or exercise', () => {
  const keys = exerciseKeys();
  assert.equal(new Set(keys).size, keys.length);
  assert.equal(files.size, 2 * (keys.length + 1));
});

test('the hub links every exercise, so none is an orphan', () => {
  for (const [hub, root] of [['exercises/index.html', '/exercises/'], ['exercises/en/index.html', '/exercises/en/']]) {
    const html = files.get(hub);
    for (const e of DATA.exercises) assert.ok(html.includes(`${root}${e.slug}"`), `${hub}: ${e.slug}`);
    for (const g of GROUPS.filter((x) => x.kind !== 'cross')) assert.ok(html.includes(`${root}${g.slug}"`), `${hub}: ${g.slug}`);
  }
});

test('every exercise offers at least four others for the same muscle, never itself', () => {
  for (const e of DATA.exercises) {
    const list = instead(e);
    assert.ok(list.length >= 4, `${e.slug}: ${list.length}`);
    assert.ok(list.every((o) => o.primary === e.primary && o.id !== e.id), e.slug);
    assert.equal(new Set(list).size, list.length, `${e.slug}: one twice`);
  }
});

test('"no equipment" pages list nothing that asks for some', () => {
  assert.ok(home.length > 60);
  for (const e of home) assert.doesNotMatch(`${e.name.en} ${e.steps.en.join(' ')}`, /\b(pull-up bar|bench|dumbbell|barbell|rings|box|chair)\b/i, e.slug);
  for (const s of ['pull-up', 'chest-dip', 'box-jump', 'dead-hang', 'outdoor-run']) assert.ok(!home.some((e) => e.slug === s), s);
});

test('every page credits the drawings: CC BY-SA asks for it', () => {
  for (const [f, html] of files) assert.ok(html.includes('creativecommons.org/licenses/by-sa/4.0/'), f);
});

test('Arabic counts agree with their noun', () => {
  assert.equal(countAr(2), 'تمرينان');
  assert.equal(countAr(8), '8 تمارين');
  assert.equal(countAr(53), '53 تمرينًا');
  assert.equal(countAr(100), '100 تمرين');
  assert.equal(countAr(110), '110 تمارين');
});

test('gym names: the word people type, never one the name already has', () => {
  assert.deepEqual(gymAr('Barbell Bench Press', 'ضغط البنش بالبار'), ['بنش برس']);
  assert.deepEqual(gymAr('Cable Pulldown', 'سحب علوي بالكابل'), ['لات بول داون', 'سحب ظهر']);
  assert.deepEqual(gymAr('Plank', 'بلانك'), []);
});

test('group words exist for every muscle and tool, in both languages', () => {
  for (const g of [...Object.values(MUSCLES), ...Object.values(GEAR)]) for (const l of ['ar', 'en']) assert.ok(g[l].label && g[l].intro.length > 80);
});
