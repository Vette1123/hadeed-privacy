// The workout plans as the app exported them (content/plans.json, `pnpm site:plans` in the hadeed repo). Apart from
// plan-pages.mjs, so an exercise page can ask which plans use it and the two builders do not import each other.
import fs from 'node:fs';

const data = JSON.parse(fs.readFileSync(new URL('../content/plans.json', import.meta.url), 'utf8'));
/** Each plan: `slug`, `week` (weekday 1 = Monday -> day key), `link` (adds it to the app). */
export const WEEKS = data.plans;
export const DAYS = data.days;

const users = Map.groupBy(WEEKS.flatMap((p) => [...new Set(Object.values(p.week).flatMap((k) => DAYS[k].moves.map((m) => m.id)))].map((id) => [id, p])), ([id]) => id);
/** The plans that use an exercise, by its id. */
export const plansWith = (id) => (users.get(id) ?? []).map(([, p]) => p);
