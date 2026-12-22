// The page calculators against the app's numbers (Flutter/hadeed one_rm.dart and nutrition.dart).
import test from 'node:test';
import assert from 'node:assert/strict';
import { dailyCalories, oneRepMax, readNumber, WIDGETS } from './calculators.mjs';

const near = (a, b) => assert.ok(Math.abs(a - b) < 0.01, `${a} is not ${b}`);

test('one-rep max: Epley and Brzycki, one rep is the lift itself, nothing past 12', () => {
  near(oneRepMax(80, 5).epley, 93.333);
  near(oneRepMax(80, 5).brzycki, 90);
  assert.equal(oneRepMax(100, 1).epley, 100);
  assert.equal(oneRepMax(100, 13), null);
  assert.equal(oneRepMax(0, 5), null);
});

test('calories: maintenance, cut, bulk and macros as the app works them out', () => {
  const p = { sex: 'male', age: 30, cm: 180, kg: 80, activity: 1.55 };
  const keep = dailyCalories({ ...p, goal: 'keep' });
  assert.equal(keep.rest, 1780);
  assert.equal(keep.kcal, 2759);
  assert.equal(dailyCalories({ ...p, goal: 'lose' }).kcal, 2259);
  assert.equal(dailyCalories({ ...p, goal: 'gain' }).kcal, 3059);
  assert.equal(keep.protein, 128);
  assert.ok(Math.abs(keep.protein * 4 + keep.carbs * 4 + keep.fat * 9 - keep.kcal) < 10);
});

test('a cut never goes under the floor, and minors get no number', () => {
  const small = { sex: 'female', age: 60, cm: 150, kg: 45, activity: 1.2, goal: 'lose' };
  assert.equal(dailyCalories(small).kcal, 1200);
  assert.equal(dailyCalories({ ...small, age: 16 }), null);
});

test('numbers read in both digit sets', () => {
  assert.equal(readNumber('٨٢٫٥'), 82.5);
  assert.equal(readNumber(''), 0);
});

test('widgets ship scripts that parse, in both languages', () => {
  for (const make of Object.values(WIDGETS)) for (const lang of ['ar', 'en']) {
    const html = make(lang);
    new Function(html.match(/<script>([\s\S]*)<\/script>/)[1]);
    assert.doesNotMatch(html, /undefined|\$\{/);
  }
});

test('a decimal comma is a decimal, and text that is not a number is never counted as 0', () => {
  assert.equal(readNumber('12,5'), 12.5);
  assert.equal(readNumber('١٢٫٥'), 12.5);
  assert.equal(readNumber('1,234'), 1234);
  assert.equal(readNumber('1,00,000'), 100000);
  for (const bad of ['12k', '-5', 'abc', '1.2.3', '1.234,50', '1,2345']) assert.ok(Number.isNaN(readNumber(bad)), bad);
});
