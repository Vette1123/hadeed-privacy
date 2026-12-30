// The workout plan pages: one per plan and a hub over them, in Arabic and English, under features/.
// scripts/build-features.mjs writes them with its own pages.
//
//   features/<slug>.html      Arabic      features/en/<slug>.html      English
//   features/workout-plans.html and features/en/workout-plans.html     the hub
//
// The plans (content/plans.json) come from the app: `pnpm site:plans` in the hadeed repo. The words are in
// plan-words.mjs, the exercises' names and pictures in content/exercises.json.
import { DATA, figure, hero, pics, section, thumb } from './build-exercises.mjs';
import { BASE, cards, cta, esc, faqHtml, featureUrl, featuresUrl, graph, shell } from './components.mjs';
import { MUSCLES } from './exercise-words.mjs';
import { FEATURES, UI } from './features-data.mjs';
import { PLAN_UI, PLANS } from './plan-words.mjs';
import { DAYS, WEEKS } from './plan-data.mjs';
import { RAMADAN, ramadanCard, ramadanPage } from './ramadan-page.mjs';

export const HUB = 'workout-plans';
export const planSlugs = () => [HUB, ...WEEKS.map((p) => p.slug), RAMADAN];

/** The plan pages that link to the Ramadan page: the ones its week and its reader come from. */
const FOR_RAMADAN = ['3-day-full-body-workout', '2-day-full-body-workout'];

const byId = new Map(DATA.exercises.map((e) => [e.id, e]));
const exercise = (id) => {
  const e = byId.get(id);
  if (!e) throw new Error(`plans.json names exercise ${id}, which has no page here`);
  return e;
};
const other = (lang) => (lang === 'ar' ? 'en' : 'ar');
const rel = (lang, slug) => (lang === 'ar' ? `features/${slug}.html` : `features/en/${slug}.html`);
/** Arabic joins every word with و, English commas until the last. */
const join = (lang, words) => (lang === 'ar' ? words.join(' و') : words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`);
const capital = (s) => s[0].toUpperCase() + s.slice(1);
const uniq = (list) => [...new Set(list)];
const figureOf = (slug) => DATA.exercises.find((e) => e.slug === PLANS[slug].figure) ?? (() => { throw new Error(`${slug}: no exercise ${PLANS[slug].figure}`); })();

/** What the page says about a plan in numbers, all of it counted from the plan. */
export function planFacts(plan) {
  const week = Object.entries(plan.week).map(([weekday, key]) => ({ weekday: +weekday, key, ...DAYS[key] }));
  const minutes = week.map((d) => d.minutes);
  const muscles = new Map();
  for (const [i, d] of week.entries()) for (const m of d.moves) {
    const row = muscles.get(exercise(m.id).primary) ?? { sets: 0, days: new Set() };
    row.sets += m.sets;
    row.days.add(i);
    muscles.set(exercise(m.id).primary, row);
  }
  return {
    week, from: Math.min(...minutes), to: Math.max(...minutes),
    gear: uniq(week.flatMap((d) => d.moves.map((m) => exercise(m.id).equipment))).filter((g) => g !== 'Bodyweight'),
    muscles: [...muscles].map(([muscle, r]) => ({ muscle, sets: r.sets, days: r.days.size })).sort((a, b) => b.sets - a.sets),
  };
}

const table = (heads, rows) => `<table class="plan"><thead><tr>${heads.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody></table>`;

/** The plans as picture cards: on the hub, the feature index and the bottom of each plan. */
export const planCards = (lang, plans) => `<ul class="cards pics">${plans.map((p) => {
  const { from, to, week } = planFacts(p);
  return `<li><a href="${featureUrl(lang, p.slug)}">${thumb(figureOf(p.slug))}<span><b>${esc(PLANS[p.slug][lang].name)}</b><span>${esc(PLAN_UI[lang].card(week.length, from, to))}</span></span></a></li>`;
}).join('')}</ul>`;

function planPage(lang, plan) {
  const ui = UI[lang], t = PLAN_UI[lang], { place, level, [lang]: c } = PLANS[plan.slug];
  const { week, from, to, gear, muscles } = planFacts(plan);
  const url = featureUrl(lang, plan.slug);
  const trail = [[ui.brand, BASE], [t.hub, featureUrl(lang, HUB)], [c.name, url]];
  const anchor = (i) => `day-${week.findIndex((d) => d.key === week[i].key) + 1}`;
  const facts = [
    [t.days, week.length], [t.time, t.minutes(from, to)], [t.level, t.levels[level]],
    [t.gear, gear.length ? capital(join(lang, gear.map((g) => t.equipment[g] ?? (() => { throw new Error(`no word for ${g}`); })()))) : t.nothing],
  ];
  // Said only where it is so: the no equipment plan has no row and no pulldown.
  const armsHelp = week.some((d) => d.moves.some((m) => exercise(m.id).primary === 'back' && exercise(m.id).secondary.includes('biceps')));
  const byWeekday = new Map(week.map((d, i) => [d.weekday, i]));
  // plan.css hides the figure on a phone, and a hidden picture downloads unless it is lazy.
  const body = [
    hero(lang, { trail: [trail[0], trail[1], [c.name]], h1: c.h1, text: c.lede, campaign: plan.slug, medium: 'plan_page', aside: figure(lang, figureOf(plan.slug)).replace('fetchpriority="high"', 'loading="lazy"') }),
    `      <div class="plan-two">\n${section(t.weekH, `${table([t.day, t.session, t.length], [1, 2, 3, 4, 5, 6, 7].map((d) => {
      const i = byWeekday.get(d);
      return i === undefined ? [t.weekdays[d], `<span class="off">${esc(t.rest)}</span>`, ''] : [t.weekdays[d], `<a href="#${anchor(i)}">${esc(week[i].name[lang])}</a>`, t.min(week[i].minutes)];
    }))}
        <p>${esc(t.weekNote)}</p>
        <div class="plan-do">
          <button type="button" class="plan-print" hidden>${esc(t.print)}</button>
          <a class="plan-add" href="${esc(plan.link[lang])}" data-place="plan-link">${esc(t.add)}</a>
        </div>
        <p class="meta plan-hint">${esc(t.addHint)}</p>`)}
${section(t.whoH, `${c.who.map((p) => `<p>${esc(p)}</p>`).join('\n        ')}
        <dl class="facts">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`)}
      </div>`,
    ...week.map((d, i) => {
      const first = week.findIndex((x) => x.key === d.key);
      if (first < i) return `      <p class="again">${esc(t.dayAgain(i + 1, t.weekdays[d.weekday], d.name[lang], first + 1))}</p>`;
      const moves = d.moves.map((m) => exercise(m.id));
      const dose = new Map(d.moves.map((m) => [m.id, t.dose(m)]));
      const works = join(lang, uniq(moves.map((e) => MUSCLES[e.primary][lang].mid)));
      return section(t.dayH(i + 1, t.weekdays[d.weekday], d.name[lang]), `<p>${esc(t.dayText(moves.length, d.minutes, works))}</p>
        ${pics(lang, moves, (e) => dose.get(e.id))}`, anchor(i));
    }),
    section(t.setsH, `${table([t.muscle, t.sets, t.times], muscles.map((m) => [esc(DATA.muscles[m.muscle][lang]), m.sets, m.days]))}
        <p>${esc(armsHelp ? `${t.setsText} ${t.armsText}` : t.setsText)}</p>`),
    section(t.onH, `<ul class="how">${t.on.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`),
    `      ${faqHtml({ faqH: t.faqH }, [...c.faq, ...t.faq])}`,
    ...(FOR_RAMADAN.includes(plan.slug) ? [section(ramadanCard(lang).title, cards([ramadanCard(lang)]))] : []),
    section(t.otherH, planCards(lang, WEEKS.filter((p) => p !== plan).sort((a, b) => (PLANS[b.slug].place === place) - (PLANS[a.slug].place === place)))),
    `      <p class="printed">${esc(t.printed)}</p>`,
  ].join('\n\n');
  return shell(lang, ui, {
    title: c.title, description: c.description, url, altUrl: featureUrl(other(lang), plan.slug), body,
    after: cta(lang, ui, plan.slug, 'plan_page'), styles: ['exercise.css', 'plan.css'], scripts: ['figures.js', 'plan.js'], source: SOURCE,
    graphNodes: graph(lang, ui, { url, title: c.title, description: c.description, trail, faq: [...c.faq, ...t.faq] }),
  });
}

const SOURCE = 'scripts/build-features.mjs from content/plans.json and scripts/plan-words.mjs';

function hubPage(lang) {
  const ui = UI[lang], t = PLAN_UI[lang];
  const url = featureUrl(lang, HUB);
  const trail = [[ui.brand, BASE], [t.hub, url]];
  const at = (place) => planCards(lang, WEEKS.filter((p) => PLANS[p.slug].place === place));
  const list = { '@type': 'ItemList', '@id': `${url}#list`, numberOfItems: WEEKS.length, itemListElement: WEEKS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: PLANS[p.slug][lang].name, url: featureUrl(lang, p.slug) })) };
  const body = [
    hero(lang, { trail: [trail[0], [t.hub]], h1: t.hubH1, text: t.hubLede, campaign: HUB, medium: 'plan_page', aside: figure(lang, figureOf('3-day-full-body-workout')) }),
    section(t.gymH, at('gym')),
    section(t.homeH, at('home')),
    section(ramadanCard(lang).title, cards([ramadanCard(lang)])),
    section(t.pickH, t.pick.map((p) => `<p>${esc(p)}</p>`).join('\n        ')),
    section(t.onH, `<ul class="how">${t.on.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`),
    section(ui.moreH, cards([
      ...['workout-planner', 'one-rep-max-calculator'].map((s) => ({ href: featureUrl(lang, s), title: FEATURES.find((f) => f.slug === s)[lang].name, text: FEATURES.find((f) => f.slug === s)[lang].lede })),
      { href: `${BASE}/exercises${lang === 'ar' ? '' : '/en'}`, title: ui.exercises, text: ui.exercisesLede },
      { href: featuresUrl(lang), title: ui.allFeatures, text: ui.hubLede },
    ])),
  ].join('\n\n');
  return shell(lang, ui, {
    title: t.hubTitle, description: t.hubDescription, url, altUrl: featureUrl(other(lang), HUB), body,
    after: cta(lang, ui, HUB, 'plan_page'), styles: ['exercise.css', 'plan.css'], scripts: ['figures.js'], source: SOURCE,
    graphNodes: [...graph(lang, ui, { url, title: t.hubTitle, description: t.hubDescription, trail }), list],
  });
}

export function planPages() {
  const out = new Map();
  for (const lang of ['ar', 'en']) {
    out.set(rel(lang, HUB), hubPage(lang));
    for (const p of WEEKS) out.set(rel(lang, p.slug), planPage(lang, p));
    out.set(rel(lang, RAMADAN), ramadanPage(lang));
  }
  return out;
}
