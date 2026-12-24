// node --test scripts/testing.test.mjs
// Google Play is in closed testing: its listing is a 404 for a stranger, so no page may link it.
// Every page offers the join email instead, already written.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { joinButton, joinHref, testingNote } from './testing.mjs';

const repo = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(repo, file), 'utf8');
const pages = ['index.html', 'go.html', 'go-ar.html', '404.html', ...fs.readdirSync(path.join(repo, 'features')).filter((f) => f.endsWith('.html')).map((f) => `features/${f}`), ...fs.readdirSync(path.join(repo, 'features/en')).map((f) => `features/en/${f}`)];

test('no page sends anyone to the Play listing while it answers 404', () => {
  for (const file of pages) assert.doesNotMatch(read(file), /play\.google\.com\/store\/apps\/details\?id=com\.mohamedgado\.hadeed/, `${file}: links the closed Play listing`);
});

test('every page has the join button, each with its line below', () => {
  for (const file of pages) {
    const html = read(file);
    const buttons = html.match(/<a [^>]*class="play join" href="mailto:hello@mohamedgado\.com\?subject=[^"]+&amp;body=[^"]+"/g) || [];
    assert.ok(buttons.length, `${file}: no join button`);
    assert.equal((html.match(/<p class="testing">/g) || []).length, buttons.length, `${file}: join buttons and join lines differ`);
  }
});

test('the hand-written footers carry the same button and line', () => {
  for (const lang of ['en', 'ar']) {
    const footer = read(`partials/footer.${lang}.html`);
    assert.ok(footer.includes(joinButton(lang, ' data-place="footer"')), `footer.${lang}: button`);
    assert.ok(footer.includes(testingNote(lang)), `footer.${lang}: line`);
  }
});

test('the email arrives written, in the language of the page', () => {
  for (const [lang, script] of [['en', /^[\x20-\x7e]+$/], ['ar', /^[\u0600-\u06ff]/]]) {
    const body = new URL(joinHref(lang).replaceAll('&amp;', '&')).searchParams.get('body');
    assert.match(body, script);
    assert.match(body, /Google Play/);
  }
});
