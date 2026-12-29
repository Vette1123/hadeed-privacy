// node --test scripts/exercises.test.mjs
// The library is a thousand pages from one data file, so a mistake is never on one page only.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { buildAll, DATA, exerciseKeys, GROUPS, instead, orphans, shownInstead } from './build-exercises.mjs';
import { countAr, GEAR, gymAr, MUSCLES } from './exercise-words.mjs';
import { repo } from './site-pages.mjs';

const files = buildAll();
const cache = new Map();
/** The movements in one file of the figure's. */
const moves = (base) => {
  if (!cache.has(base)) cache.set(base, JSON.parse(fs.readFileSync(path.join(repo, `go-img/exercises/3d/m/${base}.json`), 'utf8')));
  return cache.get(base);
};
const home = GROUPS.find((g) => g.slug === 'home').list;

test('every exercise has its words in both languages, its picture, its small one and its movement', () => {
  for (const e of DATA.exercises) {
    assert.equal(e.steps.ar.length, e.steps.en.length, `${e.slug}: steps`);
    assert.ok(/[؀-ۿ]/.test(e.name.ar), `${e.slug}: Arabic name is not Arabic`);
    for (const f of [`${e.slug}.webp`, `s/${e.slug}.webp`, `3d/m/${e.move.split('@')[0]}.json`]) assert.ok(fs.existsSync(path.join(repo, 'go-img/exercises', f)), `${e.slug}: ${f}`);
    assert.ok(e.move in moves(e.move.split('@')[0]), `${e.slug}: no ${e.move}`);
    assert.ok(MUSCLES[e.primary] && e.secondary.every((m) => MUSCLES[m]), `${e.slug}: muscle with no words`);
    assert.equal(DATA.tips[e.tips].ar.length, DATA.tips[e.tips].en.length);
  }
});

test('no two pages share an address, group or exercise', () => {
  const keys = exerciseKeys();
  assert.equal(new Set(keys).size, keys.length);
  assert.equal(files.size, 2 * (keys.length + 1) + 2, 'and a search file for each language');
});

// 29 Dec 2026: the names on disk came with "\\" on Windows, so a build there deleted all 1,024 pages.
test('a build drops the page of a removed exercise and no other', () => {
  assert.deepEqual(orphans(files), []);
  const [slug] = exerciseKeys();
  const without = new Map([...files].filter(([f]) => f !== `exercises/en/${slug}.html`));
  assert.deepEqual(orphans(without), [`exercises/en/${slug}.html`]);
});

test('the hub links every muscle, and the muscle every exercise, so none is an orphan', () => {
  for (const [hub, root] of [['exercises/index.html', '/exercises/'], ['exercises/en/index.html', '/exercises/en/']]) {
    const html = files.get(hub);
    assert.ok(html.length < 200_000, `${hub}: ${html.length}, a phone waits for it`);
    for (const e of DATA.exercises) assert.ok(files.get(hub.replace('index', e.primary)).includes(`${root}${e.slug}"`), `${hub}: ${e.slug}`);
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
  for (const e of home) assert.doesNotMatch(`${e.name.en} ${e.steps.en.join(' ')}`, /\b(pull-up bar|bench|dumbbell|barbell|rings|box|chair|door|doorway|parallettes)\b/i, e.slug);
  for (const s of ['pull-up', 'chest-dip', 'box-jump', 'dead-hang', 'outdoor-run', 'doorway-row', 'l-sit-hold']) assert.ok(!home.some((e) => e.slug === s), s);
});

// A review on 29 Dec 2026 found a power clean drawn as a deadlift. Every move has its own figure since;
// the ones that share it with a close variant say so.
test('a page whose figure shows another move names that move', () => {
  const shared = Map.groupBy(DATA.exercises, (e) => e.move);
  for (const [move, list] of shared) assert.ok(list.filter((e) => !shownInstead(e)).length <= 1, `${move}: two owners`);
  const of = (slug) => DATA.exercises.find((e) => e.slug === slug).move;
  assert.equal(of('power-clean'), 'clean@barbell');
  assert.equal(of('squat-jerk'), 'jerk@squat');
  const html = files.get('exercises/en/barbell-high-bar-squat.html');
  assert.match(html, /<figcaption>The figure shows the <a href="[^"]*\/barbell-full-squat">Barbell Full Squat<\/a>/);
  assert.match(html, /alt="Barbell Full Squat: a 3D figure/);
  assert.ok(!files.get('exercises/en/barbell-full-squat.html').includes('<figcaption>'));
});

// The viewer needs all of it: without the words its button has no name, without the movement nothing moves.
test('every exercise page has a figure that can move, be stopped and be turned', () => {
  for (const e of DATA.exercises)
    for (const f of [`exercises/${e.slug}.html`, `exercises/en/${e.slug}.html`]) {
      const stage = files.get(f).match(/<div class="stage" data-figure data-pause="[^"]+" data-play="[^"]+" data-hint="[^"]+"><img src="([^"]+)"[^>]* data-move="([^"]+)"/);
      assert.ok(stage, f);
      assert.ok(stage[1].endsWith(`exercises/${e.slug}.webp`), f);
      assert.equal(stage[2], `${e.move}|${e.primary}|${e.secondary.join(',')}`, f);
    }
  assert.ok(fs.statSync(path.join(repo, 'go-img/exercises/3d/figure.js')).size < 200_000);
});

test('no move says bodyweight and then asks for a weight', () => {
  for (const e of DATA.exercises.filter((x) => x.equipment === 'Bodyweight'))
    assert.doesNotMatch(e.steps.en.join(' '), /\b(dumbbell|barbell|kettlebell)s?\b/i, e.slug);
});

// The site keeps these files a day: a page with an old version would run an old viewer on new data.
test('every page that loads the figure asks for the version that is there', () => {
  const dir = path.join(repo, 'go-img/exercises/3d'), hash = createHash('sha256');
  for (const f of ['figure.js', 'body.json', ...fs.readdirSync(path.join(dir, 'm')).sort().map((m) => `m/${m}`)]) hash.update(fs.readFileSync(path.join(dir, f)));
  const version = hash.digest('hex').slice(0, 8);
  let pages = 0;
  for (const folder of ['.', 'features', 'features/en', 'exercises', 'exercises/en'])
    for (const f of fs.readdirSync(path.join(repo, folder)).filter((n) => n.endsWith('.html'))) {
      for (const [, v] of fs.readFileSync(path.join(repo, folder, f), 'utf8').matchAll(/3d\/figure\.js(?:\?v=(\w*))?'/g)) {
        assert.equal(v, version, `${folder}/${f}: build it again`);
        pages++;
      }
    }
  assert.ok(pages > 1000);
});

test('a group page shows a figure of its own, and search results can move', () => {
  for (const [f, html] of files) {
    if (!/<ul class="cards pics">/.test(html) || /data-how|<ol/.test(html)) continue;
    assert.doesNotMatch(html, /<figcaption>/, f);
  }
  const squat = JSON.parse(files.get('go-img/exercises/find.en.json')).moves.find(([slug]) => slug === 'barbell-full-squat');
  assert.match(squat[3], /^squat\|/);
  assert.match(fs.readFileSync(path.join(repo, 'partials/find.js'), 'utf8'), /dataset\.move = e\.move/);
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
  // A name that only holds another move's word gets no gym name.
  for (const n of ['Side Plank Hip Dip', 'Lever Seated Squat Calf Raise on Leg Press Machine', 'Barbell Rear Delt Row', 'Wall Handstand Push Up'])
    assert.deepEqual(gymAr(n, ''), [], n);
  assert.deepEqual(gymAr('Dumbbell Rear Lateral Raise', ''), ['رير دلت فلاي', 'كتف خلفي']);
  assert.deepEqual(gymAr('Chest Dip on Dip Pull-up Cage', ''), ['ديبس', 'متوازي']);
});

test('group words exist for every muscle and tool, in both languages', () => {
  for (const g of [...Object.values(MUSCLES), ...Object.values(GEAR)]) for (const l of ['ar', 'en']) assert.ok(g[l].label && g[l].intro.length > 80);
});

// The site keeps the search file a day: the page asks for the one it was built with.
test('the hub asks for the search file that is there', () => {
  for (const [hub, lang] of [['exercises/index.html', 'ar'], ['exercises/en/index.html', 'en']]) {
    const asked = files.get(hub).match(/data-list="[^"]*\/exercises\/(find\.\w+\.json)\?v=(\w+)"/);
    assert.equal(asked[1], `find.${lang}.json`);
    assert.equal(asked[2], createHash('sha256').update(files.get(`go-img/exercises/find.${lang}.json`).trim()).digest('hex').slice(0, 8));
  }
});

// The search box on the hub, run on the file it reads.
test('search: the move people mean comes first, in both languages and however it is spelled', async () => {
  const vm = await import('node:vm');
  const ctx = { document: { querySelector: () => null } };
  vm.runInNewContext(fs.readFileSync(new URL('../partials/find.js', import.meta.url), 'utf8'), ctx);
  const first = (lang, q) => {
    const list = ctx.libraryFind.entries(JSON.parse(files.get(`go-img/exercises/find.${lang}.json`)));
    assert.equal(list.length, DATA.exercises.length);
    return (Array.isArray(q) ? q : [q]).map((x) => [...ctx.libraryFind.search(list, x)].map((e) => e.slug));
  };
  const [bench, press, ups, pushup, pull, none, chest, abs] = first('en', ['bench', 'Bench Press', 'pull ups', 'pushup', 'pull-up', 'zzzz', 'chest', 'abs']);
  assert.equal(bench[0], 'barbell-bench-press');
  assert.equal(press[0], 'barbell-bench-press');
  assert.equal(ups[0], 'pull-up');
  assert.equal(pull[0], 'pull-up');
  assert.equal(pushup[0], 'push-up');
  assert.ok(pushup.length > 10, 'one word for two finds every push-up');
  assert.deepEqual(none, []);
  assert.ok(chest.length >= 45);
  const byId = new Map(DATA.exercises.map((e) => [e.slug, e]));
  assert.ok(abs.length >= 40 && abs.filter((s) => byId.get(s).primary !== 'abdomen').length <= 3, 'abs means abs, not abductors');
  const [banch, banchEn, aqla, aqla2, back, dead] = first('ar', ['بنش', 'bench press', 'عقلة', 'عقله', 'الظهر', 'ديد ليفت']);
  assert.equal(banch[0], 'barbell-bench-press');
  assert.equal(banchEn[0], 'barbell-bench-press');
  assert.equal(aqla[0], 'pull-up');
  assert.deepEqual(aqla, aqla2);
  assert.ok(back.length >= 61);
  // The article is optional, and so is the plural: 'ظهر' found 8 moves and 'الظهر' 67, 'crunches' none.
  const pairs = first('ar', ['ظهر', 'الظهر', 'صدر', 'الصدر', 'بطن', 'البطن', 'بار', 'بالبار']);
  for (let i = 0; i < pairs.length; i += 2) assert.ok(pairs[i].length > 20 && pairs[i].join() === pairs[i + 1].join(), `pair ${i / 2}: ${pairs[i].length} and ${pairs[i + 1].length}`);
  const plurals = first('en', ['crunch', 'crunches', 'bench press', 'bench presses', 'fly', 'flyes', 'raise', 'raises', 'squat', 'squats', 'lunge', 'lunges']);
  for (let i = 0; i < plurals.length; i += 2) assert.ok(plurals[i].length > 5 && plurals[i].join() === plurals[i + 1].join(), `plural ${i / 2}: ${plurals[i].length} and ${plurals[i + 1].length}`);
  assert.ok(dead.slice(0, 3).some((s) => /deadlift/.test(s)));
  // 'آلة' lost its first two letters as if they were the article, and found every word that begins with 'ه'.
  const onMachine = (list) => list.filter((s) => byId.get(s).equipment === 'Machine').length / list.length;
  const [machine, cable, cable2] = first('ar', ['آلة', 'كيبل', 'كابل']);
  assert.ok(machine.length > 50 && onMachine(machine) > 0.95, `${machine.length} found, ${onMachine(machine)} of them on a machine`);
  assert.ok(cable.length > 50 && cable.join() === cable2.join());
  const [hand, handBare] = first('ar', ['اليد', 'يد']);
  assert.ok(hand.length && hand.join() === handBare.join());
  const [lats, flies, fly] = first('en', ['lats', 'flies', 'fly']);
  assert.ok(lats.length > 50 && lats.slice(0, 20).every((s) => byId.get(s).primary === 'back'), 'lats means the back, not a lateral raise');
  assert.ok(flies.length > 20 && flies.join() === fly.join());
});
