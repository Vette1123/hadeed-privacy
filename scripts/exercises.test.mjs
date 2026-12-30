// node --test scripts/exercises.test.mjs
// The library is a thousand pages from one data file, so a mistake is never on one page only.
import vm from 'node:vm';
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
test('every page with a search asks for the search file that is there', () => {
  for (const [page, lang] of [['exercises/index.html', 'ar'], ['exercises/en/index.html', 'en'], ['exercises/chest.html', 'ar'], ['exercises/en/chest-dumbbell.html', 'en']]) {
    const asked = files.get(page).match(/data-list="[^"]*\/exercises\/(find\.\w+\.json)\?v=(\w+)"/);
    assert.equal(asked[1], `find.${lang}.json`);
    assert.equal(asked[2], createHash('sha256').update(files.get(`go-img/exercises/find.${lang}.json`).trim()).digest('hex').slice(0, 8));
  }
});

// partials/find.js, run on the file it reads.
const ctx = { document: { querySelector: () => null } };
vm.runInNewContext(fs.readFileSync(new URL('../partials/find.js', import.meta.url), 'utf8'), ctx);
const { libraryFind } = ctx;
const found = (lang) => libraryFind.entries(JSON.parse(files.get(`go-img/exercises/find.${lang}.json`)));

test('filters: each picks what its page lists, together they narrow, and they work with a word', () => {
  const pick = (lang, by, q = '') => [...libraryFind.search(libraryFind.pick(found(lang), by), q)].map((e) => e.slug);
  const sorted = (list) => [...list].sort().join();
  for (const lang of ['ar', 'en']) {
    // The page of a group starts on its own filters, so they must find the very moves it lists.
    for (const g of GROUPS) {
      const html = files.get(lang === 'ar' ? `exercises/${g.slug}.html` : `exercises/en/${g.slug}.html`);
      const on = Object.fromEntries([...html.matchAll(/<select name="(\w+)"[\s\S]*?<option value="(\w*)" selected>/g)].map((m) => [m[1], m[2]]));
      assert.deepEqual(Object.keys(on), ['muscle', 'gear', 'level'], g.slug);
      assert.equal(sorted(pick(lang, on)), sorted(g.list.map((e) => e.slug)), `${lang} ${g.slug}`);
    }
    const chest = pick(lang, { muscle: 'chest', gear: 'dumbbell', level: 'beginner' });
    const want = DATA.exercises.filter((e) => e.primary === 'chest' && e.equipment === 'Dumbbell' && e.level === 'Beginner');
    assert.equal(sorted(chest), sorted(want.map((e) => e.slug)));
    assert.ok(chest.length > 5);
    assert.equal(pick(lang, {}).length, DATA.exercises.length, 'nothing picked is everything');
    // Every filter on offer finds something, and every move answers to one of each.
    const html = files.get(lang === 'ar' ? 'exercises/index.html' : 'exercises/en/index.html');
    for (const [, name, options] of html.matchAll(/<select name="(\w+)"[^>]*>([\s\S]*?)<\/select>/g)) {
      const values = [...options.matchAll(/value="(\w+)"/g)].map((m) => m[1]);
      for (const v of values) assert.ok(pick(lang, { [name]: v }).length, `${name}=${v} finds nothing`);
      for (const e of found(lang)) assert.ok(values.includes(e[name]), `${e.slug}: no ${name} option ${e[name]}`);
    }
  }
  // The well-known moves first, in the app's own order.
  assert.deepEqual(pick('en', { gear: 'dumbbell' }, 'bench press').slice(0, 2), ['dumbbell-incline-bench-press', 'dumbbell-bench-press']);
  assert.ok(pick('en', { gear: 'dumbbell' }, 'bench press').every((s) => DATA.exercises.find((e) => e.slug === s).equipment === 'Dumbbell'));
  assert.deepEqual(pick('en', { muscle: 'calves', gear: 'macebell' }), []);
});

/** The search of a page, run without a browser: just the parts of the document that find.js touches. */
async function open(page, search = '', net = {}) {
  const html = files.get(page);
  const lang = page.includes('/en/') ? 'en' : 'ar';
  // Descriptors, not a spread: a spread would read a select's value once and keep it.
  const el = (more = {}) => Object.defineProperties({
    hidden: true, dataset: {}, on: {}, children: [], textContent: '',
    addEventListener(name, run) { this.on[name] = run; },
    append(...c) { this.children.push(...c); },
    replaceChildren() { this.children = []; },
    querySelector: () => el(),
    focus() {}, blur() {},
  }, Object.getOwnPropertyDescriptors(more));
  const data = (tag) => Object.fromEntries([...tag.matchAll(/data-(\w+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
  const picks = [...html.matchAll(/<select name="(\w+)"[^>]*>([\s\S]*?)<\/select>/g)].map(([, name, inner]) => {
    const options = [...inner.matchAll(/<option value="(\w*)"( selected)?>([^<]*)/g)].map((m) => ({ value: m[1], on: !!m[2], text: m[3] }));
    let at = options.findIndex((o) => o.on);
    return el({
      name, options,
      get value() { return options[at]?.value ?? ''; },
      set value(v) { at = options.findIndex((o) => o.value === v); },
      get selectedIndex() { return at; },
      querySelector: (q) => (q === '[selected]' ? options.find((o) => o.on) : options.find((o) => q === `[value="${o.value}"]`)),
    });
  });
  const input = el({ name: 'q', value: '' }), clear = el(), out = el(), more = el();
  const note = el({ dataset: data(html.match(/<p class="find-n"[^>]*>/)[0]) });
  const box = el({ dataset: data(html.match(/<form class="find"[^>]*>/)[0]), querySelectorAll: () => picks, querySelector: (q) => ({ input, '.find-n': note, '.find-clear': clear })[q] });
  const root = new Set();
  const url = `https://www.mohamedgado.com/projects/hadeed/${page.replace('.html', '')}${search}`;
  const location = { href: url, search };
  const window = {
    document: { querySelector: (q) => ({ '.find': box, '.found': out, '.found-more': more })[q], createElement: () => el(), documentElement: { lang, classList: { add: (c) => root.add(c), toggle: (c, on) => (on ? root.add(c) : root.delete(c)) } } },
    location, history: { state: null, replaceState: (_, __, to) => (location.href = to) }, URL, URLSearchParams,
    Image: function () { return el(); },
    fetch: async () => (await net.gate, net.lost ? { ok: false, status: 500 } : { ok: true, json: async () => JSON.parse(files.get(`go-img/exercises/find.${lang}.json`)) }),
  };
  vm.runInNewContext(fs.readFileSync(new URL('../partials/find.js', import.meta.url), 'utf8'), window);
  const settle = () => new Promise((r) => setTimeout(r, 0));
  await settle();
  const pick = Object.fromEntries(picks.map((s) => [s.name, s]));
  return {
    note, clear, out, more, input, pick, finding: () => root.has('finding'), query: () => new URL(location.href).search,
    type: async (text) => { input.value = text; input.on.input(); await settle(); },
    set: async (name, v) => { pick[name].value = v; pick[name].on.change(); await settle(); },
    press: async (b) => { b.on.click(); await settle(); },
    send: async () => { box.on.submit({ preventDefault() {} }); await settle(); },
    settle,
  };
}

test('the page: filters answer, keep the address, and Clear goes back to the page as it was', async () => {
  const p = await open('exercises/en/chest.html');
  assert.equal(p.note.textContent, '');
  assert.ok(p.clear.hidden && p.more.hidden && !p.finding(), 'nothing is asked yet');
  await p.set('gear', 'dumbbell');
  const chest = DATA.exercises.filter((e) => e.primary === 'chest');
  assert.equal(p.note.textContent, `${chest.filter((e) => e.equipment === 'Dumbbell').length} found`);
  assert.ok(!p.clear.hidden && p.finding());
  assert.equal(p.query(), '?gear=dumbbell');
  await p.type('press');
  assert.equal(p.query(), '?gear=dumbbell&q=press');
  await p.press(p.clear);
  assert.deepEqual([p.input.value, p.pick.gear.value, p.query()], ['', '', '']);
  await p.set('level', 'beginner');
  assert.equal(p.out.children.length, 60);
  assert.ok(!p.more.hidden);
  await p.press(p.more);
  assert.equal(p.out.children.length, 120);
  await p.press(p.clear);
  assert.equal(p.query(), '');
  assert.equal(p.pick.muscle.value, 'chest');
  assert.ok(p.clear.hidden && p.more.hidden && !p.finding() && !p.out.children.length);
});

test('the page: a word with no match under its filters is looked up in the whole library', async () => {
  const p = await open('exercises/en/chest.html');
  await p.type('squat');
  assert.match(p.note.textContent, /^No match with these filters\. \d+ found in the whole library\.$/);
  assert.ok(p.out.children.length > 20 && p.finding());
  await p.type('xyzzy');
  assert.equal(p.note.textContent, 'No exercise has that name. Try a shorter word.');
  await p.type('');
  await p.set('gear', 'macebell');
  assert.equal(p.note.textContent, 'No exercise fits all of these filters. Change one of them.');
  assert.ok(!p.finding(), 'the lists stay');
});

test('the page: an address with a search opens on its answers, a made-up one on the page, a lost index says so', async () => {
  const p = await open('exercises/index.html', '?muscle=biceps&gear=dumbbell&level=beginner&q=curl');
  assert.ok(p.finding() && p.out.children.length > 20);
  assert.equal(p.input.value, 'curl');
  assert.match(p.note.textContent, /^عدد النتائج: \d+$/);
  await p.type('');
  for (const s of ['muscle', 'gear']) await p.set(s, '');
  assert.match(p.note.textContent, /: \d{4}$|: \d{3}$/, 'no comma in Arabic, as in the counts on the page');
  const typed = await open('exercises/en/index.html', '?muscle=nose&gear=%3Cb%3E&level=9');
  assert.ok(typed.clear.hidden && !typed.finding());
  assert.equal(typed.query(), '');
  const net = { lost: true };
  const lost = await open('exercises/en/chest.html', '?gear=dumbbell', net);
  assert.match(lost.note.textContent, /did not load/);
  assert.ok(!lost.finding(), 'the lists come back');
  net.lost = false;
  await lost.send();
  assert.match(lost.note.textContent, /^\d+ found$/, 'the Search key tries again');
  let arrive;
  const slow = await open('exercises/en/chest.html', '?gear=dumbbell', { gate: new Promise((r) => (arrive = r)) });
  assert.ok(slow.finding(), 'the lists do not flash by first');
  assert.equal(slow.note.textContent, 'Searching…');
  arrive();
  await slow.settle();
  assert.match(slow.note.textContent, /^\d+ found$/);
});

test('only a page that lists moves carries the search', () => {
  assert.doesNotMatch(files.get('exercises/en/barbell-bench-press.html'), /libraryFind|class="find|\.find-by/);
  for (const page of ['exercises/en/index.html', 'exercises/en/chest.html', 'exercises/home.html']) {
    const html = files.get(page);
    for (const part of [/<form class="find"/, /<ul class="cards pics found"><\/ul>/, /class="found-more" hidden/, /<div class="browse">/, /libraryFind = /, /\.find-by\{/]) assert.match(html, part, page);
  }
});

test('a phone never downloads the figure it does not show: only the page of one exercise gives it one', () => {
  for (const [page, html] of files) {
    if (!page.endsWith('.html') || !html.includes('class="fig"')) continue;
    assert.equal(/<picture><source media="\(max-width: 860px\)" srcset="data:/.test(html), html.includes('<form class="find"'), page);
  }
  assert.match(files.get('exercises/en/chest.html'), /max-width: ?860px\)\{[^@]*\.head\.split\.ex \.fig\{display: ?none/);
});

test('search: the move people mean comes first, in both languages and however it is spelled', async () => {
  const first = (lang, q) => {
    const list = found(lang);
    assert.equal(list.length, DATA.exercises.length);
    return (Array.isArray(q) ? q : [q]).map((x) => [...libraryFind.search(list, x)].map((e) => e.slug));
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

test('cards off the screen are skipped, which clips them: the focus ring is inside', () => {
  const html = files.get('exercises/en/bodyweight.html');
  assert.match(html, /\.cards\.pics li\{content-visibility: auto;contain-intrinsic-size: auto \d+px\}/);
  assert.match(html, /\.cards\.pics a:focus-visible\{outline-offset: -\dpx/);
});
