// The Ramadan 2027 workout plan, features/ramadan-workout-plan.html and features/en/. plan-pages.mjs writes it
// with the plans. Its week is the 3 day full body plan from content/plans.json with the sets cut to SETS, so
// nothing about the exercises is typed here.
//
// The title carries the year and the text carries the dates: rebuild both for Ramadan 2028.
//
// A health number here has a source that was opened and is linked on the page (SOURCES). What is our own
// suggestion is said to be ours.
import zlib from 'node:zlib';
import { DATA, figure, hero, section } from './build-exercises.mjs';
import { BASE, cards, cta, esc, faqHtml, featureUrl, graph, shell } from './components.mjs';
import { FEATURES, UI } from './features-data.mjs';
import { PLAN_UI, PLANS } from './plan-words.mjs';
import { DAYS, WEEKS } from './plan-data.mjs';

export const RAMADAN = 'ramadan-workout-plan';
const FROM = '3-day-full-body-workout';
/** Our choice: at most this many sets of each exercise. */
const SETS = 2;

const base = WEEKS.find((p) => p.slug === FROM);
const byId = new Map(DATA.exercises.map((e) => [e.id, e]));
const keys = [...new Set(Object.values(base.week))];
const cut = (key) => DAYS[key].moves.map((m) => ({ ...m, sets: Math.min(m.sets, SETS) }));
const weekSets = (moves) => Object.values(base.week).reduce((sum, k) => sum + moves(k).reduce((n, m) => n + m.sets, 0), 0);

/** The base plan's app link with the same cut. Level 0 (stored), so every Node version writes the same bytes. */
function appLink(lang, group) {
  const plan = JSON.parse(zlib.inflateSync(Buffer.from(base.link[lang].split('routine/1')[1], 'base64url')));
  for (const r of plan.routines) {
    r.group = group;
    for (const e of r.exercises) {
      e.plan = e.plan.slice(0, SETS);
      e.sets = e.plan.length;
    }
  }
  return `hadeed://routine/1${zlib.deflateSync(JSON.stringify(plan), { level: 0 }).toString('base64url')}`;
}

const SOURCES = {
  timing: 'https://doi.org/10.1123/ijspp.2022-0268',
  timing8: 'https://doi.org/10.3389/fnut.2024.1439738',
  volume: 'https://doi.org/10.1055/s-0033-1353216',
  performance: 'https://doi.org/10.1007/s40279-020-01257-0',
  sleep: 'https://doi.org/10.1111/jsr.13503',
  water: 'https://doi.org/10.1123/ijsnem.22.4.267',
  morton: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5867436/',
  issn: 'https://pubmed.ncbi.nlm.nih.gov/28642676/',
};

export const WORDS = {
  en: {
    name: 'Ramadan workout plan', group: 'Ramadan',
    title: 'Ramadan Workout Plan 2027: Best Time and Schedule | Hadeed',
    description: 'Ramadan workout plan for 2027: when to train while fasting, a 3 day gym schedule with fewer sets, protein, water, sleep and who should ask a doctor.',
    h1: 'Ramadan workout plan 2027',
    lede: 'Lift 1 to 2 hours after iftar or after taraweeh if you can. Train three days a week, do fewer sets and keep the weight. Ramadan 2027 is expected from Monday 8 February to about 9 March by calculation; the official announcement may be a day later.',
    timeH: 'Best Ramadan workout time', timeHead: ['When', 'What to do', 'Who it suits'],
    times: [
      ['1 to 2 hours after iftar, or after taraweeh', 'Your main option for heavy lifting: the plan below', 'Most people. You have eaten and can drink between sets.'],
      ['45 to 60 minutes before iftar', 'Light work only: a short session well below your usual weight, or a walk', 'People who cannot train at night and want to eat straight after.'],
      ['Before suhoor', 'A normal or shortened session, then suhoor', 'People who are awake late anyway and still get enough sleep.'],
    ],
    timeNote: 'These three windows are our suggestion. One research group compared lifting while fasting, late in the afternoon, with lifting after eating, late in the evening, and published two reports. We read none that tested training before suhoor.',
    studyH: 'What the studies found',
    studies: [
      ['timing', 'Forty men did whole body lifting 4 days a week through Ramadan. Neither group lost strength or muscle size. Only the group that trained after eating gained significantly on the squat and deadlift.', 'Timing of resistance training during Ramadan (2023)'],
      ['timing8', 'The same research group reported an 8 week trial that 37 men finished, so read these two as one line of evidence. Training at 20:00 to 22:00 after eating did better for squat and deadlift strength than training at 16:00 to 18:00 while fasting. The authors call both safe for the healthy men studied.', 'Time of day and strength during Ramadan (2024)'],
      ['performance', 'A review of 11 studies found strength, jump height and aerobic performance unchanged by Ramadan fasting. Sprint power went down.', 'Ramadan fasting and physical performance, meta-analysis (2020)'],
    ],
    weekH: 'Ramadan workout schedule: 3 days a week',
    from: (after, before) => `This is our <a href="${featureUrl('en', FROM)}">3 day full body workout</a> with no more than ${SETS} sets of any exercise. That is ${after} sets a week in place of ${before}.`,
    dayHead: ['Exercise', 'Sets and reps', 'Rest'],
    warm: 'Warm up first. Stop each set with about two reps left in you.',
    changeH: 'What to change from your normal routine',
    changes: [
      ['volume', 'Do fewer sets. In a study of 20 young footballers, those who went from 4 sets of each exercise to 3 during Ramadan gained more strength and power than those who kept 4. Cutting to 2 here is our choice, and it is a bigger cut than the one tested.', 'Reduced training volume during Ramadan (2014)'],
      [null, 'Keep the weight you normally lift, as long as your form holds. If a set turns into a grind, lower it. This is our advice.'],
      ['morton', 'Get your protein between iftar and suhoor. A review of 49 studies found that muscle gain from lifting stopped improving, on average, above about 1.6 grams per kilo of body weight a day.', 'Protein and resistance training, meta-analysis (2018)'],
      ['issn', 'Split it into servings. The sports nutrition position stand suggests 20 to 40 grams in each. Two meals alone may not reach your total, so add a serving between iftar and suhoor.', 'ISSN position stand on protein (2017)'],
      ['water', 'Drink water across the whole evening and at suhoor. In a study of bodybuilders who trained through Ramadan, blood and urine tests of those fasting showed signs of dehydration and reduced kidney function.', 'Training and dehydration in Ramadan (2012)'],
      ['sleep', 'Protect your sleep. People who kept training through Ramadan slept less and worse, and napped longer. Plan a fixed block of night sleep and a short nap if you need one.', 'Sleep in athletes during Ramadan, meta-analysis (2022)'],
    ],
    toolsH: 'Work out your protein and calories',
    careH: 'Who should not train while fasting',
    care: [
      'Ask a doctor before Ramadan if you have diabetes, are pregnant or breastfeeding, have kidney or heart disease, take medicine at fixed hours, or are ill.',
      'If you feel dizzy, faint or unwell during a session, stop, and ask a doctor.',
    ],
    appH: 'How Hadeed helps in Ramadan',
    app: [
      'Add this plan to the app with the button under the week, with the sets already cut.',
      'Log each set and see what you lifted last time, so you can keep the weight.',
      'The rest timer starts by itself.',
      'From version 1.16, from ten days before Ramadan you can pick a training time around iftar, get a reminder on your training days and show meals as suhoor and iftar.',
      'The food diary shows the calories left today with protein, carbs and fat. It works offline, on iPhone.',
    ],
    add: 'Add the Ramadan plan to Hadeed',
    faq: [
      ['What is the best Ramadan workout time?', 'For heavy lifting, 1 to 2 hours after iftar or after taraweeh. Before iftar, keep it light and short. This is our suggestion, based on research where men who lifted after eating gained more strength.'],
      ['What is a good Ramadan workout split?', 'Three full body days, such as Monday, Wednesday and Friday. Each muscle still gets trained if you miss one. If you already follow a split, keep it and cut the sets.'],
      ['Can I lose weight with a workout in Ramadan?', 'Weight loss comes from eating less energy than you use over the month. Training helps you keep your muscle. Check your calories for the whole day, iftar and suhoor together.'],
      ['Can I lift weights while fasting?', 'The healthy men in the two reports above did, late in the afternoon, without losing strength. The one that measured muscle size found no loss there either. Neither report tested women. If you have a health condition, ask a doctor first.'],
      ['Should I work out before iftar?', 'It works for light training, and you can eat right after. You cannot drink during the session, so keep it short and stop if you feel dizzy.'],
      ['Should I do cardio in Ramadan?', 'Easy walking is fine for most healthy people, before or after iftar. Leave hard sprints for after you have eaten and had water, or for after Ramadan.'],
    ],
    moreH: 'Keep going',
  },
  ar: {
    name: 'جدول تمارين رمضان', group: 'رمضان',
    title: 'جدول تمارين رمضان 2027 في الجيم وأفضل وقت | حديد',
    description: 'جدول تمارين جيم في رمضان 2027: أفضل وقت للتمرين قبل الإفطار أو بعده، 3 أيام بمجموعات أقل، البروتين والماء والنوم، ومن عليه أن يسأل الطبيب.',
    h1: 'جدول تمارين رمضان 2027 في الجيم',
    lede: 'تمارين الحديد الثقيلة أنسب بعد الإفطار بساعة إلى ساعتين أو بعد التراويح. تمرّن ثلاثة أيام في الأسبوع، وقلّل المجموعات وحافظ على الوزن. ويُتوقع أن يمتد رمضان 2027 من الاثنين 8 فبراير إلى نحو 9 مارس حسب الحساب الفلكي، وقد يتأخر الإعلان الرسمي يومًا.',
    timeH: 'أفضل وقت للتمرين في رمضان', timeHead: ['الوقت', 'ماذا تتمرن', 'يناسب من؟'],
    times: [
      ['بعد الإفطار بساعة إلى ساعتين، أو بعد التراويح', 'الخيار الأساسي للأوزان الثقيلة: الجدول أدناه', 'أغلب الناس، فقد أكلت وتستطيع الشرب بين المجموعات.'],
      ['قبل الإفطار بمدة 45 إلى 60 دقيقة', 'تمرين خفيف فقط: جلسة قصيرة بأوزان أقل كثيرًا من المعتاد، أو مشي', 'من لا يستطيع التمرن ليلًا ويريد أن يأكل بعد التمرين مباشرة.'],
      ['قبل السحور', 'جلسة عادية أو مختصرة، ثم السحور', 'من يسهر أصلًا ويأخذ مع ذلك كفايته من النوم.'],
    ],
    timeNote: 'هذه الأوقات الثلاثة اقتراح منا. قارن فريق بحثي واحد بين رفع الأوزان صائمًا في آخر النهار ورفعها بعد الأكل في المساء، ونشر في ذلك تقريرين. ولم نقرأ دراسة اختبرت التمرين قبل السحور.',
    studyH: 'ماذا وجدت الدراسات؟',
    studies: [
      ['timing', 'تمرّن أربعون رجلًا بالأوزان للجسم كله 4 أيام في الأسبوع طوال رمضان. لم تخسر أي من المجموعتين قوة ولا حجمًا عضليًا. والمجموعة التي تمرنت بعد الأكل وحدها زادت قوتها زيادة واضحة إحصائيًا في السكوات والرفعة المميتة.', 'دراسة توقيت تمارين المقاومة في رمضان (2023)'],
      ['timing8', 'نشر الفريق نفسه تجربة مدتها 8 أسابيع أكملها 37 رجلًا، فاعتبر الدراستين دليلًا واحدًا. وفيها كان التمرين من الثامنة إلى العاشرة مساءً بعد الأكل أفضل لقوة السكوات والرفعة المميتة من التمرين من الرابعة إلى السادسة عصرًا أثناء الصيام. ويرى الباحثون أن الوقتين كليهما آمن للرجال الأصحاء الذين شاركوا.', 'دراسة وقت التمرين والقوة في رمضان (2024)'],
      ['performance', 'وجدت مراجعة شملت 11 دراسة أن صيام رمضان لم يغيّر القوة ولا ارتفاع القفز ولا اللياقة الهوائية، لكن قدرة العدو السريع انخفضت.', 'صيام رمضان والأداء البدني: تحليل تلوي (2020)'],
    ],
    weekH: 'جدول تمارين جيم في رمضان: 3 أيام في الأسبوع',
    from: (after, before) => `هذا هو <a href="${featureUrl('ar', FROM)}">جدول 3 أيام للمبتدئين</a> نفسه، بما لا يزيد على مجموعتين لكل تمرين، فيصبح ${after} مجموعة في الأسبوع بدلًا من ${before}.`,
    dayHead: ['التمرين', 'المجموعات والتكرارات', 'الراحة'],
    warm: 'ابدأ بالإحماء، وأنهِ كل مجموعة وأنت قادر على تكرارين تقريبًا.',
    changeH: 'ما الذي تغيّره عن برنامجك المعتاد؟',
    changes: [
      ['volume', 'قلّل عدد المجموعات. في دراسة على 20 لاعب كرة قدم شابًا، زادت القوة والقدرة عند من خفّضوا مجموعات كل تمرين في رمضان من 4 إلى 3 أكثر ممن بقوا على 4. أما النزول إلى مجموعتين هنا فاختيارنا، وهو تخفيض أكبر مما اختبرته الدراسة.', 'تقليل حجم التمرين في رمضان (2014)'],
      [null, 'حافظ على الوزن الذي ترفعه عادةً ما دام أداؤك سليمًا، وخفّفه إن صارت المجموعة شاقة جدًا. وهذه نصيحتنا.'],
      ['morton', 'خذ حاجتك من البروتين بين الإفطار والسحور. وجدت مراجعة جمعت 49 دراسة أن مكسب العضل من تمارين الأوزان يتوقف في المتوسط عن الزيادة فوق نحو 1.6 جرام لكل كيلو من وزن الجسم في اليوم.', 'البروتين وتمارين المقاومة: تحليل تلوي (2018)'],
      ['issn', 'وزّع البروتين على حصص. تقترح الجمعية الدولية للتغذية الرياضية من 20 إلى 40 جرامًا في الحصة. وقد لا تكفي وجبتان لبلوغ حاجتك، فأضف حصة بين الإفطار والسحور.', 'بيان الجمعية الدولية للتغذية الرياضية عن البروتين (2017)'],
      ['water', 'اشرب الماء على امتداد المساء وعند السحور. في دراسة على لاعبي كمال أجسام استمروا في التمرين خلال رمضان، ظهرت في تحاليل الدم والبول لدى الصائمين علامات الجفاف وتراجع وظائف الكلى.', 'التمرين والجفاف في رمضان (2012)'],
      ['sleep', 'احرص على نومك. من استمروا في التمرين خلال رمضان قلّ نومهم وساءت جودته وطالت قيلولتهم. حدد ساعات ثابتة للنوم ليلًا، وخذ قيلولة قصيرة إن احتجت.', 'النوم عند الرياضيين في رمضان: تحليل تلوي (2022)'],
    ],
    toolsH: 'احسب بروتينك وسعراتك',
    careH: 'من عليه أن يسأل الطبيب قبل التمرين صائمًا؟',
    care: [
      'تجب استشارة الطبيب قبل رمضان في هذه الحالات: السكري، والحمل والرضاعة، وأمراض الكلى والقلب، وتناول دواء في مواعيد ثابتة، وأي مرض حالي.',
      'إن شعرت بدوار أو إغماء أو تعب غير معتاد أثناء التمرين، فتوقف واسأل طبيبًا.',
    ],
    appH: 'كيف يساعدك حديد في رمضان؟',
    app: [
      'أضف هذا الجدول إلى التطبيق بالزر أسفل الأسبوع، بمجموعاته المخففة.',
      'سجّل كل مجموعة وشاهد ما رفعته آخر مرة، فتحافظ على وزنك.',
      'مؤقت الراحة يبدأ تلقائيًا.',
      'بدءًا من الإصدار 1.16، وقبل رمضان بعشرة أيام، يمكنك اختيار وقت للتمرين حول الإفطار، فيصلك تذكير في أيام تمرينك، وتظهر الوجبات باسم السحور والإفطار.',
      'يوميات الطعام تعرض السعرات المتبقية لك اليوم مع البروتين والكربوهيدرات والدهون. ويعمل التطبيق بدون إنترنت على الآيفون.',
    ],
    add: 'أضف جدول رمضان إلى حديد',
    faq: [
      ['ما أفضل وقت لتمارين رمضان: قبل الإفطار أم بعده؟', 'للأوزان الثقيلة: بعد الإفطار بساعة إلى ساعتين أو بعد التراويح. وقبل الإفطار اجعل التمرين خفيفًا وقصيرًا. هذا اقتراحنا، استنادًا إلى أبحاث زادت فيها القوة أكثر عند من تمرنوا بعد الأكل.'],
      ['ما أفضل جدول تمارين في رمضان؟', 'ثلاثة أيام للجسم كله، مثل الاثنين والأربعاء والجمعة، فإن فاتك يوم بقيت كل عضلة قد تمرنت. وإن كنت تتبع تقسيمًا آخر فأبقِه وقلّل المجموعات.'],
      ['هل تمارين رمضان لإنقاص الوزن مفيدة؟', 'ينقص الوزن حين تأكل طوال الشهر سعرات أقل مما تحرق، والتمرين يساعدك على الحفاظ على العضل. احسب سعرات اليوم كله، الإفطار والسحور معًا.'],
      ['هل أستطيع أداء تمارين الحديد في رمضان وأنا صائم؟', 'تمرّن الرجال الأصحاء في الدراستين المذكورتين أعلاه وهم صائمون في آخر النهار، ولم يخسروا قوة. والدراسة التي قاست حجم العضلات لم تجد فيه نقصًا. ولم تشمل أي منهما نساءً. وإن كانت لديك حالة صحية فاسأل طبيبًا أولًا.'],
      ['هل أتمرن قبل الإفطار في رمضان؟', 'يصلح ذلك للتمرين الخفيف، ثم تفطر بعده مباشرة. لن تشرب أثناء التمرين، فاجعله قصيرًا وتوقف إن شعرت بدوار.'],
      ['هل أمارس الكارديو في رمضان؟', 'المشي الخفيف مناسب لأغلب الأصحاء قبل الإفطار أو بعده. أما العدو السريع فأجّله إلى ما بعد الأكل والشرب، أو إلى ما بعد رمضان.'],
    ],
    moreH: 'تابع من هنا',
  },
};

/** The card other pages link this one with. */
export const ramadanCard = (lang) => ({ href: featureUrl(lang, RAMADAN), title: `${WORDS[lang].name} 2027`, text: lang === 'ar' ? 'أفضل وقت للتمرين وأنت صائم، وجدول 3 أيام بمجموعات أقل.' : 'When to train while fasting, and a 3 day week with fewer sets.' });

const table = (heads, rows) => `<table class="plan"><thead><tr>${heads.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody></table>`;
const list = (items) => `<ul class="how">${items.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`;
const sourced = (items) => `<ul class="how">${items.map(([key, text, label]) => `<li>${esc(text)}${key ? ` <a href="${SOURCES[key]}" rel="noopener">${esc(label)}</a>` : ''}</li>`).join('')}</ul>`;

export function ramadanPage(lang) {
  const ui = UI[lang], t = PLAN_UI[lang], c = WORDS[lang];
  const url = featureUrl(lang, RAMADAN);
  const trail = [[ui.brand, BASE], [t.hub, featureUrl(lang, 'workout-plans')], [c.name, url]];
  const feature = (slug) => {
    const f = FEATURES.find((x) => x.slug === slug)[lang];
    return { href: featureUrl(lang, slug), title: f.name, text: f.lede };
  };
  const dayNumber = (key) => keys.indexOf(key) + 1;
  const dayName = (key) => DAYS[key].name[lang];
  const exerciseLink = (e) => `<a href="${BASE}/exercises${lang === 'ar' ? '' : '/en'}/${e.slug}">${esc(e.name[lang])}</a>`;
  const exerciseRow = (m) => {
    const [dose, rest] = t.dose(m).split('\n');
    return [exerciseLink(byId.get(m.id)), esc(dose), esc(rest.replace(/^(rest|راحة) /, ''))];
  };
  const body = [
    hero(lang, { trail: [trail[0], trail[1], [c.name]], h1: c.h1, text: c.lede, campaign: RAMADAN, medium: 'plan_page', aside: figure(lang, byId.get(DAYS[keys[0]].moves[0].id)).replace('fetchpriority="high"', 'loading="lazy"') }),
    section(c.timeH, `${table(c.timeHead, c.times.map((r) => r.map(esc)))}
        <p>${esc(c.timeNote)}</p>`),
    section(c.studyH, sourced(c.studies)),
    section(c.weekH, `<p>${c.from(weekSets(cut), weekSets((k) => DAYS[k].moves))}</p>
        ${table([t.day, t.session], [1, 2, 3, 4, 5, 6, 7].map((d) => {
    const key = base.week[d];
    return [t.weekdays[d], key ? `<a href="#day-${dayNumber(key)}">${esc(dayName(key))}</a>` : `<span class="off">${esc(t.rest)}</span>`];
  }))}
        <p>${esc(c.warm)}</p>
        <div class="plan-do">
          <button type="button" class="plan-print" hidden>${esc(t.print)}</button>
          <a class="plan-add" href="${appLink(lang, c.group)}" data-place="plan-link">${esc(c.add)}</a>
        </div>
        <p class="meta plan-hint">${esc(t.addHint)}</p>`),
    ...keys.map((key, i) => section(dayName(key), table(c.dayHead, cut(key).map(exerciseRow)), `day-${i + 1}`)),
    section(c.changeH, sourced(c.changes)),
    section(c.toolsH, cards(['protein-calculator', 'calorie-calculator'].map(feature))),
    section(c.careH, list(c.care)),
    section(c.appH, list(c.app)),
    `      ${faqHtml({ faqH: t.faqH }, c.faq)}`,
    section(c.moreH, cards([
      { href: featureUrl(lang, FROM), title: PLANS[FROM][lang].name, text: PLANS[FROM][lang].lede },
      feature('beginner-workout-plan'),
      { href: featureUrl(lang, 'workout-plans'), title: t.hub, text: t.hubLede },
    ])),
    `      <p class="printed">${esc(t.printed)}</p>`,
  ].join('\n\n');
  return shell(lang, ui, {
    title: c.title, description: c.description, url, altUrl: featureUrl(lang === 'ar' ? 'en' : 'ar', RAMADAN), body,
    after: cta(lang, ui, RAMADAN, 'plan_page'), styles: ['exercise.css', 'plan.css'], scripts: ['figures.js', 'plan.js'],
    source: 'scripts/build-features.mjs from scripts/ramadan-page.mjs and content/plans.json',
    graphNodes: graph(lang, ui, { url, title: c.title, description: c.description, trail, faq: c.faq }),
  });
}
