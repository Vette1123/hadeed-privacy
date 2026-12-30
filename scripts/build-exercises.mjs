// Builds the exercise library in Arabic and English: one page per exercise, one per muscle, one
// per kind of equipment, one where the two cross, and the hub over them all.
//
//   exercises/<slug>.html      Arabic (the default, x-default)   -> /exercises/<slug>
//   exercises/en/<slug>.html   English                           -> /exercises/en/<slug>
//
//   node scripts/build-exercises.mjs           write the pages
//   node scripts/build-exercises.mjs --check   exit 1 naming pages that are stale
//
// The data (content/exercises.json) and the 3D figures (go-img/exercises/) come from the app:
// `pnpm site:exercises` in the hadeed repo. The words around them are in exercise-words.mjs.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { applyPartials, css, localImages, SITE } from './partials.mjs';
import { UI } from './features-data.mjs';
import { BASE, cards, crumbs, cta, esc, featureUrl, graph, IMG, shell, stores } from './components.mjs';
import { countAr, countEn, EX, GEAR, gymAr, MUSCLES } from './exercise-words.mjs';
import { plansWith } from './plan-data.mjs';
import { PLAN_UI, PLANS } from './plan-words.mjs';

const repo = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DATA = JSON.parse(fs.readFileSync(path.join(repo, 'content/exercises.json'), 'utf8'));
const ALL = DATA.exercises;
const LANGS = ['ar', 'en'];
const count = { ar: countAr, en: countEn };
// A muscle and a kind of equipment get a page together only when it has enough to choose from.
const CROSS_MIN = 6;

const root = (lang) => (lang === 'ar' ? `${BASE}/exercises` : `${BASE}/exercises/en`);
const pageUrl = (lang, slug) => (slug ? `${root(lang)}/${slug}` : root(lang));
const rel = (lang, slug) => (lang === 'ar' ? `exercises/${slug || 'index'}.html` : `exercises/en/${slug || 'index'}.html`);
const other = (lang) => (lang === 'ar' ? 'en' : 'ar');
const capital = (s) => s[0].toUpperCase() + s.slice(1);

// "Needs nothing" is read from the English name and steps: any of these words means it does.
const NEEDS = /\b(bars?|bench|box|rings?|rope|hang(ing)?|pull-?ups?|chin-?ups?|dips?|chair|step|machine|weights?|dumbbells?|barbell|plate|band|towel|table|platform|parallel|pole|ball|roller|backpack|bag|partner|anchor|handles?|desk|sofa|couch|trx|suspen\w*|stairs?|elevated|treadmill|bike|door|doorway|parallettes?|equipment|apparatus|pad|vest|strap|station|sled|ladder|cone|block|stick|captain\S*|roman|outdoors?|hiking)\b/i;
const atHome = (e) => e.equipment === 'Bodyweight' && !NEEDS.test(`${e.name.en} ${e.steps.en.join(' ')}`);
const inGear = (key) => (key === 'Home' ? atHome : (e) => e.equipment === key);

const staple = new Map(Object.values(DATA.staples).flatMap((ids) => ids.map((id, i) => [id, i])));
const byName = { ar: new Intl.Collator('ar'), en: new Intl.Collator('en') };
/** The well-known moves first, in the app's own order, then the rest by name. */
const ranked = (list, lang) =>
  [...list].sort((a, b) => (staple.get(a.id) ?? 99) - (staple.get(b.id) ?? 99) || byName[lang].compare(a.name[lang], b.name[lang]));

/** Every page that lists exercises. `parents` are the wider groups a crossing sits between. */
export const GROUPS = [
  ...Object.keys(MUSCLES).map((m) => ({ slug: m, kind: 'muscle', muscle: m, list: ALL.filter((e) => e.primary === m) })),
  ...Object.entries(GEAR).map(([key, g]) => ({ slug: g.slug, kind: 'gear', gear: key, list: ALL.filter(inGear(key)) })),
  ...Object.keys(MUSCLES).flatMap((m) =>
    Object.entries(GEAR).map(([key, g]) => ({ slug: `${m}-${g.slug}`, kind: 'cross', muscle: m, gear: key, list: ALL.filter((e) => e.primary === m && inGear(key)(e)) }))
  ),
].filter((g) => g.kind !== 'cross' || g.list.length >= CROSS_MIN);
const groupBySlug = new Map(GROUPS.map((g) => [g.slug, g]));

function groupLabel(lang, g) {
  if (g.kind === 'muscle') return MUSCLES[g.muscle][lang].label;
  if (g.kind === 'gear') return GEAR[g.gear][lang].label;
  return `${MUSCLES[g.muscle][lang].label} ${GEAR[g.gear][lang].mod}`;
}

/** The first of these that fits a search result's title. */
function fit(options, max) {
  const hit = options.find((s) => [...s].length <= max);
  if (!hit) throw new Error(`nothing fits ${max}: ${options.at(-1)}`);
  return hit;
}

const listWords = (lang, words) => {
  const t = EX[lang];
  return words.length < 2 ? words.join('') : words.slice(0, -1).join(t.comma) + t.and + words.at(-1);
};
const mid = (lang, m) => MUSCLES[m][lang].mid;

const GEAR_EN = { Barbell: 'barbell ', Dumbbell: 'dumbbell ', Cable: 'cable ', Machine: 'machine ', Bodyweight: 'bodyweight ', Weighted: 'weighted ', Band: 'resistance band ', Kettlebell: 'kettlebell ', Rings: 'ring ', Macebell: 'macebell ' };
const GEAR_AR = { Barbell: ' بالبار', Dumbbell: ' بالدمبل', Cable: ' بالكيبل', Machine: ' على الجهاز', Bodyweight: ' بوزن الجسم', Weighted: ' بوزن إضافي', Band: ' بشريط المقاومة', Kettlebell: ' بالكيتل بيل', Rings: ' على الحلقات', Macebell: ' بالميس بيل' };

function lede(lang, e) {
  const t = EX[lang];
  const also = e.secondary.map((m) => mid(lang, m));
  if (lang === 'en') {
    return `${capital(t.level1[e.level])} ${GEAR_EN[e.equipment] ?? ''}exercise for the ${mid(lang, e.primary)}${also.length ? `. It also works the ${listWords(lang, also)}` : ''}.`;
  }
  return `تمرين${GEAR_AR[e.equipment] ?? ''} ${t.level1[e.level]} يستهدف ${mid(lang, e.primary)}${also.length ? `، ويشغّل معه ${listWords(lang, also)}` : ''}.`;
}

const stepsAr = (n) => (n === 2 ? 'خطوتان' : n <= 10 ? `${n} خطوات` : `${n} خطوة`);
// "Bench Press (Barbell)" is another app's way to write the same name, not another name.
// The fact row names a muscle both ways in Arabic when the gym word and the app's differ.
function muscleName(lang, m) {
  const app = DATA.muscles[m][lang];
  return lang === 'ar' && mid('ar', m) !== app ? `${mid('ar', m)} (${app})` : app;
}
const akaOf = (lang, e) => (lang === 'en' ? e.aka.filter((a) => !a.includes('(') && a !== e.name.en) : gymAr(e.name.en, e.name.ar));

function meta(lang, e) {
  const name = e.name[lang];
  const muscles = listWords(lang, [e.primary, ...e.secondary].slice(0, 3).map((m) => mid(lang, m)));
  const n = e.steps[lang].length;
  if (lang === 'en') {
    return {
      title: fit([`${name}: Form, Muscles and Mistakes | Hadeed`, `${name}: How to Do It | Hadeed`, `${name}: Form Guide | Hadeed`, `${name} | Hadeed`, name.replace(/ \([^)]*\)/g, ''), `${name.slice(0, 57)}...`], 60),
      description: fit([
        `How to do the ${name}: ${n} steps with a 3D figure you can turn, the muscles it works (${muscles}) and the common mistakes to avoid.`,
        `How to do the ${name}: ${n} steps, a 3D figure, the muscles it works and the mistakes to avoid.`,
        `${name}: ${n} steps, a 3D figure, muscles worked and common mistakes.`,
      ], 160),
    };
  }
  const gym = akaOf(lang, e)[0];
  return {
    title: fit([...(gym ? [`${name} (${gym}): الطريقة والأخطاء | حديد`, `${name} (${gym}) | حديد`] : []), `${name}: الطريقة والعضلات والأخطاء | حديد`, `${name}: طريقة الأداء | حديد`, `${name} | حديد`, name.replace(/ \([^)]*\)/g, ''), `${name.slice(0, 57)}...`], 60),
    description: fit([
      `طريقة أداء ${name}: ${stepsAr(n)} مع مجسّم ثلاثي الأبعاد متحرك، والعضلات العاملة (${muscles})، والأخطاء الشائعة وكيف تتجنبها.`,
      `طريقة أداء ${name}: ${stepsAr(n)} مع مجسّم ثلاثي الأبعاد، والعضلات العاملة، والأخطاء الشائعة.`,
    ], 160),
  };
}

// A few moves share one figure when they are the same movement with another grip, bench or tool. Which
// exercise the figure really shows, where the movement's name alone does not say.
const SHOWS = {
  squat: 'barbell-full-squat', 'smith-machine-squat': 'smith-full-squat', 'forward-lunge': 'dumbbell-lunge', jump: 'broad-jump',
  // A move that has no page here, named in words.
  'seated-forearm-rotation': { en: 'seated forearm rotation', ar: 'تدوير الساعد جلوسًا' },
};
const wordsOf = (s) => new Set(s.split(/[-@_]/).map((w) => w.replace(/(?<!s)s$/, '')));
const byMove = Map.groupBy(ALL, (e) => e.move);
/** What the figure on this page shows when it is not this exact move: another exercise, or words. */
export function shownInstead(e) {
  const named = SHOWS[e.move];
  if (named && typeof named === 'object') return named;
  const alike = byMove.get(e.move);
  const near = (o) => { const a = wordsOf(e.move), b = wordsOf(o.slug); return a.intersection(b).size / a.union(b).size; };
  const owner = named ? ALL.find((o) => o.slug === named) : alike.reduce((x, o) => (near(o) > near(x) ? o : x));
  if (!owner) throw new Error(`${e.move}: SHOWS names a move with no page`);
  return owner === e ? null : owner;
}

/** What the viewer needs to move a picture: the movement and the muscles to light. */
const moveOf = (e) => `${e.move}|${e.primary}|${e.secondary.join(',')}`;
const moves = (e) => `data-move="${moveOf(e)}"`;

// On the page of a list a phone shows no figure (find.css), so it is not to fetch one either.
const NOT_ON_PHONES = '<source media="(max-width: 860px)" srcset="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />';
export const figure = (lang, e, { list = false } = {}) => {
  const t = EX[lang];
  const o = shownInstead(e);
  const name = o ? (o.name ?? o)[lang] : e.name[lang];
  const link = o?.slug ? `<a href="${pageUrl(lang, o.slug)}">${esc(o.name[lang])}</a>` : esc(name);
  const img = `<img src="${IMG}exercises/${e.slug}.webp" width="1200" height="900" alt="${esc(t.figureAlt(name))}" ${moves(e)} fetchpriority="high" decoding="async" />`;
  return `<figure class="fig"><div class="stage" data-figure data-pause="${esc(t.pause)}" data-play="${esc(t.play)}" data-hint="${esc(t.turn)}">${list ? `<picture>${NOT_ON_PHONES}${img}</picture>` : img}</div>${o ? `<figcaption>${t.shows(link, esc(e.name[lang]))}</figcaption>` : ''}</figure>`;
};

export const thumb = (e, size = 88) => `<img src="${IMG}exercises/s/${e.slug}.webp" width="${size}" height="${size}" alt="" ${moves(e)} loading="lazy" decoding="async" />`;

export const pics = (lang, list, text = (e) => `${DATA.equipment[e.equipment][lang]} · ${DATA.levels[e.level][lang]}`) =>
  `<ul class="cards pics">${list.map((e) => `<li><a href="${pageUrl(lang, e.slug)}">${thumb(e)}<span><b>${esc(e.name[lang])}</b><span>${esc(text(e))}</span></span></a></li>`).join('')}</ul>`;

/** One picture per card, never the same figure twice in a row of groups that share their best-known move. */
function pictures(groups) {
  const used = new Set();
  return groups.map((g) => {
    const list = ranked(g.list, 'en');
    const e = list.find((o) => !used.has(o.move)) ?? list[0];
    used.add(e.move);
    return e;
  });
}

function groupCards(lang, groups) {
  const shown = pictures(groups);
  return `<ul class="cards pics">${groups.map((g, i) => `<li><a href="${pageUrl(lang, g.slug)}">${thumb(shown[i])}<span><b>${esc(groupLabel(lang, g))}</b><span>${esc(count[lang](g.list.length))}</span></span></a></li>`).join('')}</ul>`;
}

// The moves people ask for by name, across the body.
const KNOWN = ['barbell-bench-press', 'barbell-full-squat', 'barbell-deadlift', 'pull-up', 'push-up', 'barbell-curl', 'dumbbell-lateral-raise', 'leg-press', 'cable-pulldown', 'plank'];

/** The library, shown off on the pages people reach first: install, the feature index, the exercise feature. Styles: library.css. */
export function showcase(lang) {
  const t = EX[lang];
  const known = KNOWN.map((slug) => {
    const e = ALL.find((x) => x.slug === slug);
    if (!e) throw new Error(`showcase: no exercise ${slug}`);
    return e;
  });
  const tile = (href, e, title, small) => `<li><a href="${href}">${thumb(e)}<b>${esc(title)}</b><span>${esc(small)}</span></a></li>`;
  const muscles = GROUPS.filter((g) => g.kind === 'muscle');
  const shown = pictures(muscles);
  const squat = known[1];
  return `      <section class="lib" id="exercises">
        <div class="lib-head">
          <div>
            <h2>${esc(t.showH(ALL.length))}</h2>
            <p>${esc(t.showP)}</p>
            <a class="lib-go" href="${root(lang)}" data-place="library">${esc(t.showAll(ALL.length))}</a>
          </div>
          <a href="${pageUrl(lang, squat.slug)}" data-place="library"><img src="${IMG}exercises/${squat.slug}.webp" width="1200" height="900" alt="${esc(t.showFigure)}" ${moves(squat)} loading="lazy" decoding="async" /></a>
        </div>
        <ul class="lib-grid">${muscles.map((g, i) => tile(pageUrl(lang, g.slug), shown[i], groupLabel(lang, g), count[lang](g.list.length))).join('')}${tile(root(lang), ALL.find((e) => e.slug === 'kettlebell-swing') ?? known[0], t.all, count[lang](ALL.length))}</ul>
        <div class="lib-rows">
          <div><h3>${esc(t.showGear)}</h3><ul>${GROUPS.filter((g) => g.kind === 'gear').map((g) => `<li><a href="${pageUrl(lang, g.slug)}">${esc(groupLabel(lang, g))}</a></li>`).join('')}</ul></div>
          <div><h3>${esc(t.showKnown)}</h3><ul>${known.map((e) => `<li><a href="${pageUrl(lang, e.slug)}">${esc(e.name[lang])}</a></li>`).join('')}</ul></div>
        </div>
      </section>`;
}

/** `tips` names the kind of movement, and after a dash which tips it gets when some of that kind's do not fit it. */
const movement = (e) => e.tips.split('-')[0];

/** Six other ways to the same muscle: known moves and the same kind of movement first, no tool twice in a row. */
export function instead(e) {
  const score = (o) =>
    (staple.has(o.id) ? 3 : 0) + (movement(o) === movement(e) && movement(e) !== 'general' ? 3 : 0) + (o.equipment !== e.equipment ? 2 : 0) + (o.level === e.level ? 1 : 0);
  // The slug pair breaks ties, so neighbours do not all send the reader to the same six.
  const tie = (o) => [...`${e.slug}${o.slug}`].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const pool = ALL.filter((o) => o.primary === e.primary && o.id !== e.id)
    .map((o) => ({ o, score: score(o), tie: tie(o) }))
    .sort((a, b) => b.score - a.score || a.tie - b.tie)
    .map((x) => x.o);
  const out = [];
  const tools = {};
  for (const o of pool) {
    if (out.length === 6) break;
    if (o.move === e.move || out.some((x) => x.move === o.move) || (tools[o.equipment] ?? 0) >= 2) continue;
    tools[o.equipment] = (tools[o.equipment] ?? 0) + 1;
    out.push(o);
  }
  for (const o of pool) if (out.length < 4 && !out.includes(o)) out.push(o);
  return out;
}

const groupsOf = (e) => GROUPS.filter((g) => g.list.includes(e));

export function hero(lang, { trail, h1, text, campaign, aside = '', extra = '', medium = 'exercise_page' }) {
  const ui = UI[lang];
  return `      <div class="head${aside ? ' split ex' : ''}">
        <div>
          ${crumbs(ui, trail)}
          <h1 class="title rise">${esc(h1)}</h1>
          <p class="lede rise d1">${esc(text)}</p>${extra ? `\n${extra}` : ''}
          ${stores(lang, ui, campaign, 'hero', medium)}
          <p class="meta">${esc(ui.ctaMeta)}</p>
        </div>${aside ? `\n        ${aside}` : ''}
      </div>`;
}

export const section = (h, body, id = '') => `      <section class="sec"${id && ` id="${id}"`}>
        <h2>${esc(h)}</h2>
        ${body}
      </section>`;

function page(lang, { slug, title, description, trail, body, campaign, nodes }) {
  const ui = UI[lang];
  const url = pageUrl(lang, slug);
  const base = graph(lang, ui, { url, title, description, trail });
  const finds = body.includes('class="find"');
  return shell(lang, ui, {
    title, description, url, altUrl: pageUrl(other(lang), slug), body,
    after: cta(lang, ui, campaign), styles: ['exercise.css', ...(finds ? ['find.css'] : [])], scripts: ['figures.js', ...(finds ? ['find.js'] : [])],
    source: 'scripts/build-exercises.mjs from content/exercises.json and scripts/exercise-words.mjs',
    graphNodes: [...base, ...nodes(url)],
  });
}

function exercisePage(lang, e) {
  const t = EX[lang];
  const ui = UI[lang];
  const name = e.name[lang];
  const { title, description } = meta(lang, e);
  const muscle = groupBySlug.get(e.primary);
  const plans = plansWith(e.id);
  const url = pageUrl(lang, e.slug);
  const trail = [[ui.brand, BASE], [t.library, root(lang)], [groupLabel(lang, muscle), pageUrl(lang, muscle.slug)], [name, url]];
  const aka = akaOf(lang, e).slice(0, 3);
  const facts = [
    [t.primary, muscleName(lang, e.primary)],
    ...(e.secondary.length ? [[t.secondary, e.secondary.map((m) => muscleName(lang, m)).join(t.comma)]] : []),
    [t.gear, DATA.equipment[e.equipment][lang]],
    [t.level, DATA.levels[e.level][lang]],
    ...(aka.length ? [[t.aka, aka.join(t.comma)]] : []),
  ];
  const body = [
    hero(lang, { trail: [...trail.slice(0, 3), [name]], h1: name, text: lede(lang, e), campaign: e.slug, aside: figure(lang, e) }),
    `      <dl class="facts">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`,
    section(t.howH(name), `<ol class="how">${e.steps[lang].map((s) => `<li>${esc(s)}</li>`).join('')}</ol>`),
    section(t.mistakesH, `<ul class="fix">${DATA.tips[e.tips][lang].map(([m, f]) => `<li><b>${esc(m)}</b><span>${esc(f)}</span></li>`).join('')}</ul>`),
    section(t.insteadH, pics(lang, instead(e))),
    ...(plans.length ? [section(PLAN_UI[lang].inPlansH, cards(plans.map((p) => ({ href: featureUrl(lang, p.slug), title: PLANS[p.slug][lang].name, text: PLANS[p.slug][lang].lede }))))] : []),
    section(t.browseH, groupCards(lang, groupsOf(e))),
  ].join('\n\n');
  return page(lang, {
    slug: e.slug, title, description, trail, body, campaign: e.slug,
    nodes: (u) => [{
      '@type': 'HowTo', '@id': `${u}#howto`, name: t.howH(name), description, inLanguage: lang,
      image: `${IMG}exercises/${e.slug}.webp`,
      step: e.steps[lang].map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })),
    }],
  });
}

const itemList = (lang, list) => (url) => [{
  '@type': 'ItemList', '@id': `${url}#list`, numberOfItems: list.length,
  itemListElement: list.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.name[lang], url: pageUrl(lang, e.slug) })),
}];

function groupPage(lang, g) {
  const t = EX[lang];
  const ui = UI[lang];
  const label = groupLabel(lang, g);
  const n = count[lang](g.list.length);
  const list = ranked(g.list, lang);
  const names = list.slice(0, 3).map((e) => e.name[lang]);
  const wide = g.kind === 'cross' ? [groupBySlug.get(g.muscle)] : [];
  const url = pageUrl(lang, g.slug);
  const trail = [[ui.brand, BASE], [t.library, root(lang)], ...wide.map((w) => [groupLabel(lang, w), pageUrl(lang, w.slug)]), [label, url]];
  const easy = g.list.filter((e) => e.level === 'Beginner').length;
  const [title, description, text] = lang === 'en'
    ? [
        fit([`${label}: ${g.list.length} with 3D figures | Hadeed`, `${label}: ${g.list.length} step by step | Hadeed`, `${label} | Hadeed`], 60),
        fit([`${n}: ${names.join(', ')} and more. Each with a 3D figure, steps, muscles worked and common mistakes. Free.`, `${label}, ${g.list.length} in all: a 3D figure, clear steps, the muscles worked and the common mistakes for each one.`], 160),
        g.kind === 'cross' ? `${n}, from the ${names[0]} to the ${list.at(-1).name[lang]}. ${easy ? `${easy} ${easy === 1 ? 'is' : 'are'} fit for beginners.` : 'None of them is a beginner move: learn the basics first.'}` : (g.kind === 'muscle' ? MUSCLES[g.muscle] : GEAR[g.gear])[lang].intro,
      ]
    : [
        fit([`${label}: ${n} بمجسّمات 3D | حديد`, `${label}: ${n} | حديد`, `${label} | حديد`], 60),
        fit([`${n}: ${names.join('، ')} وغيرها. لكل تمرين مجسّم ثلاثي الأبعاد وخطوات والعضلات العاملة والأخطاء الشائعة. مجانًا.`, `${label}: ${n} مع مجسّم ثلاثي الأبعاد وخطوات واضحة والعضلات العاملة والأخطاء الشائعة لكل تمرين.`], 160),
        g.kind === 'cross' ? `${n}، من ${names[0]} إلى ${list.at(-1).name[lang]}. ${easy ? `منها ${countAr(easy)} للمبتدئين.` : 'ليس بينها تمرين للمبتدئين، فتعلّم الأساسيات أولًا.'}` : (g.kind === 'muscle' ? MUSCLES[g.muscle] : GEAR[g.gear])[lang].intro,
      ];
  const known = list.filter((e) => staple.has(e.id)).slice(0, 6);
  const near = g.kind === 'cross'
    ? GROUPS.filter((o) => o !== g && ((o.kind === 'cross' && (o.muscle === g.muscle || o.gear === g.gear)) || o.slug === g.muscle || (o.kind === 'gear' && o.gear === g.gear)))
    : GROUPS.filter((o) => o.kind === 'cross' && (g.kind === 'muscle' ? o.muscle === g.muscle : o.gear === g.gear));
  if (g.gear === 'Bodyweight' && g.kind === 'gear') near.unshift(groupBySlug.get('home'));
  const listing = section(t.allH(lang === 'en' ? label[0].toLowerCase() + label.slice(1) : label), pics(lang, list));
  const top = hero(lang, { trail: [...trail.slice(0, -1), [label]], h1: label, text, campaign: `list-${g.slug}`, extra: find(lang, g), aside: figure(lang, list.find((e) => !shownInstead(e)) ?? list[0], { list: true }) });
  // A crossing is already narrow, so its list comes first and its neighbours after. A whole muscle
  // or kind of equipment runs to 160 moves: the known ones and the narrower pages lead there.
  const rest = g.kind === 'cross'
    ? [listing, section(t.browseH, groupCards(lang, near))]
    : [
        ...(known.length > 2 && g.list.length > 12 ? [section(t.startWith, `<p>${esc(t.startText)}</p>${pics(lang, known)}`)] : []),
        ...(near.length ? [section(t.narrow, groupCards(lang, near))] : []),
        listing,
        section(t.browseH, groupCards(lang, GROUPS.filter((o) => o.kind === g.kind && o !== g))),
      ];
  return page(lang, { slug: g.slug, title, description, trail, body: `${top}\n\n${browse(lang, rest)}`, campaign: `list-${g.slug}`, nodes: itemList(lang, list) });
}

/** What else a search finds a move by: its name in the other language, and what people call it. */
const findWords = (lang, e) => [...new Set([lang === 'ar' ? e.name.en : e.name.ar, ...e.aka, ...gymAr(e.name.en, e.name.ar)])].join(', ');

// The filters' values, and what the address says: ?muscle=chest&gear=dumbbell&level=beginner.
const value = (key) => key.toLowerCase();
const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
// The kind with the most moves first, and what fits no other kind last.
const GEAR_PICKS = Object.keys(DATA.equipment)
  .map((key) => [key, key === 'Other' ? 0 : ALL.filter(inGear(key)).length])
  .sort((a, b) => b[1] - a[1])
  .map(([key]) => key);

/** What the search box reads (partials/find.js), one file for each language. Two thousand moves on the page itself made it 1.2 MB. */
const findFile = (lang) => `go-img/exercises/find.${lang}.json`;
const findIndex = Object.fromEntries(LANGS.map((lang) => [lang, JSON.stringify({
  muscles: Object.fromEntries(Object.keys(MUSCLES).map((m) => [m, [groupLabel(lang, groupBySlug.get(m)), [DATA.muscles[m].en, DATA.muscles[m].ar, mid('en', m), mid('ar', m), ...(m === 'back' ? ['lats', 'لاتس'] : [])].join(', ')]])),
  gear: Object.fromEntries(Object.entries(DATA.equipment).map(([g, words]) => [g, `${words.en}, ${words.ar}`])),
  levels: LEVELS.map(value),
  moves: ranked(ALL, lang).map((e) => {
    const row = [e.slug, e.name[lang], findWords(lang, e), moveOf(e), e.equipment, Number(staple.has(e.id)), LEVELS.indexOf(e.level), Number(atHome(e))];
    while (!row.at(-1)) row.pop();
    return row;
  }),
})]));

/** The search box and its filters. On the page of a group they start on that group. With no script they are hidden (exercise.css): the lists are the way in. */
const find = (lang, g = {}) => {
  const pick = (name, label, any, options, on = '') =>
    `<select name="${name}" aria-label="${esc(label)}">${[['', any], ...options].map(([v, text]) => `<option value="${v}"${v === on ? ' selected' : ''}>${esc(text)}</option>`).join('')}</select>`;
  const t = EX[lang], version = createHash('sha256').update(findIndex[lang]).digest('hex').slice(0, 8);
  return `      <form class="find" role="search" autocomplete="off" data-img="${IMG}exercises/s/" data-list="${IMG}exercises/find.${lang}.json?v=${version}" data-root="${root(lang)}/">
        <label for="q">${esc(t.findL)}</label>
        <input id="q" name="q" type="search" placeholder="${esc(t.findP)}" autocomplete="off" enterkeyhint="search" />
        <div class="find-by">
          ${pick('muscle', t.primary, t.anyMuscle, Object.keys(MUSCLES).map((m) => [m, DATA.muscles[m][lang]]), g.muscle)}
          ${pick('gear', t.gear, t.anyGear, [['home', t.noGear], ...GEAR_PICKS.map((key) => [value(key), DATA.equipment[key][lang]])], g.gear && value(g.gear))}
          ${pick('level', t.level, t.anyLevel, LEVELS.map((key) => [value(key), DATA.levels[key][lang]]))}
          <button type="button" class="find-clear" hidden>${esc(t.findClear)}</button>
        </div>
        <p class="find-n" role="status" data-some="${esc(t.findSome)}" data-wide="${esc(t.findWide)}" data-none="${esc(t.findNone)}" data-empty="${esc(t.findEmpty)}" data-wait="${esc(t.findWait)}" data-lost="${esc(t.findLost)}"></p>
      </form>`;
};
/** Where the answers go, and the lists they stand in for. */
const browse = (lang, sections) =>
  [
    '      <ul class="cards pics found"></ul>',
    `      <button type="button" class="found-more" hidden>${esc(EX[lang].findMore)}</button>`,
    '      <div class="browse">',
    ...sections,
    '      </div>',
  ].join('\n\n');

/** The moves of a muscle most people look for: the ones programmes are built from, then the ones that have a name in the gym. */
const KNOWN_MAX = 18;
const bestKnown = (lang, list) => {
  const near = ranked(list, lang), known = near.filter((e) => staple.has(e.id) || e.aka.length);
  return [...new Set([...known, ...near])].slice(0, KNOWN_MAX);
};

function hubPage(lang) {
  const t = EX[lang];
  const ui = UI[lang];
  const n = ALL.length;
  const muscles = GROUPS.filter((g) => g.kind === 'muscle');
  const title = t.hubTitle(n);
  const description = t.hubDescription(n);
  const trail = [[ui.brand, BASE], [t.library, root(lang)]];
  const body = [
    hero(lang, { trail: [trail[0], [t.library]], h1: t.hubH1, text: t.hubLede(n), campaign: 'library', extra: find(lang), aside: figure(lang, ALL.find((e) => e.slug === 'barbell-bench-press'), { list: true }) }),
    browse(lang, [
      section(t.byMuscle, groupCards(lang, muscles)),
      section(t.byGear, groupCards(lang, GROUPS.filter((g) => g.kind === 'gear'))),
      ...muscles.map((g) => section(groupLabel(lang, g), `<ul class="az">${bestKnown(lang, g.list).map((e) => `<li><a href="${pageUrl(lang, e.slug)}">${esc(e.name[lang])}</a></li>`).join('')}</ul>
        <p class="az-all"><a href="${pageUrl(lang, g.slug)}">${esc(t.seeAll(g.list.length, groupLabel(lang, g)))}</a></p>`)),
    ]),
    section(ui.moreH, `<p><a href="${featureUrl(lang, 'exercise-library')}">${esc(ui.allFeatures)}</a></p>`),
  ].join('\n\n');
  return page(lang, { slug: '', title, description, trail, body, campaign: 'library', nodes: itemList(lang, muscles.map((g) => ({ slug: g.slug, name: { [lang]: groupLabel(lang, g) } }))) });
}

/** Every slug below /exercises, groups first: the portfolio's content/hadeed-exercise-pages.json. */
export const exerciseKeys = () => [...GROUPS.map((g) => g.slug), ...ALL.map((e) => e.slug)];

export function buildAll() {
  const out = new Map();
  for (const lang of LANGS) {
    out.set(rel(lang, ''), hubPage(lang));
    for (const g of GROUPS) out.set(rel(lang, g.slug), groupPage(lang, g));
    for (const e of ALL) out.set(rel(lang, e.slug), exercisePage(lang, e));
  }
  for (const lang of LANGS) out.set(findFile(lang), findIndex[lang]);
  // Four thousand pages share a handful of style blocks: each is minified once.
  const small = new Map();
  const once = (s) => small.get(s) ?? small.set(s, css(s)).get(s);
  const finish = (html) => applyPartials(html, { require: SITE }).replace(/<style>([\s\S]*?)<\/style>/g, (_, s) => `<style>${once(s)}</style>`);
  return new Map([...out].map(([k, v]) => [k, k.endsWith('.json') ? `${v}\n` : localImages(finish(v), k)]));
}

/** Pages on disk whose exercise or group is gone: they would stay served for ever, so a build names and drops them. */
export const orphans = (files) =>
  LANGS.flatMap((lang) => {
    const dir = path.join(repo, path.dirname(rel(lang, 'x')));
    return fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.html')).map((f) => `${path.dirname(rel(lang, 'x'))}/${f}`) : [];
  }).filter((f) => !files.has(f));

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes('--check');
  const files = buildAll();
  const gone = orphans(files);
  const portfolio = process.env.PORTFOLIO_REPO ?? path.join(repo, '../portfolio-v1');
  if (fs.existsSync(path.join(portfolio, 'content'))) {
    files.set(path.join(portfolio, 'content/hadeed-exercise-pages.json'), JSON.stringify(exerciseKeys(), null, 2) + '\n');
  } else console.log(`portfolio skipped: no checkout at ${portfolio}`);
  const stale = [...gone];
  for (const [file, body] of files) {
    const p = path.resolve(repo, file);
    const old = fs.existsSync(p) ? fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n') : null;
    if (old === body) continue;
    stale.push(file);
    if (!check) {
      fs.mkdirSync(path.dirname(p), { recursive: true });
      fs.writeFileSync(p, body);
    }
  }
  if (!check) for (const f of gone) fs.rmSync(path.join(repo, f));
  if (check && stale.length) {
    console.error(`stale (run node scripts/build-exercises.mjs): ${stale.length} pages, first ${stale.slice(0, 5).join(', ')}`);
    process.exit(1);
  }
  console.log(check ? `${files.size} exercise pages up to date` : stale.length ? `wrote ${stale.length} exercise pages` : 'nothing to rebuild');
}
