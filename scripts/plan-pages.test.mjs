// node --test scripts/plan-pages.test.mjs
// The plans come from the app, the words around them from here: these hold the words to the plans.
import test from 'node:test';
import assert from 'node:assert/strict';
import zlib from 'node:zlib';
import { mainWords } from './features.test.mjs';
import { planFacts, planPages, planSlugs } from './plan-pages.mjs';
import { DAYS, plansWith, WEEKS } from './plan-data.mjs';
import { PLAN_UI, PLANS } from './plan-words.mjs';

const pages = planPages();
const plan = (slug) => WEEKS.find((p) => p.slug === slug);
const fileOf = (lang, slug) => (lang === 'ar' ? `features/${slug}.html` : `features/en/${slug}.html`);

test('the app\'s plans and the words written for them are the same list', () => {
  assert.deepEqual(WEEKS.map((p) => p.slug), Object.keys(PLANS));
  assert.equal(pages.size, planSlugs().length * 2);
});

test('titles and descriptions fit a search result, and every page has real text', () => {
  for (const lang of ['ar', 'en']) {
    const heads = [...Object.values(PLANS).map((p) => p[lang]), { title: PLAN_UI[lang].hubTitle, description: PLAN_UI[lang].hubDescription }];
    for (const c of heads) {
      assert.ok([...c.title].length <= 60, `${c.title}: ${[...c.title].length}`);
      assert.ok(c.description.length >= 110 && c.description.length <= 160, `${c.title}: description ${c.description.length}`);
    }
    for (const p of WEEKS) {
      const words = mainWords(pages.get(fileOf(lang, p.slug)));
      assert.ok(words >= { en: 700, ar: 550 }[lang], `${lang} ${p.slug}: ${words} words`);
    }
  }
});

test('a plan named for its days has that many', () => {
  for (const p of WEEKS) {
    const named = p.slug.match(/^(\d)-day/)?.[1];
    if (named) assert.equal(Object.keys(p.week).length, +named, p.slug);
  }
});

// The pages name these muscles, and say of the 5 day plan that the calves have one day.
test('the muscles a page says are trained twice a week are', () => {
  for (const slug of ['4-day-upper-lower-split', '5-day-workout-split', '6-day-push-pull-legs']) {
    const days = new Map(planFacts(plan(slug)).muscles.map((m) => [m.muscle, m.days]));
    for (const m of ['chest', 'back', 'shoulders', 'biceps', 'triceps', 'quads', 'hamstrings']) assert.ok(days.get(m) >= 2, `${slug}: ${m} on ${days.get(m)} days`);
  }
  const five = planFacts(plan('5-day-workout-split')).muscles;
  assert.equal(five.find((m) => m.muscle === 'calves').days, 1);
  for (const p of WEEKS) for (const c of [PLANS[p.slug].en, PLANS[p.slug].ar]) assert.doesNotMatch(JSON.stringify({ ...c, faq: c.faq.map(([, a]) => a) }), /each muscle twice|every muscle twice|كل عضلة مرتين/, p.slug);
});

test('the home plans ask for nothing they do not name', () => {
  assert.deepEqual(planFacts(plan('home-workout-plan-no-equipment')).gear, []);
  assert.deepEqual(planFacts(plan('dumbbell-workout-plan')).gear, ['Dumbbell']);
  assert.deepEqual(planFacts(plan('resistance-band-workout-plan')).gear, ['Band']);
});

test('every exercise and every set of a day is on its page', () => {
  for (const p of WEEKS) {
    const html = pages.get(fileOf('en', p.slug));
    const keys = [...new Set(Object.values(p.week))];
    const moves = keys.flatMap((k) => DAYS[k].moves);
    for (const m of moves) assert.ok(html.includes(PLAN_UI.en.dose(m)), `${p.slug}: ${PLAN_UI.en.dose(m)}`);
    const main = html.slice(html.indexOf('id="day-1"'), html.indexOf(PLAN_UI.en.setsH));
    assert.equal(main.match(/<li><a href="[^"]*\/exercises\/en\//g).length, moves.length, p.slug);
    for (const m of moves) assert.ok(plansWith(m.id).includes(p));
  }
});

// The app reads `hadeed://routine/1<zlib, base64url>` (lib/services/plan_link.dart there).
test('the app link holds the plan the page shows, named in the page\'s language', () => {
  for (const p of WEEKS) for (const lang of ['ar', 'en']) {
    const packed = p.link[lang].match(/^hadeed:\/\/routine\/1([\w-]+)$/)[1];
    const { routines } = JSON.parse(zlib.inflateSync(Buffer.from(packed, 'base64url')));
    const keys = [...new Set(Object.values(p.week))];
    assert.deepEqual(routines.map((r) => r.name).sort(), keys.map((k) => DAYS[k].name[lang]).sort(), `${p.slug} ${lang}`);
    for (const r of routines) {
      const key = keys.find((k) => DAYS[k].name[lang] === r.name);
      assert.deepEqual(r.days, Object.entries(p.week).filter(([, k]) => k === key).map(([d]) => +d), `${p.slug} ${key}: days`);
      assert.deepEqual(r.exercises.map((e) => [e.id, e.sets]), DAYS[key].moves.map((m) => [m.id, m.sets]), `${p.slug} ${key}`);
    }
    assert.ok(pages.get(fileOf(lang, p.slug)).includes(p.link[lang]));
  }
});

test('Arabic counts are written the Arabic way', () => {
  const t = PLAN_UI.ar;
  assert.equal(t.dose({ sets: 2, reps: 12, rest: 60 }), 'مجموعتان × 12\u00a0تكرارًا\nراحة 60\u00a0ثانية');
  assert.equal(t.dose({ sets: 3, reps: 8, to: 12, rest: 120 }), '3\u00a0مجموعات × من 8\u00a0إلى 12\u00a0تكرارًا\nراحة دقيقتان');
  assert.equal(t.dose({ sets: 3, sec: 30, rest: 180 }), '3\u00a0مجموعات × 30\u00a0ثانية\nراحة 3\u00a0دقائق');
});
