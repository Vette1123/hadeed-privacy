// node --test scripts/ramadan-page.test.mjs
// The Ramadan week is the 3 day full body plan with fewer sets: these hold the page's tables and app link to it.
import test from 'node:test';
import assert from 'node:assert/strict';
import zlib from 'node:zlib';
import { DATA } from './build-exercises.mjs';
import { mainWords } from './features.test.mjs';
import { planPages } from './plan-pages.mjs';
import { DAYS, WEEKS } from './plan-data.mjs';
import { PLAN_UI } from './plan-words.mjs';
import { RAMADAN, WORDS } from './ramadan-page.mjs';

const pages = planPages();
const base = WEEKS.find((p) => p.slug === '3-day-full-body-workout');
const keys = [...new Set(Object.values(base.week))];
const fileOf = (lang) => (lang === 'ar' ? `features/${RAMADAN}.html` : `features/en/${RAMADAN}.html`);
const slugOf = (id) => DATA.exercises.find((e) => e.id === id).slug;

test('each day table lists the 3 day plan\'s exercises, linked, with 2 sets', () => {
  for (const lang of ['ar', 'en']) {
    const html = pages.get(fileOf(lang));
    for (const [i, key] of keys.entries()) {
      const table = html.match(new RegExp(`id="day-${i + 1}">[\\s\\S]*?<tbody>([\\s\\S]*?)</tbody>`))[1];
      const rows = [...table.matchAll(/href="[^"]*\/exercises\/(?:en\/)?([\w-]+)">[^<]*<\/a><\/th><td>([^<]*)<\/td>/g)];
      assert.deepEqual(rows.map((r) => r[1]), DAYS[key].moves.map((m) => slugOf(m.id)), `${lang} ${key}`);
      assert.deepEqual(rows.map((r) => r[2]), DAYS[key].moves.map((m) => PLAN_UI[lang].dose({ ...m, sets: 2 }).split('\n')[0]), `${lang} ${key}`);
    }
  }
});

test('the set counts the page states are the plan\'s', () => {
  const total = (sets) => Object.values(base.week).flatMap((k) => DAYS[k].moves).reduce((n, m) => n + sets(m), 0);
  for (const lang of ['ar', 'en']) assert.ok(pages.get(fileOf(lang)).includes(WORDS[lang].from(total(() => 2), total((m) => m.sets))), lang);
});

test('the app link adds the same cut week', () => {
  for (const lang of ['ar', 'en']) {
    const packed = pages.get(fileOf(lang)).match(/href="hadeed:\/\/routine\/1([\w-]+)"/)[1];
    const { routines } = JSON.parse(zlib.inflateSync(Buffer.from(packed, 'base64url')));
    assert.deepEqual(routines.map((r) => r.exercises.map((e) => [e.id, e.sets, e.plan.length])), keys.map((k) => DAYS[k].moves.map((m) => [m.id, 2, 2])), lang);
    assert.ok(packed.length + 'hadeed://routine/1'.length <= 8000, 'the app refuses a longer link');
  }
});

test('the title fits, leads with the year, and the page has real text', () => {
  for (const lang of ['ar', 'en']) {
    const { title, description } = WORDS[lang];
    assert.ok([...title].length <= 60 && title.includes('2027'), title);
    assert.ok(description.length >= 110 && description.length <= 160, `description ${description.length}`);
    assert.ok(mainWords(pages.get(fileOf(lang))) >= { en: 700, ar: 550 }[lang], `${lang}: ${mainWords(pages.get(fileOf(lang)))} words`);
  }
});

test('the pages that should lead here do', () => {
  for (const slug of ['workout-plans', '3-day-full-body-workout']) assert.ok(pages.get(`features/en/${slug}.html`).includes(`/features/en/${RAMADAN}"`), slug);
});
