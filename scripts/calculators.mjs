// The two calculators on the feature pages. The sums are the app's own, so page and app agree:
// Flutter/hadeed/lib/services/one_rm.dart (Epley, Brzycki, reps-to-percent map, 12-rep cap) and
// lib/services/nutrition.dart (Mifflin-St Jeor, cut and bulk, floors, macros).
// Functions marked "browser" are shipped as their own source: no outer names, no template strings.

/** Browser. Estimated one-rep max from a set; null outside 1 to 12 reps. */
export function oneRepMax(w, r) {
  if (!(w > 0) || r < 1 || r > 12) return null;
  if (r === 1) return { epley: w, brzycki: w };
  return { epley: w * (1 + r / 30), brzycki: (w * 36) / (37 - r) };
}

/** The share of a one-rep max most people can lift for this many reps: the app's own map. */
export const REP_SHARE = { 1: 100, 2: 95.5, 3: 92.2, 4: 89.2, 5: 86.3, 6: 83.7, 8: 78.6, 10: 73.9, 12: 69.5 };

/** Browser. Daily calories and macros; null outside adult ranges. */
export function dailyCalories(p) {
  if (!(p.age >= 18 && p.age <= 100 && p.kg >= 30 && p.kg <= 300 && p.cm >= 120 && p.cm <= 230)) return null;
  const rest = 10 * p.kg + 6.25 * p.cm - 5 * p.age + (p.sex === 'male' ? 5 : -161);
  const keep = Math.round(rest * p.activity);
  const floor = Math.max(Math.round(rest), p.sex === 'male' ? 1500 : 1200);
  let kcal = keep;
  if (p.goal === 'lose') kcal = Math.max(keep - 500, floor);
  if (p.goal === 'gain') kcal = keep + 300;
  const protein = Math.round(p.kg * { lose: 2, keep: 1.6, gain: 1.8 }[p.goal]);
  const fat = Math.round((kcal * 0.25) / 9);
  return { kcal: kcal, keep: keep, rest: Math.round(rest), protein: protein, fat: fat, carbs: Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4)) };
}

/**
 * Grams of protein per kilo of body weight a day, [low, high]. Sources, linked on the page:
 * none: US DRI 0.8 to EFSA 0.83. active: ISSN 2017. muscle: Morton 2018 (break point 1.62, upper
 * limit 2.2). cut: Morton's 1.6 up to the 2.4 tested in a deficit by Longland 2016.
 */
export const PROTEIN_FACTORS = { none: [0.8, 0.83], active: [1.4, 2], muscle: [1.6, 2.2], cut: [1.6, 2.4] };

/** Browser. Daily protein in grams and the share per meal, each [low, high]; null outside 30 to 300 kg. */
export function dailyProtein(kg, f) {
  if (!(kg >= 30 && kg <= 300)) return null;
  function per(n) { return [Math.round((kg * f[0]) / n), Math.round((kg * f[1]) / n)]; }
  return { day: per(1), three: per(3), four: per(4) };
}

/** Browser. A typed number, Arabic or English digits: "1,234.5" and "12,5" both work. 0 when empty, NaN when it is not a number. */
export function readNumber(s) {
  s = s.replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/٫/g, '.').replace(/\s/g, '').replace(/[٬،]/g, ',');
  if (/^(\d+,\d{1,2}|0+,\d+)$/.test(s)) s = s.replace(',', '.');
  else if (/^\d{1,3}(,\d{2,3})*,\d{3}(\.\d*)?$/.test(s)) s = s.replace(/,/g, '');
  return /^\d*\.?\d*$/.test(s) ? parseFloat(s) || 0 : NaN;
}

/** Browser. Marks each field whose text is not a number; true when there is one. */
export function markBad(form, read) {
  let bad = false;
  form.querySelectorAll('input[type=text]').forEach(function (i) {
    if (isNaN(read(i.value))) { i.setAttribute('aria-invalid', 'true'); bad = true; }
    else i.removeAttribute('aria-invalid');
  });
  return bad;
}

const CSS = `
.calc{display:grid;gap:22px;padding:22px;border:1px solid var(--line);border-radius:24px;background:var(--panel)}
.calc fieldset{border:0;margin:0;padding:0;min-width:0}
.calc legend{padding:0;margin:0 0 8px;color:var(--soft);font-size:.95rem}
.calc .in{display:grid;gap:20px;align-content:start}
.calc .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:12px;align-items:end}
.calc .f{display:block;color:var(--soft);font-size:.95rem}
.calc input:not([type=radio]),.calc select{display:block;width:100%;min-height:48px;margin-top:5px;padding:0 14px;border:1px solid var(--line);border-radius:14px;background:var(--bg);color:var(--ink);font:inherit;font-size:1.1rem;font-weight:600;font-variant-numeric:tabular-nums}
.calc input:focus-visible,.calc select:focus-visible{outline:3px solid var(--gold);outline-offset:1px}
.calc input[aria-invalid]{border-color:#c8503c;box-shadow:inset 0 0 0 1px #c8503c}
.calc .opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:8px}
.calc .opts label{position:relative;display:grid;place-items:center;min-height:48px;padding:6px 8px;border:1px solid var(--line);border-radius:14px;text-align:center;line-height:1.35;cursor:pointer;transition:transform 140ms cubic-bezier(.23,1,.32,1)}
.calc .opts label:active{transform:scale(.97)}
.calc .opts input{position:absolute;opacity:0;pointer-events:none}
.calc .opts label:has(:checked){border-color:var(--gold);box-shadow:inset 0 0 0 1px var(--gold);font-weight:700}
.calc .opts label:has(:focus-visible){outline:3px solid var(--gold);outline-offset:2px}
.calc .out{padding-top:22px;border-top:1px solid var(--line)}
.calc .out p{margin:0;color:var(--soft)}
.calc .out .big{margin:2px 0 8px;color:var(--gold);font-size:clamp(2.4rem,9vw,3.6rem);font-weight:700;line-height:1.2;font-variant-numeric:tabular-nums}
.calc .out .note{margin-top:16px;font-size:.92rem;line-height:1.7}
.calc .out .big[data-empty]{color:var(--soft);font-size:1.5rem;font-weight:400}
.calc dl{display:grid;gap:8px;margin:14px 0 0}
.calc dl div{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 16px}
.calc dt{color:var(--soft)}.calc dd{margin:0;margin-inline-start:auto;font-weight:700;font-variant-numeric:tabular-nums}
.calc table{width:100%;margin-top:18px;border-collapse:collapse;font-variant-numeric:tabular-nums}
.calc caption{padding-bottom:8px;text-align:start;color:var(--soft)}
.calc th,.calc td{padding:9px 0;border-top:1px solid var(--line);text-align:start;font-weight:400}
.calc td:last-child,.calc thead th:last-child{text-align:end}.calc td:last-child{font-weight:700}
.calc .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media (min-width:900px){.calc{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 40px;padding:32px}.calc .out{border-top:0;border-inline-start:1px solid var(--line);padding:0;padding-inline-start:40px}}
@media (prefers-reduced-motion:reduce){.calc .opts label{transition:none}.calc .opts label:active{transform:none}}`;

const T = {
  ar: {
    digits: 'اكتب رقمًا فقط، مثل 82.5.', rmH: 'احسب أقصى وزن لتكرار واحد', weight: 'الوزن الذي رفعته', unit: 'الوحدة', kg: 'كجم', lb: 'رطل', reps: 'التكرارات', max: 'أقصى وزن تقديري لتكرار واحد',
    rmStart: 'اكتب الوزن وعدد التكرارات.', epley: 'بمعادلة إيبلي، كما في التطبيق.', brzycki: 'بمعادلة برزيكي', table: 'وزن تقديري لكل عدد من التكرارات', share: 'من الأقصى', load: 'الوزن',
    rmNote: 'رقم تقديري من مجموعة قريبة من أقصى جهدك. كلما قلّت التكرارات زادت دقته.',
    calH: 'احسب سعراتك اليومية', sex: 'الجنس', male: 'ذكر', female: 'أنثى', age: 'العمر', height: 'الطول (سم)', body: 'الوزن (كجم)', act: 'النشاط',
    acts: ['قليل: عمل مكتبي', 'خفيف: ١ إلى ٣ أيام تمرين', 'متوسط: ٣ إلى ٥ أيام', 'عالٍ: ٦ أو ٧ أيام'], goal: 'الهدف', lose: 'خسارة', keep: 'ثبات', gain: 'زيادة',
    day: 'سعراتك في اليوم', kcal: 'سعرة', calStart: 'اكتب العمر والطول والوزن.', calRange: 'هذه الأرقام خارج ما تغطيه الحاسبة: من ١٨ سنة، وطول من ١٢٠ إلى ٢٣٠ سم، ووزن من ٣٠ إلى ٣٠٠ كجم.',
    keepAt: 'للثبات على وزنك', rest: 'يحرقه جسمك في الراحة', protein: 'بروتين', carbs: 'كربوهيدرات', fat: 'دهون', g: 'جم',
    calNote: 'تقدير عام للبالغين وليس نصيحة طبية. اسأل طبيبك أولًا في الحمل أو الرضاعة أو المرض.',
    prH: 'احسب البروتين الذي تحتاجه في اليوم', prGoal: 'نشاطك أو هدفك', prGoals: ['لا أتمرن', 'تمرين منتظم أو تحمّل', 'بناء العضلات', 'خسارة الدهون مع الحفاظ على العضل'],
    prDay: 'البروتين في اليوم', prStart: 'اكتب وزنك بالكيلوجرام.', prRange: 'هذا الوزن خارج ما تغطيه الحاسبة: من 30 إلى 300 كجم.', to: ' إلى ', three: 'لكل وجبة من 3 وجبات', four: 'لكل وجبة من 4 وجبات',
    prNote: 'معلومات عامة للبالغين وليست نصيحة طبية. مرضى الكلى، والحامل والمرضع، ومن هم دون 18 سنة: اسألوا طبيبًا أو أخصائي تغذية أولًا.',
    prTable: 'جدول البروتين اليومي بالجرام حسب الوزن', prShort: ['بلا تمرين', 'تمرين', 'بناء عضل', 'خسارة دهون'], prW: 'الوزن', sources: 'المصادر',
  },
  en: {
    digits: 'Use digits only, like 82.5.', rmH: 'Work out your one-rep max', weight: 'Weight you lifted', unit: 'Unit', kg: 'kg', lb: 'lb', reps: 'Reps', max: 'Estimated one-rep max',
    rmStart: 'Enter the weight and the reps.', epley: 'By the Epley formula, as in the app.', brzycki: 'By the Brzycki formula', table: 'Estimated weight for each number of reps', share: '% of max', load: 'Weight',
    rmNote: 'An estimate from one hard set. The fewer the reps, the closer it is.',
    calH: 'Work out your daily calories', sex: 'Sex', male: 'Male', female: 'Female', age: 'Age', height: 'Height (cm)', body: 'Weight (kg)', act: 'Activity',
    acts: ['Low: desk work', 'Light: 1 to 3 training days', 'Moderate: 3 to 5 days', 'High: 6 or 7 days'], goal: 'Goal', lose: 'Lose', keep: 'Keep', gain: 'Gain',
    day: 'Your calories a day', kcal: 'kcal', calStart: 'Enter your age, height and weight.', calRange: 'Those numbers are outside what this covers: 18 and over, 120 to 230 cm, 30 to 300 kg.',
    keepAt: 'To keep your weight', rest: 'Burned at rest', protein: 'Protein', carbs: 'Carbs', fat: 'Fat', g: 'g',
    calNote: 'A general estimate for adults, not medical advice. Ask your doctor first if you are pregnant, nursing or unwell.',
    prH: 'Work out your daily protein', prGoal: 'Activity or goal', prGoals: ['Not training', 'Regular exercise or endurance', 'Building muscle', 'Losing fat, keeping muscle'],
    prDay: 'Protein a day', prStart: 'Enter your weight in kilograms.', prRange: 'That weight is outside what this covers: 30 to 300 kg.', to: '–', three: 'Each of 3 meals', four: 'Each of 4 meals',
    prNote: 'General information for adults, not medical advice. If you have kidney disease, are pregnant or breastfeeding, or are under 18, ask a doctor or dietitian first.',
    prTable: 'Daily protein in grams by body weight', prShort: ['No training', 'Exercise', 'Muscle', 'Fat loss'], prW: 'Weight', sources: 'Sources',
  },
};
// These pages write Arabic with Western digits.
const plain = (s) => s.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const field = (name, label, value = '') => `<label class="f">${label}<input name="${name}" type="text" inputmode="decimal" autocomplete="off" maxlength="6" value="${value}" /></label>`;
const radios = (name, label, options) => `<fieldset><legend>${label}</legend><div class="opts">${options.map(([v, text], i) => `<label><input type="radio" name="${name}" value="${v}"${i ? '' : ' checked'} />${text}</label>`).join('')}</div></fieldset>`;
const rows = (list) => `<dl>${list.map((l) => `<div><dt>${l}</dt><dd>—</dd></div>`).join('')}</dl>`;
const section = (title, form, script) => plain(`
      <section class="sec">
        <style>${CSS}</style>
        <h2>${title}</h2>
        <form class="calc">${form}</form>`) + `
        <script>
          (function () {
            var form=document.currentScript.previousElementSibling,read=${readNumber},mark=${markBad},wait;
            function el(n){return form.elements[n]}
            function put(s,v){form.querySelector(s).textContent=v}
            function big(v){var b=form.querySelector(".big");b.textContent=v||"—";b.toggleAttribute("data-empty",!v)}
            function say(v){clearTimeout(wait);wait=setTimeout(function(){put(".sr",v)},800)}
            ${script}
            form.addEventListener("input",draw);form.addEventListener("submit",function(e){e.preventDefault()});draw();
          })();
        </script>
      </section>`;

export function oneRepMaxWidget(lang) {
  const t = T[lang];
  const reps = Object.entries(REP_SHARE);
  return section(t.rmH, `
          <div class="in"><div class="grid">${field('w', t.weight, 80)}<label class="f">${t.reps}<select name="r">${Array.from({ length: 12 }, (_, i) => `<option${i === 4 ? ' selected' : ''}>${i + 1}</option>`).join('')}</select></label></div>
            ${radios('u', t.unit, [['kg', t.kg], ['lb', t.lb]])}
            <p class="f">${t.rmNote}</p></div>
          <div class="out"><p>${t.max}</p><p class="big" data-empty>—</p><p class="say">${t.rmStart}</p>${rows([t.brzycki])}
            <table><caption>${t.table}</caption><thead><tr><th scope="col">${t.reps}</th><th scope="col">${t.share}</th><th scope="col">${t.load}</th></tr></thead><tbody>${reps.map(([r, p]) => `<tr><td>${r}</td><td>${p}%</td><td>—</td></tr>`).join('')}</tbody></table><p class="sr" role="status"></p></div>`, `
            var max=${oneRepMax},T=${JSON.stringify({ digits: t.digits, max: t.max, start: t.rmStart, epley: t.epley, kg: t.kg, lb: t.lb })},P=${JSON.stringify(reps.map(([, p]) => p))};
            function draw(){
              var bad=mark(form,read),m=bad?null:max(read(el("w").value),+el("r").value),u=" "+T[el("u").value],step=el("u").value==="kg"?2:1;
              function n(x){return (Math.round(x*step)/step).toLocaleString("en-US")+u}
              big(m&&n(m.epley));put(".say",bad?T.digits:m?T.epley:T.start);put("dd",m?n(m.brzycki):"—");
              form.querySelectorAll("tbody td:last-child").forEach(function(c,i){c.textContent=m?n(m.epley*P[i]/100):"—"});
              say(bad?T.digits:m?T.max+": "+n(m.epley):"");
            }`);
}

export function caloriesWidget(lang) {
  const t = T[lang];
  const levels = [1.2, 1.375, 1.55, 1.725];
  return section(t.calH, `
          <div class="in">${radios('sex', t.sex, [['male', t.male], ['female', t.female]])}
            <div class="grid">${field('age', t.age)}${field('cm', t.height)}${field('kg', t.body)}</div>
            <label class="f">${t.act}<select name="act">${levels.map((v, i) => `<option value="${v}"${i === 2 ? ' selected' : ''}>${t.acts[i]}</option>`).join('')}</select></label>
            ${radios('goal', t.goal, [['keep', t.keep], ['lose', t.lose], ['gain', t.gain]])}</div>
          <div class="out"><p>${t.day}</p><p class="big" data-empty>—</p><p class="say">${t.calStart}</p>${rows([t.protein, t.carbs, t.fat, t.keepAt, t.rest])}
            <p class="note">${t.calNote}</p><p class="sr" role="status"></p></div>`, `
            var calc=${dailyCalories},T=${plain(JSON.stringify({ digits: t.digits, day: t.day, kcal: t.kcal, g: t.g, start: t.calStart, range: t.calRange }))};
            function draw(){
              var p={sex:el("sex").value,goal:el("goal").value,activity:+el("act").value,age:read(el("age").value),cm:read(el("cm").value),kg:read(el("kg").value)};
              var bad=mark(form,read),r=bad?null:calc(p),all=!bad&&p.age&&p.cm&&p.kg,k=function(n){return n.toLocaleString("en-US")+" "+T.kcal},g=function(n){return n+" "+T.g};
              big(r&&k(r.kcal));put(".say",bad?T.digits:r?"":all?T.range:T.start);
              var v=r?[g(r.protein),g(r.carbs),g(r.fat),k(r.keep),k(r.rest)]:[];
              form.querySelectorAll("dd").forEach(function(d,i){d.textContent=v[i]||"—"});
              say(bad?T.digits:r?T.day+": "+k(r.kcal):all?T.range:"");
            }`);
}

export const PROTEIN_SOURCES = [
  ['EFSA 2012: 0.83 g/kg', 'https://www.efsa.europa.eu/en/press/news/120209', 'الهيئة الأوروبية لسلامة الأغذية 2012: 0.83 جرام لكل كيلو'],
  ['US Dietary Reference Intakes: 0.8 g/kg', 'https://www.nationalacademies.org/index.php/cdn/materials/9fb9fae6-337c-4b7c-9821-2c81d1f65ad0', 'المراجع الغذائية الأمريكية: 0.8 جرام لكل كيلو'],
  ['ISSN position stand (Jäger 2017): 1.4 to 2.0 g/kg', 'https://pubmed.ncbi.nlm.nih.gov/28642676/', 'موقف الجمعية الدولية للتغذية الرياضية 2017: من 1.4 إلى 2.0'],
  ['Morton 2018 meta-analysis: 1.6 g/kg, up to 2.2', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5867436/', 'مراجعة مورتون 2018: نحو 1.6 جرام لكل كيلو، وحتى 2.2'],
  ['Longland 2016 trial: 2.4 g/kg in a calorie deficit', 'https://pubmed.ncbi.nlm.nih.gov/26817506/', 'تجربة لونغلاند 2016: 2.4 جرام لكل كيلو مع نقص السعرات'],
];

/** The weights in the table a reader gets without JavaScript. */
export const PROTEIN_WEIGHTS = [50, 60, 70, 80, 90, 100, 110];

const PTABLE_CSS = `
.ptable{width:100%;border-collapse:collapse;font-size:.85rem;font-variant-numeric:tabular-nums}
.ptable th,.ptable td{padding:10px 2px;border-bottom:1px solid var(--line);text-align:center;font-weight:400}
.ptable thead th{color:var(--soft);vertical-align:bottom}.ptable tbody th{font-weight:700;white-space:nowrap}
.ptable td{white-space:nowrap}
.psrc{margin:0;padding-inline-start:20px}.psrc a{display:block;padding:11px 0;overflow-wrap:anywhere}`;

export function proteinWidget(lang) {
  const t = T[lang];
  const goals = Object.keys(PROTEIN_FACTORS);
  const dash = (r) => `<bdi dir="ltr">${r[0]}–${r[1]}</bdi>`;
  return section(t.prH, `
          <div class="in"><div class="grid">${field('kg', t.body)}</div>
            <label class="f">${t.prGoal}<select name="goal">${goals.map((g, i) => `<option value="${g}"${g === 'muscle' ? ' selected' : ''}>${t.prGoals[i]}</option>`).join('')}</select></label></div>
          <div class="out"><p>${t.prDay}</p><p class="big" data-empty>—</p><p class="say">${t.prStart}</p>${rows([t.three, t.four])}
            <p class="note">${t.prNote}</p><p class="sr" role="status"></p></div>`, `
            var calc=${dailyProtein},F=${JSON.stringify(PROTEIN_FACTORS)},T=${JSON.stringify({ digits: t.digits, day: t.prDay, g: t.g, to: t.to, start: t.prStart, range: t.prRange })};
            function draw(){
              var bad=mark(form,read),kg=bad?0:read(el("kg").value),r=bad?null:calc(kg,F[el("goal").value]),g=function(v){return v[0]+T.to+v[1]+" "+T.g};
              big(r&&g(r.day));put(".say",bad?T.digits:r?"":kg?T.range:T.start);
              var v=r?[g(r.three),g(r.four)]:[];
              form.querySelectorAll("dd").forEach(function(d,i){d.textContent=v[i]||"—"});
              say(bad?T.digits:r?T.day+": "+g(r.day):kg?T.range:"");
            }`) + `
      <section class="sec">
        <style>${PTABLE_CSS}</style>
        <h2>${t.prTable}</h2>
        <table class="ptable"><thead><tr><th scope="col">${t.prW} (${t.kg})</th>${t.prShort.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${PROTEIN_WEIGHTS.map((kg) => `<tr><th scope="row">${kg}</th>${goals.map((g) => `<td>${dash(dailyProtein(kg, PROTEIN_FACTORS[g]).day)}</td>`).join('')}</tr>`).join('')}</tbody></table>
      </section>
      <section class="sec">
        <h2>${t.sources}</h2>
        <ul class="psrc">${PROTEIN_SOURCES.map(([en, url, ar]) => `<li><a href="${url}" rel="noopener">${lang === 'ar' ? ar : en}</a></li>`).join('')}</ul>
      </section>`;
}

export const WIDGETS = { 'one-rep-max-calculator': oneRepMaxWidget, 'calorie-calculator': caloriesWidget, 'protein-calculator': proteinWidget };
