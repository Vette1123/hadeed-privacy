// node --test scripts/features.test.mjs
// The feature pages are generated from data, so the data is where a mistake hides: a slug that
// is not a file, a related card that points nowhere, a title that Google would cut.
import test from 'node:test';
import assert from 'node:assert/strict';
import { FEATURES, UI } from './features-data.mjs';
import { buildAll } from './build-features.mjs';
import { planSlugs } from './plan-pages.mjs';

const slugs = new Set(FEATURES.map((f) => f.slug));

test('every feature is complete in both languages', () => {
  assert.equal(slugs.size, FEATURES.length, 'duplicate slug');
  for (const f of FEATURES) {
    for (const lang of ['ar', 'en']) {
      const c = f[lang];
      assert.ok(c.points.length >= 4, `${f.slug} ${lang}: points`);
      assert.ok(c.faq.length >= 3, `${f.slug} ${lang}: faq`);
      assert.ok([...c.title].length <= 60, `${f.slug} ${lang}: title ${[...c.title].length}`);
      assert.ok(c.description.length >= 110 && c.description.length <= 160, `${f.slug} ${lang}: description ${c.description.length}`);
    }
    for (const r of f.related) assert.ok(slugs.has(r) && r !== f.slug, `${f.slug}: related ${r}`);
    if (f.shot) assert.ok(UI.en.shotAlt[f.shot] && UI.ar.shotAlt[f.shot], `${f.slug}: shot alt`);
  }
});

test('one page per feature and per plan in each language, plus the hubs', () => {
  const files = [...buildAll().keys()];
  assert.equal(files.length, (FEATURES.length + planSlugs().length) * 2 + 2);
  assert.ok(files.includes('features/index.html') && files.includes('features/en/index.html'));
});

test('a page with an FAQ says so in JSON-LD, with the same questions it shows', () => {
  const html = buildAll().get('features/en/workout-planner.html');
  assert.match(html, /"@type":"FAQPage"/);
  for (const [q] of FEATURES.find((f) => f.slug === 'workout-planner').en.faq) assert.ok(html.includes(`<summary>${q}</summary>`));
  assert.match(html, /"applicationCategory":"HealthApplication"/);
});

// Rafiq's page depth: an offline section and four questions, in the page and in its FAQ schema.
// The built pages on disk are checked too, so a data change that was never rebuilt fails here.
test('every feature page carries the offline section and every FAQ answer', async () => {
  const fs = await import('node:fs');
  const built = buildAll();
  for (const f of FEATURES) {
    for (const lang of ['ar', 'en']) {
      const file = lang === 'ar' ? `features/${f.slug}.html` : `features/en/${f.slug}.html`;
      for (const html of [built.get(file), fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')]) {
        assert.ok(html.includes(`<h2>${f[lang].offline.h}</h2>`), `${file}: offline section`);
        assert.equal((html.match(/"@type":\s*"Question"/g) || []).length, f[lang].faq.length, `${file}: FAQ schema`);
      }
    }
  }
});

// The hero phone is each feature page's largest paint: fetched first, with its real 480x1002
// box reserved so nothing shifts when it lands (nafis's 983/985 was copied in by mistake).
test('the hero shot loads first and reserves its real size', () => {
  for (const [file, html] of buildAll()) {
    const img = html.match(/<figure class="shot">[\s\S]*?<img [^>]*>/)?.[0];
    if (!img) continue;
    assert.match(img, /width="480" height="1002"/, `${file}: hero size`);
    assert.match(img, /fetchpriority="high"/, `${file}: hero priority`);
    assert.doesNotMatch(img, /loading="lazy"/, `${file}: hero must not be lazy`);
  }
});

// Thin pages were crawled and declined ("Crawled - currently not indexed"): every built feature
// page keeps real depth in <main>. Reads the files on disk, so an unbuilt data change fails too.
export const mainWords = (html) => {
  const main = html.match(/<main>([\s\S]*?)<\/main>/)?.[1] ?? '';
  const text = main.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
  return text.split(/\s+/).filter(Boolean).length;
};

test('every feature page has enough real text in <main> to be worth indexing', async () => {
  const fs = await import('node:fs');
  const min = { en: 700, ar: 550 };
  for (const f of FEATURES) {
    for (const lang of ['ar', 'en']) {
      const file = lang === 'ar' ? `features/${f.slug}.html` : `features/en/${f.slug}.html`;
      const words = mainWords(fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'));
      assert.ok(words >= min[lang], `${file}: ${words} words in <main>, needs ${min[lang]}`);
    }
  }
});

// 27 Dec: two pages said the app is on Google Play while its listing answers 404 to a stranger. When
// the listing goes public, scripts/testing.mjs is deleted and this test goes with it.
test('no feature page says the app can be had from Google Play during the closed test', () => {
  const text = JSON.stringify([FEATURES, UI]);
  assert.doesNotMatch(text, /App Store (or|and) Google Play|App Store (أو |و)Google Play/);
});

// 31 Dec: 1.17.0 replaced the drawings with 3D figures, and one Arabic sentence kept the old words.
test('no feature page describes the exercises as drawings', () => {
  const text = JSON.stringify([FEATURES, UI]);
  assert.doesNotMatch(text, /drawn figure|drawn as a figure|رسومها المتحركة|رسمه المتحرك|برسم متحرك|شخصية مرسومة/);
});

// 27 Dec: three places called the videos the only thing that needs a connection. The AI coach asks an
// online provider.
test('the AI coach is named wherever a page says what needs a connection', () => {
  const text = JSON.stringify(FEATURES);
  assert.doesNotMatch(text, /only part that needs one|the one part that needs a connection|الجزء الوحيد الذي يحتاج إلى اتصال/);
});
