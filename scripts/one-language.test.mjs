// node --test scripts/one-language.test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { applyPartials, partial, slot } from './partials.mjs';
import { oneLanguage, strays } from './one-language.mjs';

const page = (lang, body, alt = ' data-alt="x"') => `<!doctype html><html lang="${lang}"${alt}><body>${body}</body></html>`;

test('an Arabic link in an English footer is caught, even marked lang="ar" (29 Dec 2026)', () => {
  const footer = '<footer class="sitefoot"><ul><li><a href="/go-ar" lang="ar" hreflang="ar">تحميل حديد</a></li><li><a href="/go">Download Hadeed</a></li></ul></footer>';
  assert.deepEqual(strays(page('en', footer)), ['a: تحميل حديد']);
  assert.deepEqual(strays(page('ar', footer)), ['a: Download Hadeed']);
});

test('labels a screen reader speaks count too; names and the language switch do not', () => {
  assert.deepEqual(strays(page('en', '<nav aria-label="القائمة"><img alt="صورة" /></nav>')), ['nav aria-label: القائمة', 'img alt: صورة']);
  assert.deepEqual(strays(page('ar', '<button id="btn-en" lang="en">English</button><b>Mohamed Gado</b><p>على App Store</p>')), []);
  assert.deepEqual(strays(page('en', '<button id="btn-ar" lang="ar">العربية</button>')), []);
});

test('it is not fooled by entities, single quotes, one Arabic word in an English line, or a name in brackets', () => {
  assert.equal(strays(page('en', '<p>&#1581;&#1583;&#1610;&#1583;</p>')).length, 1);
  assert.equal(strays(page('en', "<img alt='حديد' />")).length, 1);
  assert.equal(strays(page('ar', '<p>Pick the days you can train and حديد lays out the week for you.</p>')).length, 1);
  assert.equal(strays(page('ar', '<div aria-label="Language · اللغة"></div>')).length, 0);
  assert.equal(strays(page('en', '<div aria-label="Language · اللغة"></div>')).length, 1);
  assert.deepEqual(strays(page('ar', '<a>(Mohamed Gado)</a><b>Google Play</b><span>TRX</span><p>حمّل Hadeed: Gym Workout Tracker</p>')), []);
});

test('a page that holds both languages is read by block', () => {
  assert.deepEqual(strays(page('ar', '<div lang="en">Privacy policy</div><div>سياسة الخصوصية</div>', '')), []);
  assert.deepEqual(strays(page('ar', '<div lang="en">سياسة الخصوصية</div>', '')), ['div: سياسة الخصوصية']);
});

test('the shared header and both footers, as a page of each language gets them, are clean', () => {
  for (const lang of ['ar', 'en']) {
    const html = applyPartials(page(lang, slot('header.html') + slot(`footer.${lang}.html`)));
    assert.deepEqual(strays(html), [], lang);
    assert.equal(html.match(/<nav class="topnav"/g).length, 1, `${lang}: one menu`);
    assert.match(html, new RegExp(`id="btn-${lang}"[^>]*aria-pressed="true"`));
    assert.equal(html.match(/aria-pressed="true"/g).length, 1);
    assert.match(html, lang === 'ar' ? /class="theme"[^>]* aria-label="التبديل/ : /class="theme"[^>]* aria-label="Switch to dark/);
    // The library is one tap from any page: in the menu and in the footer.
    assert.ok(html.match(new RegExp(`href="https://www.mohamedgado.com/projects/hadeed/exercises${lang === 'ar' ? '' : '/en'}"`, 'g')).length >= 2, `${lang}: library links`);
  }
});

test('a page with both languages keeps both menus', () => {
  assert.equal(oneLanguage(page('en', partial('header.html'), '')).match(/<nav class="topnav"/g).length, 2);
  assert.equal(fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8').match(/<nav class="topnav"/g).length, 2);
});
