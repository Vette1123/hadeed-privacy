// The words around the workout plans (scripts/plan-pages.mjs), Arabic and English. The plans themselves, their
// days, sets, reps and rest, come from the app (content/plans.json), so nothing here repeats a number of theirs.
//
// WHAT A PAGE MAY SAY: how the plan is put together, who it fits, and what the app does with it. No promise of
// kilos lost or muscle gained.
import { countAr } from './exercise-words.mjs';

/** 2 -> "مجموعتان", 3 -> "3 مجموعات", 12 -> "12 مجموعة". */
const arCount = (n, one, two, few, many) => (n === 1 ? one : n === 2 ? two : n <= 10 ? `${n} ${few}` : `${n} ${many}`);

export const PLAN_UI = {
  en: {
    hub: 'Workout plans',
    hubTitle: 'Free Workout Plans for the Gym and Home | Hadeed',
    hubH1: 'Workout plans for the gym and for home',
    hubDescription: 'Nine free weekly workout plans, from 2 to 6 days: full body, upper lower, push pull legs, home, dumbbell and band. Pictures, sets, reps and rest for each day.',
    hubLede: 'Pick the number of days you can train, or what you have to train with. Each plan lists its exercises day by day with pictures, sets, reps and rest.',
    gymH: 'At the gym, by days a week', homeH: 'At home', pickH: 'Which plan should you pick?',
    pick: [
      'Go by the days you will really train, not the days you wish you had. A 3 day plan you finish every week gives you more training than a 6 day plan you leave half done.',
      'New to the gym? Take a full body plan. You repeat the same lifts often, so you learn them faster, and one missed day does not cost you a muscle.',
      'After a few months of steady training, a split gives each muscle more sets on its day. Upper lower fits four days. Push pull legs fits three, or six if you want to repeat the split.',
      'No gym? The no equipment plan needs a floor, a wall and something sturdy to put your hands on. A pair of dumbbells or a set of bands makes the pulling exercises much easier to train.',
    ],
    equipment: { Dumbbell: 'dumbbells', Cable: 'cables', Machine: 'machines', Barbell: 'a barbell', Band: 'resistance bands' }, nothing: 'No equipment',
    days: 'Days a week', time: 'Each session', level: 'For', gear: 'Needs',
    levels: { new: 'Beginners', past: 'People past the first months' },
    minutes: (a, b) => (a === b ? `About ${a} minutes` : `${a} to ${b} minutes`),
    card: (d, a, b) => `${d} days a week, ${a === b ? a : `${a}\u00a0to\u00a0${b}`}\u00a0minutes each`,
    print: 'Print or save as PDF', add: 'Add this plan to Hadeed',
    addHint: 'Adding the plan needs Hadeed on this phone. No app yet? Install it from this page, then come back and tap the button.',
    printed: 'From Hadeed, a free offline workout app for iPhone: hadeed.mohamedgado.com',
    weekH: 'The week', day: 'Day', session: 'Session', length: 'Length', rest: 'Rest', min: (n) => `${n} min`,
    weekdays: ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    weekNote: 'The days are a suggestion. Move them to suit your week and keep the order, with a day of rest where the table has one.',
    dayH: (n, weekday, name) => `Day ${n}, ${weekday}: ${name}`,
    dayAgain: (n, weekday, name, first) => `Day ${n}, ${weekday}: ${name} again. The same exercises as day ${first}.`,
    dayText: (n, min, muscles) => `${n} exercises, about ${min} minutes with a warm-up. It works the ${muscles}.`,
    // The rest on its own line, and a number never parted from its word.
    dose: (m) => `${m.sets} sets of ${m.sec ? secondsEn(m.sec) : `${m.to ? `${m.reps} to ${m.to}` : m.reps} reps`}\nrest ${secondsEn(m.rest)}`.replace(/(\d+) /g, '$1\u00a0'),
    setsH: 'How much each muscle gets', muscle: 'Muscle', sets: 'Sets a week', times: 'Days a week',
    setsText: 'Counted by the main muscle of each exercise.',
    armsText: 'Rows and pulldowns also train the biceps, and presses train the triceps, so the arms do more than the table shows.',
    onH: 'How to move forward',
    on: [
      'Start with a weight you could lift for two more reps at the end of each set. The first week is for learning the exercises.',
      'When you reach the full number of reps in every set with clean form, add a little weight next time. Where the plan gives a range, that means the top of it. If you fall short, stay at that weight until you get there.',
      'With no weights to add, do more reps or move more slowly, then pick a harder version of the exercise.',
      'Write down what you lifted. You cannot add weight next week if you do not remember this week. A notebook does the job, and so does Hadeed: it shows your last set next to today\'s.',
    ],
    whoH: 'Who this plan is for', faqH: 'Questions', otherH: 'Other plans', inPlansH: 'Used in these plans',
    faq: [
      ['Can I save this plan as a PDF?', 'Yes. Tap "Print or save as PDF" at the top. On a computer choose "Save as PDF" as the printer. On an iPhone tap the share icon at the top of the print screen, then "Save to Files".'],
      ['Does this plan work for women?', 'Yes. The exercises and the sets are the same for women and men. What differs is how hard you make it, and everyone picks that for themselves: hard enough that the last two reps are a struggle, light enough to keep clean form.'],
    ],
  },
  ar: {
    hub: 'جداول التمارين',
    hubTitle: 'جداول تمارين مجانية للجيم والبيت بالصور | حديد',
    hubH1: 'جداول تمارين للجيم والبيت',
    hubDescription: 'تسعة جداول تمارين أسبوعية مجانية من يومين إلى 6 أيام: جسم كامل، علوي وسفلي، بوش بول ليج، منزلية، دمبل وأحبال، بالصور والمجموعات والتكرارات والراحة.',
    hubLede: 'اختر عدد الأيام التي تستطيع التدريب فيها، أو الأدوات المتوفرة لديك. كل جدول يعرض تمارينه يومًا بيوم بالصور والمجموعات والتكرارات والراحة.',
    gymH: 'في الجيم، حسب عدد الأيام', homeH: 'في البيت', pickH: 'أي جدول تختار؟',
    pick: [
      'اختر حسب الأيام التي ستتدرب فيها فعلًا، لا الأيام التي تتمناها. جدول 3 أيام تكمله كل أسبوع أفضل من جدول 6 أيام تترك نصفه.',
      'جديد في الجيم؟ خذ جدول الجسم الكامل. تكرر التمارين نفسها كثيرًا فتتعلمها أسرع، وإن فاتك يوم فلن تخسر عضلة كاملة.',
      'بعد عدة أشهر من الانتظام، يعطي التقسيم كل عضلة مجموعات أكثر في يومها. العلوي والسفلي يناسب أربعة أيام، وبوش بول ليج يناسب ثلاثة أيام، أو ستة إن أردت تكرار التقسيم.',
      'لا تذهب إلى الجيم؟ جدول بدون معدات يحتاج إلى أرضية وجدار وشيء ثابت تسند يديك إليه. ومع زوج دمبل أو أحبال مقاومة تصبح تمارين السحب أسهل بكثير.',
    ],
    equipment: { Dumbbell: 'دمبل', Cable: 'كيبل', Machine: 'أجهزة', Barbell: 'بار', Band: 'أحبال مقاومة' }, nothing: 'لا معدات',
    days: 'الأيام في الأسبوع', time: 'مدة كل يوم', level: 'يناسب', gear: 'يحتاج إلى',
    levels: { new: 'المبتدئين', past: 'من تجاوز أشهره الأولى' },
    minutes: (a, b) => (a === b ? `نحو ${a} دقيقة` : `من ${a} إلى ${b} دقيقة`),
    card: (d, a, b) => `${daysAr(d)} في الأسبوع، ${a === b ? a : `من\u00a0${a}\u00a0إلى\u00a0${b}`}\u00a0دقيقة لكل يوم`,
    print: 'اطبع الجدول أو احفظه PDF', add: 'أضف الجدول إلى حديد',
    addHint: 'إضافة الجدول تحتاج إلى تطبيق حديد على هذا الهاتف. ليس لديك التطبيق؟ ثبّته من هذه الصفحة ثم ارجع واضغط الزر.',
    printed: 'من حديد، تطبيق تمارين مجاني للآيفون يعمل بلا إنترنت: hadeed.mohamedgado.com',
    weekH: 'الأسبوع كاملًا', day: 'اليوم', session: 'التمرين', length: 'المدة', rest: 'راحة', min: (n) => `${n} دقيقة`,
    weekdays: ['', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'],
    weekNote: 'الأيام اقتراح فقط. انقلها إلى ما يناسب أسبوعك وحافظ على الترتيب، مع يوم راحة حيث تجده في الجدول.',
    dayH: (n, weekday, name) => `اليوم ${n}، ${weekday}: ${name}`,
    dayAgain: (n, weekday, name, first) => `اليوم ${n}، ${weekday}: ${name} مرة أخرى، بتمارين اليوم ${first} نفسها.`,
    dayText: (n, min, muscles) => `${countAr(n)}، نحو ${min} دقيقة مع الإحماء. يشغّل ${muscles}.`,
    dose: (m) => `${setsAr(m.sets)} × ${m.sec ? secondsAr(m.sec) : repsAr(m)}\nراحة ${secondsAr(m.rest)}`.replace(/(\d+) /g, '$1\u00a0'),
    setsH: 'نصيب كل عضلة', muscle: 'العضلة', sets: 'المجموعات في الأسبوع', times: 'الأيام في الأسبوع',
    setsText: 'العدد حسب العضلة الأساسية لكل تمرين.',
    armsText: 'تمارين السحب تدرب البايسبس أيضًا، وتمارين الضغط تدرب الترايسبس، لذلك تعمل الذراعان أكثر مما يظهر في الجدول.',
    onH: 'كيف تتقدم',
    on: [
      'ابدأ بوزن تستطيع أن ترفعه تكرارين إضافيين في نهاية كل مجموعة. الأسبوع الأول لتعلّم التمارين.',
      'إذا أكملت عدد التكرارات في كل المجموعات بأداء سليم، فزد الوزن قليلًا في المرة القادمة. وإن كان العدد مدى مثل 8 إلى 12، فالمقصود أعلاه. وإن نقصت تكرارات فابقَ على الوزن نفسه حتى تكملها.',
      'إن لم يكن لديك وزن تزيده، فزد التكرارات أو أبطئ الحركة، ثم انتقل إلى نسخة أصعب من التمرين.',
      'اكتب ما رفعته. لن تزيد الوزن الأسبوع القادم إن نسيت وزن هذا الأسبوع. الدفتر يكفي، وحديد يفعل ذلك أيضًا: يعرض مجموعتك السابقة بجانب مجموعة اليوم.',
    ],
    whoH: 'لمن هذا الجدول؟', faqH: 'أسئلة شائعة', otherH: 'جداول أخرى', inPlansH: 'ضمن هذه الجداول',
    faq: [
      ['هل أستطيع حفظ الجدول PDF؟', 'نعم. اضغط «اطبع الجدول أو احفظه PDF» في أعلى الصفحة. على الحاسوب اختر «حفظ بتنسيق PDF» بدل الطابعة. وعلى الآيفون اضغط أيقونة المشاركة أعلى شاشة الطباعة ثم «حفظ إلى الملفات».'],
      ['هل يناسب هذا الجدول النساء؟', 'نعم. التمارين والمجموعات واحدة للنساء والرجال. الذي يختلف هو مقدار الصعوبة، وكل شخص يختار ما يناسبه: صعب بما يكفي ليصعب آخر تكرارين، وخفيف بما يكفي ليبقى الأداء سليمًا.'],
    ],
  },
};

const secondsEn = (s) => (s < 120 ? `${s} seconds` : `${s / 60} minutes`);
const secondsAr = (s) => ({ 120: 'دقيقتان', 150: 'دقيقتان ونصف', 180: '3 دقائق' })[s] ?? `${s} ثانية`;
const setsAr = (n) => arCount(n, 'مجموعة واحدة', 'مجموعتان', 'مجموعات', 'مجموعة');
const repsAr = (m) => (m.to ? `من ${m.reps} إلى ${arCount(m.to, '', '', 'تكرارات', 'تكرارًا')}` : arCount(m.reps, 'تكرار واحد', 'تكراران', 'تكرارات', 'تكرارًا'));
const daysAr = (n) => arCount(n, 'يوم واحد', 'يومان', 'أيام', 'يومًا');

// `level` picks the word above; `figure` is the exercise whose figure stands beside the title, and on the plan's card.
export const PLANS = {
  '2-day-full-body-workout': {
    place: 'gym', level: 'new', figure: 'dumbbell-goblet-squat',
    en: {
      name: '2 day full body workout', h1: 'A 2 day full body workout plan',
      title: '2 Day Full Body Workout Plan, With Pictures | Hadeed',
      description: 'Two gym sessions a week that cover the whole body. Pictures, sets, reps and rest for every exercise, and a table of the week you can print. Free.',
      lede: 'Two sessions a week, each for the whole body. It fits a full calendar, and it is an easy way to begin.',
      who: [
        'People who can only promise themselves two days, and beginners who want to try the gym without changing their whole week. Each day has one leg press or squat, one press, one pull and some core work, so no big muscle waits a week for its turn.',
        'Leave at least two days between the sessions. When two days feel easy to keep, move to the 3 day plan: it uses the same exercises, so nothing you learned is lost.',
      ],
      faq: [
        ['Is training twice a week enough?', 'It is enough to learn the lifts and to keep adding weight for a good while, because each session trains the whole body. A third day helps once these two are a habit.'],
        ['Can I do cardio on the other days?', 'Yes. Walking or easy cycling between the two sessions is fine. Keep hard running away from the day before you train legs.'],
      ],
    },
    ar: {
      name: 'جدول يومين للجسم كله', h1: 'جدول تمارين يومين في الأسبوع للجسم كله',
      title: 'جدول تمارين يومين في الأسبوع بالصور | حديد',
      description: 'يومان في الجيم كل أسبوع يغطيان الجسم كله، بالصور والمجموعات والتكرارات والراحة لكل تمرين، مع جدول للأسبوع يمكنك طباعته. مجاني.',
      lede: 'يومان في الأسبوع، كل منهما للجسم كله. يناسب الأسبوع المزدحم، وهو بداية سهلة.',
      who: [
        'لمن لا يضمن أكثر من يومين، وللمبتدئ الذي يريد تجربة الجيم دون أن يغير أسبوعه كله. في كل يوم تمرين للأرجل وتمرين ضغط وتمرين سحب وشيء للبطن، فلا تنتظر عضلة كبيرة أسبوعًا كاملًا.',
        'اترك يومين على الأقل بين اليومين. وعندما يصبح اليومان عادة سهلة، انتقل إلى جدول 3 أيام: تمارينه هي نفسها، فلا يضيع شيء مما تعلمته.',
      ],
      faq: [
        ['هل يكفي التمرين مرتين في الأسبوع؟', 'يكفي لتتعلم التمارين وتستمر في زيادة الوزن فترة جيدة، لأن كل يوم يدرب الجسم كله. اليوم الثالث يفيد بعد أن يصبح هذان اليومان عادة.'],
        ['هل أمارس الكارديو في الأيام الأخرى؟', 'نعم. المشي أو الدراجة الخفيفة بين اليومين لا بأس بهما. أبعد الجري القوي عن اليوم الذي يسبق تمرين الأرجل.'],
      ],
    },
  },
  '3-day-full-body-workout': {
    place: 'gym', level: 'new', figure: 'dumbbell-bench-press',
    en: {
      name: '3 day full body workout', h1: 'A 3 day full body workout plan for beginners',
      title: '3 Day Full Body Workout Plan for Beginners | Hadeed',
      description: 'A beginner gym plan for 3 days a week: full body sessions with pictures, sets, reps and rest for every exercise. Print it or open it in the app. Free.',
      lede: 'Three full body sessions with a day of rest between them. If you are new to the gym, start here.',
      who: [
        'Anyone in the first months of training. You train most muscles two or three times a week, so the exercises stop feeling strange quickly, and the dumbbells and machines in it are easier to learn than barbell lifts.',
        'Stay with it while the weights keep going up. When a session starts to feel long, or you want a fourth day, the upper lower split is the next step.',
      ],
      faq: [
        ['How long should a beginner stay on this plan?', 'As long as you still add weight or reps from week to week. For many people that is several months. There is no prize for changing plans early.'],
        ['What if I miss a day?', 'Do it the next day and shift the rest of the week, or skip it. The other two sessions still train the whole body.'],
      ],
    },
    ar: {
      name: 'جدول 3 أيام للمبتدئين', h1: 'جدول تمارين 3 أيام في الأسبوع للمبتدئين',
      title: 'جدول تمارين 3 أيام في الأسبوع للمبتدئين بالصور | حديد',
      description: 'جدول تمارين جيم للمبتدئين 3 أيام في الأسبوع للجسم كله، بالصور والمجموعات والتكرارات والراحة لكل تمرين. اطبعه أو افتحه في التطبيق مجانًا.',
      lede: 'ثلاثة أيام للجسم كله وبين كل يومين يوم راحة. إن كنت جديدًا في الجيم فابدأ من هنا.',
      who: [
        'لكل من هو في أشهره الأولى. تدرب أغلب العضلات مرتين أو ثلاثًا في الأسبوع، فتعتاد التمارين بسرعة، والدمبل والأجهزة فيه أسهل في التعلم من تمارين البار.',
        'ابقَ عليه ما دامت الأوزان تزيد. وعندما يطول التمرين عليك أو تريد يومًا رابعًا، فجدول العلوي والسفلي هو الخطوة التالية.',
      ],
      faq: [
        ['كم يبقى المبتدئ على هذا الجدول؟', 'ما دمت تزيد الوزن أو التكرارات من أسبوع إلى آخر. عند كثير من الناس يعني هذا عدة أشهر. لا فائدة من تغيير الجدول مبكرًا.'],
        ['ماذا أفعل إن فاتني يوم؟', 'تدرب في اليوم التالي وأزح بقية الأسبوع، أو اتركه. اليومان الآخران يدربان الجسم كله أيضًا.'],
      ],
    },
  },
  '3-day-push-pull-legs': {
    place: 'gym', level: 'past', figure: 'barbell-bench-press',
    en: {
      name: '3 day push pull legs', h1: 'A 3 day push pull legs workout plan',
      title: '3 Day Push Pull Legs Workout Plan, With Pictures | Hadeed',
      description: 'Push pull legs in 3 days: chest, shoulders and triceps, then back and biceps, then legs. Pictures, sets, reps and rest for each exercise. Printable, free.',
      lede: 'One day to push, one to pull and one for legs. Each session stays on muscles that work together.',
      who: [
        'People who know the main lifts and want longer work on each muscle than a full body day allows. Push day trains the chest, shoulders and triceps. Pull day trains the back and biceps. Legs get a day of their own.',
        'Most muscles have one day a week here. If you would like to train twice as often, the 6 day version repeats the split with mostly different exercises.',
      ],
      faq: [
        ['Is push pull legs good for beginners?', 'You can follow it, but a full body plan teaches the lifts faster because you repeat them more often. Start there and come back after a few months.'],
        ['I cannot do a pull-up yet. What now?', 'Use the assisted pull-up machine or a cable pulldown for the same sets and reps, and lower the help a little at a time.'],
      ],
    },
    ar: {
      name: 'بوش بول ليج 3 أيام', h1: 'جدول بوش بول ليج 3 أيام: دفع وسحب وأرجل',
      title: 'جدول بوش بول ليج 3 أيام بالصور | حديد',
      description: 'جدول بوش بول ليج (Push Pull Legs) في 3 أيام: صدر وأكتاف وترايسبس، ثم ظهر وبايسبس، ثم أرجل، بالصور والمجموعات والتكرارات والراحة. للطباعة مجانًا.',
      lede: 'يوم للدفع ويوم للسحب ويوم للأرجل. كل يوم يبقى على عضلات تعمل معًا.',
      who: [
        'لمن يعرف التمارين الأساسية ويريد وقتًا أطول لكل عضلة مما يسمح به يوم الجسم الكامل. يوم الدفع للصدر والأكتاف والترايسبس، ويوم السحب للظهر والبايسبس، وللأرجل يومها.',
        'لأغلب العضلات هنا يوم واحد في الأسبوع. إن أردت أن تتدرب ضعف ذلك، فنسخة 6 أيام تعيد التقسيم وأغلب تمارينها مختلفة.',
      ],
      faq: [
        ['هل يناسب بوش بول ليج المبتدئين؟', 'تستطيع أن تتبعه، لكن جدول الجسم الكامل يعلّمك التمارين أسرع لأنك تكررها أكثر. ابدأ به ثم عد إلى هذا بعد عدة أشهر.'],
        ['لا أستطيع أداء العقلة بعد، ماذا أفعل؟', 'استعمل جهاز العقلة المساعِد أو السحب العلوي بالكيبل بالمجموعات والتكرارات نفسها، وقلّل المساعدة شيئًا فشيئًا.'],
      ],
    },
  },
  '4-day-upper-lower-split': {
    place: 'gym', level: 'new', figure: 'leg-press',
    en: {
      name: '4 day upper lower split', h1: 'A 4 day upper lower workout split',
      title: '4 Day Upper Lower Split, With Pictures | Hadeed',
      description: 'A 4 day workout split: two upper body days and two lower body days a week. Every exercise has a picture, sets, reps and rest. Print the plan, free.',
      lede: 'Two days for the upper body and two for the lower. Each half trains twice and rests in between.',
      who: [
        'People coming from a full body plan who want a fourth day, and anyone who wants the chest, back, shoulders, arms and thighs trained twice without living in the gym. The A and B days use different exercises for the same muscles, so you do not repeat a session.',
        'Almost every exercise uses dumbbells, cables or machines, so a beginner who has four free days can start with it too.',
      ],
      faq: [
        ['Can I train four days in a row?', 'Try not to. The plan runs two days, rests one, runs two more, then rests for the weekend. If your week forces it, keep upper and lower alternating.'],
        ['Upper lower or push pull legs?', 'With four days, upper lower: the big muscles get two sessions a week. Push pull legs suits three or six days, where the three days divide evenly.'],
      ],
    },
    ar: {
      name: 'جدول 4 أيام علوي وسفلي', h1: 'جدول تمارين 4 أيام في الأسبوع: علوي وسفلي',
      title: 'جدول تمارين 4 أيام: علوي وسفلي (أبر لور) بالصور | حديد',
      description: 'جدول تمارين جيم 4 أيام في الأسبوع بنظام أبر لور: يومان للجزء العلوي ويومان للسفلي، بالصور والمجموعات والتكرارات والراحة لكل تمرين. للطباعة مجانًا.',
      lede: 'يومان للجزء العلوي ويومان للسفلي. كل نصف يتدرب مرتين ويرتاح بينهما.',
      who: [
        'لمن أنهى جدول الجسم الكامل ويريد يومًا رابعًا، ولمن يريد تدريب الصدر والظهر والأكتاف والذراعين والفخذين مرتين دون أن يعيش في الجيم. يوما A وB يستعملان تمارين مختلفة للعضلات نفسها، فلا تكرر اليوم ذاته.',
        'أغلب تمارينه بالدمبل والكيبل والأجهزة، فالمبتدئ الذي لديه أربعة أيام يستطيع أن يبدأ به أيضًا.',
      ],
      faq: [
        ['هل أتدرب أربعة أيام متتالية؟', 'حاول ألا تفعل. الجدول يومان ثم راحة ثم يومان ثم راحة في نهاية الأسبوع. وإن اضطررت فابقَ على التناوب بين العلوي والسفلي.'],
        ['علوي وسفلي أم بوش بول ليج؟', 'مع أربعة أيام اختر العلوي والسفلي، فالعضلات الكبيرة تأخذ يومين في الأسبوع. أما بوش بول ليج فيناسب ثلاثة أيام أو ستة لأن أيامه الثلاثة تنقسم عليها بالتساوي.'],
      ],
    },
  },
  '5-day-workout-split': {
    place: 'gym', level: 'past', figure: 'barbell-full-squat',
    en: {
      name: '5 day workout split', h1: 'A 5 day workout split: push, pull, legs, upper, lower',
      title: '5 Day Workout Split: Push Pull Legs Upper Lower | Hadeed',
      description: 'A 5 day gym split that trains the big muscles twice a week: push, pull and legs, then upper and lower. Pictures, sets, reps and rest. Printable, free.',
      lede: 'Push, pull and legs in the first half of the week, upper and lower in the second. Most muscles get a hard day and a lighter one.',
      who: [
        'People who train five days and want the big muscles worked twice a week without a sixth day. The first three days use the heavy barbell lifts. The last two use mostly dumbbells, cables and machines, so they are easier to recover from.',
        'If five days turn into four most weeks, take the upper lower split instead. A plan works when you finish it.',
      ],
      faq: [
        ['Does this 5 day split train each muscle twice a week?', 'The chest, back, shoulders, arms and thighs, yes. Push and pull days share the upper body, and the upper day trains it again. Legs get their own day and the lower day. The calves have one day.'],
        ['Where do the rest days go?', 'After legs, and at the end of the week. The three heavy days come together, so the first rest day comes right after them.'],
      ],
    },
    ar: {
      name: 'جدول 5 أيام', h1: 'جدول تمارين 5 أيام في الأسبوع: دفع وسحب وأرجل وعلوي وسفلي',
      title: 'جدول تمارين 5 أيام في الأسبوع بالصور | حديد',
      description: 'جدول تمارين جيم 5 أيام يدرب العضلات الكبيرة مرتين في الأسبوع: دفع وسحب وأرجل ثم علوي وسفلي، بالصور والمجموعات والتكرارات والراحة. للطباعة مجانًا.',
      lede: 'دفع وسحب وأرجل في أول الأسبوع، ثم علوي وسفلي في آخره. أغلب العضلات لها يوم قوي ويوم أخف.',
      who: [
        'لمن يتدرب خمسة أيام ويريد تدريب العضلات الكبيرة مرتين دون يوم سادس. الأيام الثلاثة الأولى بتمارين البار الثقيلة، واليومان الأخيران أغلبهما بالدمبل والكيبل والأجهزة، فيكون التعافي منهما أسهل.',
        'إن كانت الأيام الخمسة تصبح أربعة في أغلب الأسابيع، فخذ جدول العلوي والسفلي. الجدول ينجح عندما تكمله.',
      ],
      faq: [
        ['هل يدرب جدول 5 أيام كل عضلة مرتين؟', 'الصدر والظهر والأكتاف والذراعان والفخذان نعم. يوما الدفع والسحب يتقاسمان الجزء العلوي، ثم يدربه اليوم العلوي مرة ثانية. وللأرجل يومها واليوم السفلي. أما السمانة فلها يوم واحد.'],
        ['أين تقع أيام الراحة؟', 'بعد يوم الأرجل وفي نهاية الأسبوع. الأيام الثلاثة الثقيلة متتالية، لذلك يأتي أول يوم راحة بعدها مباشرة.'],
      ],
    },
  },
  '6-day-push-pull-legs': {
    place: 'gym', level: 'past', figure: 'barbell-deadlift',
    en: {
      name: '6 day push pull legs', h1: 'A 6 day push pull legs split',
      title: '6 Day Push Pull Legs Split, With Pictures | Hadeed',
      description: 'A 6 day push pull legs split: the chest, back, shoulders, arms and legs twice a week, in two different sessions. Pictures, sets, reps and rest. Print it, free.',
      lede: 'Push, pull and legs, twice, with mostly different exercises the second time round. One day of rest at the end.',
      who: [
        'People who have trained for a while, sleep and eat well, and like being in the gym most days. The A days lead with the bench press, the pull-up and the squat. The B days lead with the overhead press, the deadlift and the front squat.',
        'Six days leave little room to recover. If your weights stop going up or your joints ache, drop to the 5 day split for a while.',
      ],
      faq: [
        ['Is 6 days a week too much?', 'For someone new, yes. For someone used to training it is workable, since the chest, back and legs still have two full days between their sessions. Take an extra rest day whenever you need one and carry on where you stopped.'],
        ['Why are the A and B days different?', 'So the same muscles work from another angle and the same joints do not repeat the same heavy lift twice in one week.'],
      ],
    },
    ar: {
      name: 'بوش بول ليج 6 أيام', h1: 'جدول بوش بول ليج 6 أيام في الأسبوع',
      title: 'جدول تمارين 6 أيام بوش بول ليج بالصور | حديد',
      description: 'جدول تمارين جيم 6 أيام بنظام بوش بول ليج يكرر التقسيم مرتين في الأسبوع، بالصور والمجموعات والتكرارات والراحة لكل تمرين. للطباعة مجانًا.',
      lede: 'دفع وسحب وأرجل مرتين، وأغلب التمارين تختلف في المرة الثانية. ويوم راحة في النهاية.',
      who: [
        'لمن يتدرب منذ فترة وينام ويأكل جيدًا ويحب الجيم في أغلب الأيام. أيام A تبدأ بالبنش برس والعقلة والسكوات، وأيام B تبدأ بضغط الأكتاف والديدليفت والسكوات الأمامي.',
        'ستة أيام لا تترك وقتًا كثيرًا للتعافي. إن توقفت أوزانك عن الزيادة أو آلمتك مفاصلك، فانزل إلى جدول 5 أيام لفترة.',
      ],
      faq: [
        ['هل 6 أيام في الأسبوع كثيرة؟', 'للمبتدئ نعم. أما من اعتاد التدريب فيستطيع، لأن بين يومي الصدر والظهر والأرجل يومين كاملين. خذ يوم راحة إضافيًا كلما احتجت وأكمل من حيث توقفت.'],
        ['لماذا تختلف أيام A عن أيام B؟', 'لتعمل العضلات نفسها من زاوية أخرى، ولكي لا تكرر مفاصلك التمرين الثقيل ذاته مرتين في الأسبوع.'],
      ],
    },
  },
  'home-workout-plan-no-equipment': {
    place: 'home', level: 'new', figure: 'push-up',
    en: {
      name: 'Home workout plan, no equipment', h1: 'A home workout plan with no equipment',
      title: 'Home Workout Plan With No Equipment, 3 Days | Hadeed',
      description: 'A 3 day home workout plan that needs no equipment. Full body sessions with a picture, sets, reps and rest for every exercise. Print it or use the app, free.',
      lede: 'Three full body sessions with your own weight. You need a floor, a wall and something steady to lean on.',
      who: [
        'Anyone who trains at home, is travelling, or wants to build the habit before paying for a gym. Each day has work for the legs, a kind of push-up, something for the back and something for the core.',
        'Without a bar the back is the hardest part to train, so the plan uses floor exercises for it. A cheap resistance band helps a lot, and the band plan shows how.',
      ],
      faq: [
        ['Can you build muscle at home with no equipment?', 'Yes, up to a point. Push-ups, lunges and bridges are hard enough for a beginner. Once you can do every set at the top of the range, you need a harder version of the exercise, a band or dumbbells.'],
        ['I cannot do a push-up. What do I do?', 'Put your hands on a wall, or on a sturdy table that cannot slide. The higher your hands, the lighter it is. Lower them a little every week or two.'],
      ],
    },
    ar: {
      name: 'جدول منزلي بدون معدات', h1: 'جدول تمارين منزلية بدون معدات',
      title: 'جدول تمارين منزلية بدون معدات 3 أيام بالصور | حديد',
      description: 'جدول تمارين منزلية 3 أيام في الأسبوع بدون أي معدات للجسم كله، بالصور والمجموعات والتكرارات والراحة لكل تمرين. اطبعه أو استعمله في التطبيق مجانًا.',
      lede: 'ثلاثة أيام للجسم كله بوزن جسمك. تحتاج إلى أرضية وجدار وشيء ثابت تستند إليه.',
      who: [
        'لمن يتدرب في البيت أو يسافر، ولمن يريد أن يبني العادة قبل أن يدفع اشتراك الجيم. في كل يوم تمرين للأرجل ونوع من تمارين الضغط وشيء للظهر وشيء للبطن.',
        'الظهر هو الأصعب بدون عقلة، لذلك يستعمل الجدول تمارين أرضية له. حبل مقاومة رخيص يساعد كثيرًا، وجدول أحبال المقاومة يوضح كيف.',
      ],
      faq: [
        ['هل أبني عضلات في البيت بدون معدات؟', 'نعم، إلى حد معين. الضغط واللانج ورفع الورك صعبة بما يكفي للمبتدئ. وعندما تكمل كل المجموعات بأعلى عدد، تحتاج إلى نسخة أصعب من التمرين أو حبل مقاومة أو دمبل.'],
        ['لا أستطيع أداء تمرين الضغط، ماذا أفعل؟', 'ضع يديك على جدار أو على طاولة ثابتة لا تنزلق. كلما ارتفعت يداك صار التمرين أخف. أنزلهما قليلًا كل أسبوع أو أسبوعين.'],
      ],
    },
  },
  'dumbbell-workout-plan': {
    place: 'home', level: 'new', figure: 'dumbbell-standing-overhead-press',
    en: {
      name: 'Dumbbell workout plan', h1: 'A dumbbell workout plan for home',
      title: 'Dumbbell Workout Plan for Home, With Pictures | Hadeed',
      description: 'A 3 day full body workout plan for a pair of dumbbells and a sturdy chair. A picture, sets, reps and rest for every exercise. Print it or use the app. Free.',
      lede: 'Three full body days with a pair of dumbbells. You also need a sturdy chair or box to lean on. The rest is your own weight.',
      who: [
        'People with dumbbells at home and no gym bench or rack. The legs, the back and the shoulders are easy to load with dumbbells, and push-ups train the chest. The row, the split squat and the raised push-up need something steady, and a strong chair or box does that job.',
        'Adjustable dumbbells suit this plan best, because your legs will want far more weight than your shoulders.',
      ],
      faq: [
        ['What dumbbell weight should I start with?', 'One you can lift for every rep in the plan with two to spare. That is a different weight for squats than for lateral raises. If you own one pair, do more reps on the easy exercises and slow them down.'],
        ['Can I get a full workout with only dumbbells?', 'Yes. This plan trains the legs, back, shoulders and biceps with dumbbells, the chest with push-ups, and the core with your own weight.'],
      ],
    },
    ar: {
      name: 'جدول دمبل في البيت', h1: 'جدول تمارين بالدمبل في البيت',
      title: 'جدول تمارين دمبل في البيت بالصور | حديد',
      description: 'جدول تمارين 3 أيام للجسم كله بزوج دمبل وكرسي ثابت، بالصور والمجموعات والتكرارات والراحة لكل تمرين. اطبعه أو استعمله في التطبيق مجانًا.',
      lede: 'ثلاثة أيام للجسم كله بزوج دمبل. تحتاج أيضًا إلى كرسي ثابت أو صندوق متين تستند إليه، والباقي بوزن جسمك.',
      who: [
        'لمن لديه دمبل في البيت بلا مقعد جيم ولا حامل. الأرجل والظهر والأكتاف سهلة التحميل بالدمبل، وتمرين الضغط يدرب الصدر. التجديف والسكوات المنفصل والضغط المائل تحتاج إلى شيء ثابت، وكرسي قوي أو صندوق يكفي لذلك.',
        'الدمبل القابل للتعديل هو الأنسب لهذا الجدول، لأن رجليك تحتاجان إلى وزن أكبر بكثير من كتفيك.',
      ],
      faq: [
        ['بأي وزن دمبل أبدأ؟', 'بوزن تستطيع أن ترفعه كل تكرارات الجدول ويبقى لديك تكراران. وزن السكوات غير وزن الرفرفة الجانبية. وإن كان لديك زوج واحد فزد التكرارات في التمارين السهلة وأبطئها.'],
        ['هل يكفي الدمبل لتمرين كامل؟', 'نعم. هذا الجدول يدرب الأرجل والظهر والأكتاف والبايسبس بالدمبل، والصدر بتمرين الضغط، والبطن بوزن جسمك.'],
      ],
    },
  },
  'resistance-band-workout-plan': {
    place: 'home', level: 'new', figure: 'banded-squat',
    en: {
      name: 'Resistance band workout plan', h1: 'A resistance band workout plan',
      title: 'Resistance Band Workout Plan, With Pictures | Hadeed',
      description: 'A 3 day full body plan with resistance bands, for home or travel. A picture, sets, reps and rest for every exercise. Print it or open it in the app. Free.',
      lede: 'Three full body days with bands that fit in a bag. Good for home, a small room or a trip, with a chair or box to lean on.',
      who: [
        'People who want more than bodyweight without buying weights. A band gives the back what the floor cannot: rows and pulldowns with real resistance.',
        'You need a long band with a door anchor, a short loop band for the squat and hip exercises, and a sturdy chair or box. Use a door that opens away from you and lock it. Check the bands for small tears before you pull on them.',
      ],
      faq: [
        ['Which resistance band should I buy?', 'A set with three or four strengths. The legs and back need a stronger band than the shoulders and arms.'],
        ['How do I add weight with bands?', 'Step further from the anchor, shorten the band, or take the next strength. Count it as progress only if your form stays the same.'],
      ],
    },
    ar: {
      name: 'جدول أحبال المقاومة', h1: 'جدول تمارين بأحبال المقاومة',
      title: 'جدول تمارين أحبال المقاومة بالصور | حديد',
      description: 'جدول تمارين 3 أيام للجسم كله بأحبال المقاومة، للبيت أو السفر، بالصور والمجموعات والتكرارات والراحة لكل تمرين. اطبعه أو افتحه في التطبيق مجانًا.',
      lede: 'ثلاثة أيام للجسم كله بأحبال المقاومة (أو أشرطة المقاومة) التي تتسع لها حقيبتك. تناسب البيت والسفر، مع كرسي ثابت تستند إليه.',
      who: [
        'لمن يريد أكثر من وزن الجسم دون أن يشتري أوزانًا. الحبل يعطي الظهر ما لا تعطيه الأرضية: تجديف وسحب بمقاومة حقيقية.',
        'تحتاج إلى حبل طويل مع مثبّت للباب، وحبل دائري قصير للسكوات وتمارين الورك، وكرسي ثابت أو صندوق. استعمل بابًا يُفتح بعيدًا عنك وأقفله. وافحص الأحبال بحثًا عن أي تشققات قبل أن تشدها.',
      ],
      faq: [
        ['أي حبل مقاومة أشتري؟', 'طقمًا فيه ثلاث أو أربع درجات. الأرجل والظهر يحتاجان إلى حبل أقوى من الأكتاف والذراعين.'],
        ['كيف أزيد المقاومة بالأحبال؟', 'ابتعد أكثر عن نقطة التثبيت، أو قصّر الحبل، أو خذ الدرجة الأقوى. ولا تحسبها زيادة إلا إذا بقي أداؤك سليمًا.'],
      ],
    },
  },
};
