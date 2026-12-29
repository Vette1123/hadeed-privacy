// The words of every features/ page, Arabic and English, one entry per Hadeed feature.
// WHAT A PAGE MAY SAY: only what the app proves. Every point below comes from the app's own
// store listing (Flutter/hadeed/store/metadata/android/{en-US,ar}/full_description.txt and
// store/ios/listing) or its install-page copy (go.copy.json). No health or results promises:
// Hadeed plans and logs, it does not coach a body to a number. Edit here, then run
// `node scripts/build-features.mjs`; scripts/check-site.mjs holds the result to the SEO rules.
//
// `shot` is a go-img/<name> screenshot, set only where that screen really shows the feature;
// Arabic pages show the Arabic capture (<name>-ar). `related` are slugs of other features,
// shown as cards under the FAQ.

import { CALCULATOR_PAGES } from './calculator-pages.mjs';

export const FEATURES = [
  {
    slug: 'workout-planner',
    shot: 'week',
    related: ['beginner-workout-plan', 'custom-routines', 'gym-workout-log'],
    en: {
      name: 'Workout planner',
      h1: 'A week plan that tells you what to train today',
      title: 'Gym Workout Planner: A Weekly Plan | Hadeed',
      description: 'Pick the days you can train and Hadeed lays out the week: moves, sets, reps and rest for each day, at the gym or at home. Free, offline, no ads.',
      lede: 'Open it, pick your days, and the week is planned: what to train each day, how many sets and reps, and how long to rest.',
      points: [
        'Pick any days, one to seven a week, at the gym or at home.',
        'Each day comes with its moves, sets, reps and rest written in.',
        'A warm-up before and a cool-down after, step by step.',
        'The week shows each day as you go: done, part done (3 of 6 moves) or still to come.',
        'Six weeks of history, so you see whether the habit is holding.',
        'Your week starts on the day you choose.',
      ],
      faq: [
        ['Is Hadeed a gym app or a home workout app?', 'Both. Pick the gym or home and Hadeed writes the week for where you train. It is free, has no ads, and works offline.'],
        ['How many days a week can I plan?', 'Any number from one to seven, at the gym or at home. Hadeed builds the week around the days you pick.'],
        ['Does the plan include sets, reps and rest?', 'Yes. Each day comes with its moves, sets, reps and rest written in, plus a warm-up and a cool-down.'],
        ['Can I see how my weeks have gone?', 'Yes. The week view marks each day done, part done or still to come, with six weeks of history.'],
      ],
    },
    ar: {
      name: 'مخطط التمارين',
      h1: 'خطة أسبوعية تخبرك ماذا تتدرب اليوم',
      title: 'مخطط تمارين الجيم: جدول أسبوعي | حديد',
      description: 'اختر الأيام التي تستطيع التدريب فيها وسيرتب حديد الأسبوع: التمارين والمجموعات والتكرارات والراحة لكل يوم، في الجيم أو البيت. مجاني وبدون إنترنت.',
      lede: 'افتحه واختر أيامك، فيكون الأسبوع جاهزًا: ماذا تتدرب كل يوم، وكم مجموعة وتكرارًا، وكم تستريح.',
      points: [
        'اختر أي أيام، من يوم إلى سبعة أيام في الأسبوع، في الجيم أو في البيت.',
        'كل يوم يأتي بتمارينه ومجموعاته وتكراراته وراحته مكتوبة.',
        'إحماء قبل التمرين وتهدئة بعده، خطوة بخطوة.',
        'يعرض الأسبوع حالة كل يوم: مكتمل، أو جزئي (3 من 6 تمارين)، أو لم يحن بعد.',
        'سجل ستة أسابيع لتعرف إن كانت العادة مستمرة.',
        'يبدأ أسبوعك من اليوم الذي تختاره.',
      ],
      faq: [
        ['هل حديد تطبيق للجيم أم لتمارين البيت؟', 'للاثنين. اختر الجيم أو البيت فيكتب حديد الأسبوع لمكان تدريبك. مجاني وبلا إعلانات ويعمل دون إنترنت.'],
        ['كم يومًا في الأسبوع أستطيع أن أخطط؟', 'أي عدد من يوم إلى سبعة، في الجيم أو في البيت. يبني حديد الأسبوع حول الأيام التي تختارها.'],
        ['هل تتضمن الخطة المجموعات والتكرارات والراحة؟', 'نعم. كل يوم يأتي بتمارينه ومجموعاته وتكراراته وراحته مكتوبة، مع إحماء وتهدئة.'],
        ['هل أرى كيف مضت أسابيعي؟', 'نعم. يعرض الأسبوع كل يوم مكتملًا أو جزئيًا أو لم يحن بعد، مع سجل ستة أسابيع.'],
      ],
    },
  },
  {
    slug: 'gym-workout-log',
    shot: 'session',
    related: ['progress-tracker', 'workout-planner', 'exercise-library'],
    en: {
      name: 'Workout log',
      h1: 'A gym workout log that keeps up with every set',
      title: 'Gym Workout Log: Sets, Reps & Rest Timer | Hadeed',
      description: 'Log sets, reps and weight in kg or lb, RPE and RIR, warm-up sets and supersets, with a rest timer that starts itself. A gym log that adds itself up.',
      lede: 'Everything a notebook log held, without the adding up: tick a set and the rest timer starts, with your next set on screen.',
      points: [
        'Sets, reps and weight, in kilograms or pounds.',
        'RPE and RIR on every set, if you train by effort.',
        'Warm-up sets counted apart from working sets.',
        'Supersets for the exercises you pair together.',
        'A rest timer that starts itself and shows your next set.',
        'Notes on any exercise or session.',
      ],
      faq: [
        ['Can I log in pounds?', 'Yes. Weights can be logged in kilograms or pounds.'],
        ['Does Hadeed have a rest timer?', 'Yes. It starts itself when you finish a set and shows your next set while it counts down.'],
        ['Can I track RPE or RIR?', 'Yes. Both can be logged on every set, and warm-up sets are counted apart from working sets.'],
      ],
    },
    ar: {
      name: 'سجل التمرين',
      h1: 'سجل تمارين جيم يلحق بكل مجموعة',
      title: 'سجل تمارين الجيم: مجموعات ومؤقت راحة | حديد',
      description: 'سجّل المجموعات والتكرارات والوزن بالكيلو أو الرطل، وRPE وRIR، ومجموعات الإحماء والمتعاقبة، مع مؤقت راحة يبدأ تلقائيًا. سجل جيم يجمع الأرقام وحده.',
      lede: 'كل ما كان يحمله دفتر التمارين، دون الجمع والحساب: أنهِ مجموعة فيبدأ مؤقت الراحة وتظهر مجموعتك التالية.',
      points: [
        'المجموعات والتكرارات والوزن، بالكيلوجرام أو الرطل.',
        'مقياس الجهد RPE وRIR لكل مجموعة إن كنت تتدرب بالإحساس.',
        'مجموعات الإحماء محسوبة بشكل منفصل عن مجموعات العمل.',
        'مجموعات متعاقبة للتمارين التي تجمعها معًا.',
        'مؤقت راحة يبدأ تلقائيًا ويعرض مجموعتك التالية.',
        'ملاحظات على أي تمرين أو جلسة.',
      ],
      faq: [
        ['هل أستطيع التسجيل بالرطل؟', 'نعم. يمكن تسجيل الأوزان بالكيلوجرام أو بالرطل.'],
        ['هل في حديد مؤقت راحة؟', 'نعم. يبدأ تلقائيًا عند إنهاء المجموعة ويعرض مجموعتك التالية أثناء العد.'],
        ['هل أستطيع تسجيل RPE أو RIR؟', 'نعم. يمكن تسجيل الاثنين لكل مجموعة، ومجموعات الإحماء تُحسب منفصلة عن مجموعات العمل.'],
      ],
    },
  },
  {
    slug: 'exercise-library',
    shot: 'exercise',
    related: ['gym-workout-log', 'custom-routines', 'beginner-workout-plan'],
    en: {
      name: 'Exercise library',
      h1: '2,100+ exercises, with figures that move',
      title: 'Exercise Library: 2,100+ Exercises | Hadeed',
      description: 'Every exercise has a 3D figure that moves through the rep and turns when you drag it, plus form steps, common mistakes and the muscles worked. Free.',
      lede: 'A name is not a movement. A 3D figure acts out each exercise, so you see the rep before you do it.',
      points: [
        'More than 2,100 exercises, each with a 3D figure you can turn to see the rep from any side.',
        'Form steps for each one, and the mistakes people make.',
        'The muscles each exercise works.',
        'Barbell, dumbbell, machine, cable, kettlebell, band and bodyweight.',
        'A home gym with one pair of dumbbells works as well as a full gym floor.',
      ],
      faq: [
        ['How many exercises does Hadeed have?', 'More than 2,100, each with its own 3D figure that moves through the rep.'],
        ['Does each exercise show proper form?', 'Yes. Each one has form steps, the common mistakes and the muscles it works.'],
        ['Can I train at home with it?', 'Yes. The library covers dumbbells, bands, kettlebells and bodyweight as well as gym machines.'],
      ],
    },
    ar: {
      name: 'مكتبة التمارين',
      h1: 'أكثر من 2100 تمرين، بشخصيات تتحرك',
      title: 'مكتبة تمارين الجيم: أكثر من 2100 تمرين | حديد',
      description: 'لكل تمرين مجسّم 3D يؤدي الحركة وتديره بإصبعك، مع خطوات الأداء والأخطاء الشائعة والعضلات العاملة. بأدوات الجيم أو البيت. مجاني وبدون إنترنت.',
      lede: 'الاسم وحده لا يشرح الحركة. لكل تمرين مجسّم 3D يؤديه أمامك، فترى الأداء قبل أن تبدأ.',
      points: [
        'أكثر من 2100 تمرين، لكل منها مجسّم 3D تديره لترى الحركة من أي جهة.',
        'خطوات أداء لكل تمرين، والأخطاء الشائعة.',
        'العضلات التي يعمل عليها كل تمرين.',
        'بار ودمبل وأجهزة وكابل وكيتلبل وأحزمة مطاطية ووزن الجسم.',
        'جيم منزلي بزوج دمبل يعمل مثل صالة كاملة.',
      ],
      faq: [
        ['كم تمرينًا في حديد؟', 'أكثر من 2100 تمرين، لكل منها مجسّم 3D تديره لترى الحركة من أي جهة.'],
        ['هل يشرح كل تمرين طريقة الأداء الصحيحة؟', 'نعم. لكل تمرين خطوات أداء والأخطاء الشائعة والعضلات العاملة.'],
        ['هل أستطيع التمرين في البيت به؟', 'نعم. المكتبة تشمل الدمبل والأحزمة المطاطية والكيتلبل ووزن الجسم إلى جانب أجهزة الجيم.'],
      ],
    },
  },
  {
    slug: 'progress-tracker',
    shot: 'progress',
    related: ['one-rep-max-calculator', 'gym-workout-log', 'calorie-counter', 'workout-planner'],
    en: {
      name: 'Progress tracker',
      h1: 'Progress you can see, without a spreadsheet',
      title: 'Workout Progress Tracker: PRs & 1RM | Hadeed',
      description: 'Personal records caught automatically, an estimated 1RM, charts for volume and bodyweight, body measurements and a muscle map of what you have skipped.',
      lede: 'Every set you log feeds your records, your estimated max and your charts, so progressive overload is something you can see.',
      points: [
        'Personal records for every lift, caught automatically.',
        'Estimated 1RM, so you know your max without testing it.',
        'Charts for volume and bodyweight, plus body measurements.',
        'A muscle map showing what you have been skipping.',
        'Streaks, a weekly goal, medals and levels.',
        'Home-screen widgets for today and this week.',
      ],
      faq: [
        ['Does Hadeed track personal records?', 'Yes. Records for every lift are caught automatically as you log.'],
        ['Can it estimate my one-rep max?', 'Yes. Hadeed shows an estimated 1RM, so you know your max without testing it.'],
        ['Can I track bodyweight and measurements?', 'Yes. Bodyweight has its own chart, alongside body measurements and training volume.'],
      ],
    },
    ar: {
      name: 'متابعة التقدم',
      h1: 'تقدم تراه بوضوح، دون جدول بيانات',
      title: 'متابعة تقدم التمارين: الأرقام القياسية و1RM | حديد',
      description: 'أرقام قياسية شخصية تُلتقط تلقائيًا، وتقدير أقصى تكرار 1RM، ورسوم بيانية للحجم ووزن الجسم، وقياسات الجسم، وخريطة عضلات تكشف ما أهملته.',
      lede: 'كل مجموعة تسجلها تغذي أرقامك القياسية وتقدير أقصى وزن ورسومك البيانية، فيصبح التحميل التدريجي شيئًا تراه.',
      points: [
        'أرقام قياسية شخصية لكل تمرين، تُلتقط تلقائيًا.',
        'تقدير أقصى تكرار واحد 1RM دون الحاجة لاختباره.',
        'رسوم بيانية للحجم ووزن الجسم، مع قياسات الجسم.',
        'خريطة للعضلات تكشف ما كنت تهمله.',
        'سلاسل أيام وهدف أسبوعي وميداليات ومستويات.',
        'ويدجت للشاشة الرئيسية لليوم وللأسبوع.',
      ],
      faq: [
        ['هل يتابع حديد الأرقام القياسية؟', 'نعم. تُلتقط الأرقام القياسية لكل تمرين تلقائيًا أثناء التسجيل.'],
        ['هل يقدّر أقصى وزن لتكرار واحد؟', 'نعم. يعرض حديد تقديرًا لأقصى تكرار 1RM دون أن تحتاج لاختباره.'],
        ['هل أتابع وزني وقياسات جسمي؟', 'نعم. لوزن الجسم رسم بياني خاص، إلى جانب قياسات الجسم وحجم التمرين.'],
      ],
    },
  },
  {
    slug: 'calorie-counter',
    shot: 'food',
    related: ['calorie-calculator', 'protein-calculator', 'progress-tracker', 'workout-planner', 'offline-gym-app'],
    en: {
      name: 'Calorie counter',
      h1: 'A food diary and calorie counter next to your training',
      title: 'Calorie Counter & Food Diary for the Gym | Hadeed',
      description: 'Calories left today with protein, carbs and fat, targets set from your goal to lose, keep or gain, and 122 common foods built in plus your own foods.',
      lede: 'Your training and your eating in one place: see what is left today and the macros behind it.',
      points: [
        'Calories left today, with protein, carbs and fat.',
        'Targets set from your goal: lose, keep or gain.',
        '122 common foods built in.',
        'Your own foods and quick add for anything else.',
        'It all stays on your phone, with no account.',
      ],
      faq: [
        ['Does Hadeed count macros?', 'Yes. It shows calories left today with protein, carbs and fat.'],
        ['How are my calorie targets set?', 'From your goal: lose, keep or gain.'],
        ['Can I add a food that is not listed?', 'Yes. Add your own foods, or use quick add for a one-off entry.'],
      ],
    },
    ar: {
      name: 'عدّاد السعرات',
      h1: 'يوميات طعام وعدّاد سعرات بجانب تمرينك',
      title: 'عداد السعرات ويوميات الطعام للجيم | حديد',
      description: 'السعرات المتبقية اليوم مع البروتين والكربوهيدرات والدهون، وأهداف تُحسب من هدفك: خسارة أو ثبات أو زيادة، و122 طعامًا شائعًا مع أطعمتك الخاصة.',
      lede: 'تمرينك وأكلك في مكان واحد: اعرف ما تبقى لك اليوم والماكروز وراءه.',
      points: [
        'السعرات المتبقية اليوم، مع البروتين والكربوهيدرات والدهون.',
        'أهداف تُحسب من هدفك: خسارة أو ثبات أو زيادة.',
        '122 طعامًا شائعًا مدمجًا.',
        'أطعمتك الخاصة والإضافة السريعة لأي شيء آخر.',
        'كل ذلك يبقى على هاتفك، بدون حساب.',
      ],
      faq: [
        ['هل يحسب حديد الماكروز؟', 'نعم. يعرض السعرات المتبقية اليوم مع البروتين والكربوهيدرات والدهون.'],
        ['كيف تُحدد أهداف السعرات؟', 'من هدفك: خسارة أو ثبات أو زيادة.'],
        ['هل أضيف طعامًا غير موجود في القائمة؟', 'نعم. أضف أطعمتك الخاصة، أو استخدم الإضافة السريعة لمرة واحدة.'],
      ],
    },
  },
  {
    slug: 'beginner-workout-plan',
    related: ['workout-planner', 'exercise-library', 'custom-routines'],
    en: {
      name: 'Beginner plan',
      h1: 'A beginner gym plan that tells you what to do today',
      title: 'Beginner Gym Workout Plan, Day by Day | Hadeed',
      description: 'New to the gym? Hadeed gives you a full body plan that grows into upper/lower and splits as your days go up, with every move shown and a video of each session.',
      lede: 'No guessing on the gym floor: today\'s moves, sets, reps and rest are written in, and every move is shown as it is done.',
      points: [
        'A full body plan to start, growing into upper/lower and splits as the days go up.',
        'Each day with its moves, sets, reps and rest written in.',
        'A warm-up before and a cool-down after, step by step.',
        'A video of each session, in English or Arabic.',
        'Every move acted out by a 3D figure, with form steps.',
      ],
      faq: [
        ['I have never trained. Where do I start?', 'Pick the days you can train and Hadeed gives you a full body plan, with sets, reps and rest written in for each day.'],
        ['Will the plan change as I train more days?', 'Yes. It grows into upper/lower and splits as the days go up.'],
        ['How do I know how to do a move?', 'A 3D figure acts out each move, with form steps and common mistakes, and each session has a video.'],
      ],
    },
    ar: {
      name: 'خطة المبتدئين',
      h1: 'خطة جيم للمبتدئين تخبرك ماذا تفعل اليوم',
      title: 'خطة تمارين جيم للمبتدئين يومًا بيوم | حديد',
      description: 'جديد على الجيم؟ حديد يعطيك خطة للجسم كامل تتحول إلى علوي وسفلي وتقسيمات كلما زادت أيامك، مع عرض كل تمرين وفيديو لكل جلسة.',
      lede: 'بلا تخمين في الصالة: تمارين اليوم ومجموعاتها وتكراراتها وراحتها مكتوبة، وكل تمرين معروض كما يُؤدى.',
      points: [
        'خطة للجسم كامل في البداية، تتحول إلى علوي وسفلي وتقسيمات كلما زادت الأيام.',
        'كل يوم بتمارينه ومجموعاته وتكراراته وراحته مكتوبة.',
        'إحماء قبل التمرين وتهدئة بعده، خطوة بخطوة.',
        'فيديو لكل جلسة، بالعربية أو بالإنجليزية.',
        'لكل تمرين مجسّم 3D يؤدي الحركة، مع خطوات الأداء.',
      ],
      faq: [
        ['لم أتمرن من قبل. من أين أبدأ؟', 'اختر الأيام التي تستطيع التدريب فيها، ويعطيك حديد خطة للجسم كامل مع المجموعات والتكرارات والراحة لكل يوم.'],
        ['هل تتغير الخطة إذا زادت أيام تمريني؟', 'نعم. تتحول إلى علوي وسفلي وتقسيمات كلما زادت الأيام.'],
        ['كيف أعرف طريقة أداء التمرين؟', 'لكل تمرين مجسّم 3D يؤدي الحركة، مع خطوات الأداء والأخطاء الشائعة، ولكل جلسة فيديو.'],
      ],
    },
  },
  {
    slug: 'custom-routines',
    related: ['workout-planner', 'gym-workout-log', 'exercise-library'],
    en: {
      name: 'Custom routines',
      h1: 'Bring your own program: PPL, upper lower, 5x5',
      title: 'Custom Workout Routines: PPL, Upper Lower, 5x5 | Hadeed',
      description: 'Already have a program? Build your own routines in Hadeed, from push pull legs to 5x5, put them on your week, or tap a body map to build a session.',
      lede: 'Hadeed plans a week for you, but it does not stand in the way of a program you already run.',
      points: [
        'Push pull legs, upper lower, full body, bro split, 5x5: build your own routines.',
        'Put them on the same week as the plan.',
        'Tap the muscles you want on a front and back body map, and Hadeed builds the session.',
        'Sessions load the weights you lifted last time.',
        'Supersets for the exercises you pair together.',
      ],
      faq: [
        ['Can I build a push pull legs routine?', 'Yes. Push pull legs, upper lower, full body, a bro split or 5x5: build your own routines.'],
        ['Can I build a session from the muscles I want to hit?', 'Yes. Tap them on a front and back body map, and Hadeed builds the session.'],
        ['Does it remember my last weights?', 'Yes. A built session comes loaded with the weights you lifted last time.'],
      ],
    },
    ar: {
      name: 'روتيناتك الخاصة',
      h1: 'برنامجك أنت: دفع وسحب وأرجل، علوي وسفلي، 5x5',
      title: 'روتين تمارين خاص: دفع سحب أرجل و5x5 | حديد',
      description: 'لديك برنامج جاهز؟ ابنِ روتيناتك في حديد، من الدفع والسحب والأرجل إلى 5x5، وضعها في أسبوعك، أو المس خريطة الجسم ليبني لك جلسة.',
      lede: 'حديد يخطط لك أسبوعًا، لكنه لا يقف في طريق برنامج تتبعه بالفعل.',
      points: [
        'دفع وسحب وأرجل، علوي وسفلي، جسم كامل، تقسيمة البودي بلدر، 5x5: ابنِ روتيناتك.',
        'ضعها في الأسبوع نفسه مع الخطة.',
        'المس العضلات التي تريدها على خريطة الجسم من الأمام والخلف، فيبني حديد الجلسة.',
        'الجلسات تأتي بالأوزان التي رفعتها آخر مرة.',
        'مجموعات متعاقبة للتمارين التي تجمعها معًا.',
      ],
      faq: [
        ['هل أستطيع بناء روتين دفع وسحب وأرجل؟', 'نعم. دفع وسحب وأرجل، علوي وسفلي، جسم كامل، تقسيمة البودي بلدر أو 5x5: ابنِ روتيناتك.'],
        ['هل أبني جلسة من العضلات التي أريدها؟', 'نعم. المسها على خريطة الجسم من الأمام والخلف، فيبني حديد الجلسة.'],
        ['هل يتذكر أوزاني الأخيرة؟', 'نعم. الجلسة تأتي محمّلة بالأوزان التي رفعتها آخر مرة.'],
      ],
    },
  },
  {
    slug: 'offline-gym-app',
    related: ['gym-workout-log', 'calorie-counter', 'progress-tracker'],
    en: {
      name: 'Offline and private',
      h1: 'A gym app that works offline, with no account',
      title: 'Offline Gym App: No Account, No Ads | Hadeed',
      description: 'Hadeed works without signal, in a basement gym or on a plane. Your training stays on your phone: no account, no ads, nothing behind a paywall.',
      lede: 'Built for the gym floor: it opens instantly and never waits on a connection.',
      points: [
        'Works without signal: in a basement gym, on a plane, anywhere.',
        'Your training history stays on your phone. No account, no email, no ads.',
        'Nothing behind a paywall.',
        'Back up to one file whenever you want, or export a CSV for any spreadsheet.',
        'Moving from another workout app? Hadeed imports the common export formats.',
        'Big buttons, a dark or light theme, and the screen can stay on mid-set.',
      ],
      faq: [
        ['Does Hadeed need internet?', 'No. It works without signal and never waits on a connection.'],
        ['Do I need an account?', 'No. There is no account and no email; your training stays on your phone.'],
        ['Can I move my history from another app?', 'Yes. Hadeed imports the common export formats, and you can back up to a file or export a CSV.'],
      ],
    },
    ar: {
      name: 'بدون إنترنت وخاص',
      h1: 'تطبيق جيم يعمل بدون إنترنت وبلا حساب',
      title: 'تطبيق جيم بدون إنترنت: بلا حساب وبلا إعلانات | حديد',
      description: 'حديد يعمل بدون إشارة، في صالة بقبو أو في الطائرة. تاريخك التدريبي يبقى على هاتفك: بلا حساب ولا إعلانات ولا ميزة خلف اشتراك مدفوع.',
      lede: 'مصنوع لأرضية الجيم: يفتح فورًا ولا ينتظر اتصالًا.',
      points: [
        'يعمل بدون إشارة: في صالة بقبو، في الطائرة، في أي مكان.',
        'تاريخك التدريبي يبقى على هاتفك. بدون حساب، بدون بريد إلكتروني، بدون إعلانات.',
        'لا ميزة خلف اشتراك مدفوع.',
        'انسخ بياناتك احتياطيًا في ملف واحد متى شئت، أو صدّرها بصيغة CSV.',
        'تنتقل من تطبيق تسجيل آخر؟ حديد يستورد صيغ التصدير الشائعة.',
        'أزرار كبيرة، وواجهة داكنة أو فاتحة، ويمكن إبقاء الشاشة مضاءة أثناء المجموعة.',
      ],
      faq: [
        ['هل يحتاج حديد إلى إنترنت؟', 'لا. يعمل بدون إشارة ولا ينتظر اتصالًا.'],
        ['هل أحتاج إلى حساب؟', 'لا. لا يوجد حساب ولا بريد إلكتروني، وتاريخك التدريبي يبقى على هاتفك.'],
        ['هل أنقل سجلي من تطبيق آخر؟', 'نعم. حديد يستورد صيغ التصدير الشائعة، ويمكنك النسخ الاحتياطي في ملف أو التصدير بصيغة CSV.'],
      ],
    },
  },
];

export const UI = {
  en: {
    dir: 'ltr', locale: 'en_US', brand: 'Hadeed',
    features: 'Features', breadcrumb: 'Breadcrumb', crumbDownload: 'Download Hadeed',
    whatH: 'What it does', faqH: 'Questions', moreH: 'More in Hadeed', allFeatures: 'All Hadeed features',
    exercises: 'Exercise library', exercisesLede: 'Hundreds of gym and home exercises with a moving figure, clear steps and the mistakes to avoid. Open to read, no app needed.',
    ctaH: 'Know what to train today.', ctaMeta: 'Free · No ads · No account', downloadAria: 'Download Hadeed',
    appleAlt: 'Download on the App Store', playAlt: 'Get it on Google Play', playImg: 'google-play-en.png',
    hubTitle: 'Hadeed Features: Gym Planner, Log & Calories',
    hubDescription: 'Every Hadeed feature: a weekly workout planner, a set-by-set gym log, 2,100+ exercises with moving figures, PRs and 1RM, a calorie counter, all offline.',
    hubH1: 'Everything Hadeed does',
    hubLede: 'A gym workout planner and log that works offline: it plans your week, shows every move, logs every set and counts your calories.',
    shotAlt: {
      week: 'The Hadeed week plan: days trained over six weeks and the sessions for this week',
      session: 'A Hadeed session in progress: bench press sets, reps, weight and the coach cue',
      exercise: 'The Hadeed bench press page: the 3D figure, muscles worked and form steps',
      progress: 'The Hadeed progress screen: bodyweight, measurements and a consistency heatmap',
      food: 'The Hadeed food diary: calories left today with protein, carbs and fat',
    },
    ogAlt: 'Hadeed: the week plan screen, days trained over six weeks and today\'s push session',
    appDesc: 'Hadeed is a free gym workout tracker and planner that works offline: a week plan, 2,100+ exercises with moving figures, sets, PRs and calories. No ads, no account.',
  },
  ar: {
    dir: 'rtl', locale: 'ar_EG', brand: 'حديد',
    features: 'المزايا', breadcrumb: 'مسار التنقل', crumbDownload: 'تحميل حديد',
    whatH: 'ماذا يفعل', faqH: 'أسئلة شائعة', moreH: 'المزيد في حديد', allFeatures: 'كل مزايا حديد',
    exercises: 'مكتبة التمارين', exercisesLede: 'أكثر من 2000 تمرين للجيم والبيت بمجسّمات 3D وخطوات واضحة والأخطاء الشائعة. متاحة للقراءة دون التطبيق.',
    ctaH: 'اعرف ماذا تتدرب اليوم.', ctaMeta: 'مجاني · بلا إعلانات · بدون حساب', downloadAria: 'تحميل حديد',
    appleAlt: 'حمّل من App Store', playAlt: 'احصل عليه من Google Play', playImg: 'google-play-ar.png',
    hubTitle: 'مزايا حديد: مخطط وسجل تمارين الجيم والسعرات',
    hubDescription: 'كل مزايا حديد: مخطط تمارين أسبوعي، وسجل جيم لكل مجموعة، وأكثر من 2100 تمرين بشخصيات تتحرك، والأرقام القياسية و1RM، وعداد سعرات، وكلها بدون إنترنت.',
    hubH1: 'كل ما يفعله حديد',
    hubLede: 'مخطط وسجل لتمارين الجيم يعمل بدون إنترنت: يرتب أسبوعك، ويعرض كل تمرين، ويسجل كل مجموعة، ويحسب سعراتك.',
    shotAlt: {
      week: 'خطة الأسبوع في حديد: أيام التمرين في آخر ستة أسابيع وجلسات هذا الأسبوع',
      session: 'جلسة جارية في حديد: مجموعات البنش برس والتكرارات والوزن ونصيحة المدرب',
      exercise: 'صفحة البنش برس في حديد: المجسّم 3D والعضلات العاملة وخطوات الأداء',
      progress: 'شاشة التقدم في حديد: وزن الجسم والقياسات وخريطة الاستمرارية',
      food: 'يوميات الطعام في حديد: السعرات المتبقية اليوم مع البروتين والكربوهيدرات والدهون',
    },
    ogAlt: 'حديد: شاشة خطة الأسبوع، أيام التمرين في آخر ستة أسابيع وتمرين الدفع اليوم',
    appDesc: 'حديد تطبيق مجاني لتسجيل تمارين الجيم وتخطيطها يعمل بدون إنترنت: خطة أسبوعية، وأكثر من 2100 تمرين بشخصيات تتحرك، ومجموعات وأرقام قياسية وسعرات.',
  },
};

// Rafiq's page shape: each feature also answers "does it work offline" in its own section, and
// carries a fourth question. Sourced like the rest: the listing's WORKS OFFLINE paragraph, plus
// the app itself (figures, foods and plans ship in assets/; only the coaching videos open on
// YouTube). `h` overrides the section heading where offline is the page's own subject.
const DEPTH = {
  'workout-planner': {
    en: { p: 'The plan is built on your phone, so it works with no signal. Every move in it, with its 3D figure and form steps, is inside the app. Only the session videos need a connection: they open on YouTube.', faq: ['Can I change the day my week starts?', 'Yes. Your week starts on the day you choose.'] },
    ar: { p: 'تُبنى الخطة على هاتفك، فتعمل دون إنترنت. كل تمرين فيها، بمجسّمه 3D وخطوات أدائه، موجود داخل التطبيق. فقط فيديوهات الجلسات تحتاج إلى اتصال، لأنها تُفتح على يوتيوب.', faq: ['هل أستطيع تغيير يوم بداية الأسبوع؟', 'نعم. يبدأ أسبوعك من اليوم الذي تختاره.'] },
  },
  'gym-workout-log': {
    en: { p: 'Logging never waits on a connection: sets, the rest timer and your notes save on your phone the moment you tap. A Wear OS app can run the session from your watch.', faq: ['Can I log supersets?', 'Yes. Pair exercises into a superset and log them together.'] },
    ar: { p: 'التسجيل لا ينتظر الاتصال أبدًا: المجموعات ومؤقت الراحة وملاحظاتك تُحفظ على هاتفك لحظة الضغط. ويمكن تشغيل الجلسة من ساعتك عبر تطبيق Wear OS.', faq: ['هل أستطيع تسجيل المجموعات المتعاقبة (سوبر سِت)؟', 'نعم. اجمع التمارين في مجموعة متعاقبة وسجّلها معًا.'] },
  },
  'exercise-library': {
    en: { p: 'The 2,100+ exercises and their 3D figures are inside the app, so the library opens in a basement gym with no signal. Search, form steps and muscles all work offline.', faq: ['What equipment does it cover?', 'Barbell, dumbbell, machine, cable, kettlebell, band and bodyweight.'] },
    ar: { p: 'أكثر من 2100 تمرين بمجسّماتها 3D موجودة داخل التطبيق، فتفتح المكتبة في جيم تحت الأرض بلا إشارة. البحث وخطوات الأداء والعضلات كلها تعمل دون إنترنت.', faq: ['ما المعدات التي تغطيها؟', 'البار والدمبل والأجهزة والكابل والكيتل بل والأحبال المطاطية ووزن الجسم.'] },
  },
  'progress-tracker': {
    en: { p: 'Records, 1RM and charts are worked out on your phone from your own log, so they update the second you finish a set, signal or not. Your log is never sent to a server.', faq: ['Does it show which muscles I skip?', 'Yes. A muscle map shows what you have been training and what you have been skipping.'] },
    ar: { p: 'الأرقام القياسية و1RM والرسوم البيانية تُحسب على هاتفك من سجلك، فتتحدث لحظة إنهاء المجموعة، بإشارة أو بدونها. سجلك لا يُرسل إلى أي خادم.', faq: ['هل يعرض العضلات التي أهملتها؟', 'نعم. خريطة العضلات تعرض ما تدربت عليه وما أهملته.'] },
  },
  'calorie-counter': {
    en: { p: 'The 122 built-in foods and your own foods live on your phone, so the diary works offline and stays with you.', faq: ['Do I need an account to count calories?', 'No. There is no account and no email; the diary stays on your phone.'] },
    ar: { p: 'الأطعمة الـ122 المدمجة وأطعمتك الخاصة محفوظة على هاتفك، فتعمل يوميات الطعام دون إنترنت، ويبقى ما تأكله على جهازك ما لم ترسله أنت.', faq: ['هل أحتاج إلى حساب لحساب السعرات؟', 'لا. لا حساب ولا بريد إلكتروني، واليوميات تبقى على هاتفك.'] },
  },
  'beginner-workout-plan': {
    en: { p: 'The plan, the moves and their figures are all inside the app and work with no signal. The session videos, in English or Arabic, open on YouTube and need a connection.', faq: ['Is the beginner plan free?', 'Yes. Hadeed is free, with no ads and nothing behind a paywall.'] },
    ar: { p: 'الخطة والتمارين ومجسّماتها كلها داخل التطبيق وتعمل دون إنترنت. أما فيديوهات الجلسات، بالعربية أو الإنجليزية، فتُفتح على يوتيوب وتحتاج إلى اتصال.', faq: ['هل خطة المبتدئين مجانية؟', 'نعم. حديد مجاني، بلا إعلانات ولا شيء مدفوع.'] },
  },
  'custom-routines': {
    en: { p: 'Routines are built and stored on your phone, so you can plan a new split on a plane and train it in a gym with no signal.', faq: ['Can I mix my routines with the plan?', 'Yes. Your routines go on the same week as the plan.'] },
    ar: { p: 'تُبنى الروتينات وتُحفظ على هاتفك، فتستطيع تخطيط تقسيم جديد في الطائرة والتدرب عليه في جيم بلا إشارة.', faq: ['هل أستطيع دمج روتيناتي مع الخطة؟', 'نعم. روتيناتك توضع على أسبوع الخطة نفسه.'] },
  },
  'offline-gym-app': {
    en: { h: 'What still needs the internet', p: 'Very little. The session and coaching videos open on YouTube, and the optional AI coach asks the AI provider you choose. Anonymous usage statistics and crash reports, which help fix bugs, are sent when there is a connection; they never include your workouts, weights, notes or food.', faq: ['Is Hadeed free?', 'Yes. No ads, no subscription and nothing behind a paywall.'] },
    ar: { h: 'ما الذي يحتاج إلى إنترنت', p: 'القليل فقط. فيديوهات الجلسات والتدريب تُفتح على يوتيوب، ومدرّب الذكاء الاصطناعي الاختياري يسأل المزوّد الذي تختاره. وإحصاءات الاستخدام المجهولة وتقارير الأعطال، التي تساعد في إصلاح الأخطاء، تُرسل عند وجود اتصال، ولا تتضمن أبدًا تمارينك أو أوزانك أو ملاحظاتك أو طعامك.', faq: ['هل حديد مجاني؟', 'نعم. بلا إعلانات ولا اشتراك ولا شيء مدفوع.'] },
  },
};
UI.en.offlineH = 'Does it work offline?';
UI.ar.offlineH = 'هل يعمل دون إنترنت؟';
for (const f of FEATURES) {
  const d = DEPTH[f.slug];
  if (!d) throw new Error(`features-data: no offline section for ${f.slug}`);
  for (const lang of ['en', 'ar']) {
    f[lang].offline = { h: d[lang].h ?? UI[lang].offlineH, p: d[lang].p };
    f[lang].faq = [...f[lang].faq, d[lang].faq];
  }
}

// Page depth, added after Google crawled the thin pages and declined to index them. Same rule as
// the header: each line is the store listing's, or what the app's own screens show (More holds
// Routines, Exercises, Measures, Medals and Settings; Settings holds backup, CSV export and
// "Import from another app"). `how` is an ordered walk through the app, `sections` are
// [heading, paragraph] pairs, `faq` is appended to the entry's own questions.
const MORE = {
  'workout-planner': {
    en: {
      how: [
        'Open Hadeed and say whether you train at the gym or at home.',
        'Pick the days you can train, anywhere from one to seven a week.',
        'Open the Plan tab to see your week, with each day\'s moves, sets, reps and rest written in.',
        'Start a day: follow the warm-up, do the moves in order, then the cool-down.',
        'Look back at the week as you go: each day shows as done, part done or still to come.',
      ],
      sections: [
        ['Who the weekly planner is for', 'It is for anyone who has stood on a gym floor wondering what comes next, and for anyone whose week keeps changing. If you can train three days, you pick three. If next month you can manage five, you pick five and the plan is rebuilt around them. Nothing asks you to keep a schedule you cannot keep. Your week also starts on the day you choose, so the week view reads the way you actually live it. If you already run your own program, custom routines sit on this same week.'],
        ['One training day, start to finish', 'Open today\'s day and it starts with a warm-up, written step by step. Then come the moves in order, each with its sets, reps and rest, and each acted out by a 3D figure. When the last move is done there is a cool-down, again step by step. Finish only some of it and the week records that honestly: a day with 3 of its 6 moves done shows as part done, not as done and not as missed.'],
        ['What the planner does not do', 'Hadeed plans and records. It does not coach your body toward a number, and nothing on this page promises a result from following it. It does not need an account, so there is nothing to sign in to. Only the session videos, which open on YouTube, and the optional AI coach need a connection. If you have an injury or a health condition, ask a qualified person before you start any program, this one included.'],
      ],
      faq: [
        ['Is the plan different for gym and home?', 'Yes. You tell Hadeed whether you train at the gym or at home, and the week is written for where you train.'],
        ['What if I only finish part of a workout?', 'The week shows that day as part done, for example 3 of 6 moves, so it is not counted as a full day or as a missed one.'],
        ['Do I need to pay for the weekly plan?', 'No. Hadeed is free, with no ads, no account and nothing behind a paywall.'],
      ],
    },
    ar: {
      how: [
        'افتح حديد وحدّد إن كنت تتدرب في الجيم أو في البيت.',
        'اختر الأيام التي تستطيع التدريب فيها، من يوم واحد إلى سبعة أيام في الأسبوع.',
        'افتح تبويب الخطة لترى أسبوعك، وفي كل يوم تمارينه ومجموعاته وتكراراته وراحته مكتوبة.',
        'ابدأ يومًا: اتبع الإحماء، ثم نفّذ التمارين بالترتيب، ثم التهدئة.',
        'راجع الأسبوع أثناء التقدم: يظهر كل يوم مكتملًا أو جزئيًا أو لم يحن بعد.',
      ],
      sections: [
        ['لمن هذا المخطط الأسبوعي', 'هو لكل من وقف في صالة الجيم وتساءل ماذا يفعل بعد ذلك، ولكل من يتغير أسبوعه باستمرار. إن كنت تستطيع التدريب ثلاثة أيام فاختر ثلاثة، وإن استطعت الشهر القادم خمسة فاختر خمسة وتُعاد الخطة حول أيامك الجديدة. لا شيء يطلب منك جدولًا لا تقدر على الالتزام به. ويبدأ أسبوعك من اليوم الذي تختاره، فتُقرأ شاشة الأسبوع كما تعيشه فعلًا. وإن كنت تتبع برنامجك الخاص فالروتينات الخاصة تُوضع على الأسبوع نفسه.'],
        ['يوم تدريب واحد من أوله إلى آخره', 'عند فتح يوم اليوم تبدأ بإحماء مكتوب خطوة بخطوة. ثم تأتي التمارين بالترتيب، لكل منها مجموعاته وتكراراته وراحته، ولكل منها مجسّم 3D يؤديه أمامك. وبعد آخر تمرين تأتي تهدئة، خطوة بخطوة أيضًا. وإن أنهيت جزءًا فقط سجّل الأسبوع ذلك بصدق: يوم أُنجز منه 3 من 6 تمارين يظهر جزئيًا، لا مكتملًا ولا فائتًا.'],
        ['ما لا يفعله المخطط', 'حديد يخطط ويسجل. هو لا يقود جسمك نحو رقم معين، ولا يعد هذا الموقع بنتيجة من اتباعه. ولا يحتاج إلى حساب، فليس هناك ما تسجل الدخول إليه. ولا يحتاج إلى اتصال سوى فيديوهات الجلسات، لأنها تُفتح على يوتيوب، ومدرّب الذكاء الاصطناعي الاختياري. وإن كانت لديك إصابة أو حالة صحية فاسأل مختصًا قبل أن تبدأ أي برنامج، ومنه هذا البرنامج.'],
      ],
      faq: [
        ['هل تختلف الخطة بين الجيم والبيت؟', 'نعم. تخبر حديد إن كنت تتدرب في الجيم أو في البيت، فيُكتب الأسبوع لمكان تدريبك.'],
        ['ماذا لو أنهيت جزءًا من التمرين فقط؟', 'يعرض الأسبوع ذلك اليوم جزئيًا، مثل 3 من 6 تمارين، فلا يُحسب يومًا كاملًا ولا فائتًا.'],
        ['هل أدفع مقابل الخطة الأسبوعية؟', 'لا. حديد مجاني، بلا إعلانات ولا حساب ولا شيء خلف اشتراك مدفوع.'],
      ],
    },
  },
  'gym-workout-log': {
    en: {
      how: [
        'Start a day from Home or Plan, or start a session you built yourself.',
        'Tap a set and enter its reps and weight, in kilograms or pounds.',
        'Add RPE or RIR to the set if you train by effort.',
        'Finish the set: the rest timer starts itself and shows your next set.',
        'Finish the session and it is saved on your phone, notes included.',
      ],
      sections: [
        ['What one logged set holds', 'Each set holds its reps and its weight, in kilograms or pounds, whichever you lift in. If you train by effort you can add RPE, where 10 means nothing left in the tank and 8 means two reps to spare, or RIR, where 0 means nothing left and 2 means two reps to spare. Warm-up sets are counted apart from working sets, so a light ramp-up set does not blur the numbers of the sets that matter. You enter it once and every other screen uses it.'],
        ['Supersets, notes and the rest timer', 'To pair two exercises, chain one with the next: there is no rest between chained exercises, you go straight to the next. A note can sit on any exercise or on the whole session, for cues, setup or how it felt. The rest timer starts the moment you finish a set and shows the next set while it counts down. The default rest lives in settings, and an exercise can have its own. A Wear OS app can run the session from your watch.'],
        ['Who the log replaces', 'It replaces the notebook, and the arithmetic that came with it. You do not copy last week\'s weights onto a new page, add up the totals or flick back to find a number. The history stays on your phone, builds your records and charts on its own, and loads the weights from last time into a session you build. It does not tell you what to lift or promise a result; it keeps an honest record of what you did.'],
      ],
      faq: [
        ['Can I use RPE and RIR together?', 'Both can be logged on every set. Use whichever way of judging effort you already train by.'],
        ['Are warm-up sets counted as working sets?', 'No. Warm-up sets are counted apart from working sets.'],
        ['Can I add notes to a workout?', 'Yes. A note can go on any exercise or on the whole session.'],
        ['Does it work on a smartwatch?', 'A Wear OS app can run the session from your watch.'],
      ],
    },
    ar: {
      how: [
        'ابدأ يومًا من الرئيسية أو من الخطة، أو ابدأ جلسة بنيتها بنفسك.',
        'المس مجموعة وأدخل تكراراتها ووزنها، بالكيلوجرام أو الرطل.',
        'أضف RPE أو RIR للمجموعة إن كنت تتدرب بالإحساس بالجهد.',
        'أنهِ المجموعة: يبدأ مؤقت الراحة تلقائيًا وتظهر مجموعتك التالية.',
        'أنهِ الجلسة فتُحفظ على هاتفك، بملاحظاتها.',
      ],
      sections: [
        ['ماذا تحمل المجموعة المسجلة', 'كل مجموعة تحمل تكراراتها ووزنها، بالكيلوجرام أو الرطل، بحسب ما ترفع به. وإن كنت تتدرب بالإحساس بالجهد فيمكنك إضافة RPE، حيث تعني 10 أنه لم يبق شيء في خزانك وتعني 8 أنه بقي تكراران، أو RIR، حيث يعني 0 أنه لم يبق شيء ويعني 2 أنه بقي تكراران. وتُحسب مجموعات الإحماء منفصلة عن مجموعات العمل، فلا تشوّش مجموعة إحماء خفيفة أرقام المجموعات المهمة. تُدخل الرقم مرة واحدة وتستعمله كل الشاشات الأخرى.'],
        ['المجموعات المتعاقبة والملاحظات ومؤقت الراحة', 'لتجمع تمرينين اربط أحدهما بالتالي: لا راحة بين التمارين المربوطة، فتنتقل مباشرة إلى التالي. ويمكن وضع ملاحظة على أي تمرين أو على الجلسة كلها، لإرشادات أو إعداد أو لما شعرت به. يبدأ مؤقت الراحة لحظة إنهاء المجموعة ويعرض المجموعة التالية أثناء العد. والراحة الافتراضية في الإعدادات، ويمكن أن يكون لتمرين راحته الخاصة. ويمكن تشغيل الجلسة من ساعتك عبر تطبيق Wear OS.'],
        ['من يحل السجل محله', 'يحل محل الدفتر، ومحل الحساب الذي كان يرافقه. لا تنقل أوزان الأسبوع الماضي إلى صفحة جديدة، ولا تجمع المجاميع، ولا تقلّب الصفحات بحثًا عن رقم. يبقى التاريخ على هاتفك، ويبني أرقامك القياسية ورسومك البيانية وحده، ويحمّل أوزان المرة السابقة في جلسة تبنيها. وهو لا يقول لك ماذا ترفع ولا يعد بنتيجة، بل يحتفظ بسجل صادق لما فعلته.'],
      ],
      faq: [
        ['هل أستخدم RPE وRIR معًا؟', 'يمكن تسجيل الاثنين لكل مجموعة. استخدم الطريقة التي تقيس بها جهدك أصلًا.'],
        ['هل تُحسب مجموعات الإحماء مجموعات عمل؟', 'لا. مجموعات الإحماء تُحسب منفصلة عن مجموعات العمل.'],
        ['هل أضيف ملاحظات على التمرين؟', 'نعم. يمكن وضع ملاحظة على أي تمرين أو على الجلسة كلها.'],
        ['هل يعمل على الساعة الذكية؟', 'يمكن تشغيل الجلسة من ساعتك عبر تطبيق Wear OS.'],
      ],
    },
  },
  'exercise-library': {
    en: {
      how: [
        'Open More, then Exercises.',
        'Search by name, or filter by the equipment you have.',
        'Open an exercise, watch the 3D figure move through the rep, and drag it to see the other side.',
        'Read the form steps, the mistakes people make and the muscles it works.',
        'Pick the moves that suit your equipment: one pair of dumbbells covers a lot of them.',
      ],
      sections: [
        ['Seeing the movement, not just a name', 'A name like Romanian deadlift or cable row tells a beginner very little, and a still photo shows one instant of a movement that has a start, a middle and an end. In Hadeed, each of the 2,100+ exercises has a 3D figure that moves through the whole rep, so you see the path of the weight before you pick it up. Drag it to look from the side, the front or behind. The figure shows a standard rep. It cannot see your body, so treat it as a reference, not a verdict on your own form.'],
        ['Form steps, mistakes and muscles', 'Under the figure, each exercise lists its form steps in order, then the mistakes people make, then the muscles it works. That is the part you read once, standing at the machine, before the first set. The muscle list also helps when you build a routine: you can see what a move works before you add it. None of this replaces a coach who can watch you, and if a movement hurts, stop and ask someone qualified.'],
        ['Gym equipment or a home setup', 'The library covers barbell, dumbbell, machine, cable, kettlebell, band and bodyweight, so it is not written for one kind of gym. A home gym with one pair of dumbbells works as well as a full gym floor, because the exercises that fit your equipment are in there too. It is all inside the app, so it opens in a gym with no signal, and the exercises feed the plan, your routines and your log.'],
      ],
      faq: [
        ['Do I need internet to see the exercises?', 'No. The exercises and their 3D figures are inside the app, so the library opens with no signal.'],
        ['Are the exercises photos or videos?', 'Neither. Each one is a 3D figure that moves through the rep. The session videos are separate and open on YouTube.'],
        ['Can I find exercises that need no equipment?', 'Yes. Bodyweight exercises are in the library alongside dumbbell, band, kettlebell, cable, machine and barbell moves.'],
        ['Does it tell me which muscles an exercise works?', 'Yes. Every exercise lists the muscles it works, next to its form steps and common mistakes.'],
      ],
    },
    ar: {
      how: [
        'افتح المزيد ثم التمارين.',
        'ابحث بالاسم، أو صفِّ بحسب المعدات التي لديك.',
        'افتح تمرينًا وشاهد المجسّم يؤدي الحركة، واسحبه لتراها من الجهة الأخرى.',
        'اقرأ خطوات الأداء والأخطاء الشائعة والعضلات العاملة.',
        'اختر التمارين المناسبة لمعداتك: زوج دمبل واحد يغطي الكثير منها.',
      ],
      sections: [
        ['ترى الحركة لا الاسم فقط', 'اسم مثل الرفعة الميتة الرومانية أو سحب الكابل لا يقول للمبتدئ الكثير، والصورة الثابتة تعرض لحظة واحدة من حركة لها بداية ووسط ونهاية. في حديد لكل تمرين من أكثر من 2100 تمرين مجسّم 3D يؤدي الحركة كاملة، فترى مسار الوزن قبل أن تحمله. اسحبه لترى الحركة من الجانب أو من الأمام أو من الخلف. والمجسّم يؤدي تكرارًا معياريًا، ولا يرى جسمك، فاعتبره مرجعًا لا حكمًا على أدائك أنت.'],
        ['خطوات الأداء والأخطاء والعضلات', 'تحت الشخصية يعرض كل تمرين خطوات أدائه بالترتيب، ثم الأخطاء التي يقع فيها الناس، ثم العضلات التي يعمل عليها. وهذا ما تقرؤه مرة واحدة وأنت واقف عند الجهاز، قبل المجموعة الأولى. وتفيدك قائمة العضلات أيضًا عند بناء روتين، فترى ما يعمل عليه التمرين قبل أن تضيفه. ولا يغني ذلك عن مدرب يراقبك، وإن آلمتك حركة فتوقف واسأل مختصًا.'],
        ['معدات الجيم أو تجهيز البيت', 'تشمل المكتبة البار والدمبل والأجهزة والكابل والكيتلبل والأحزمة المطاطية ووزن الجسم، فهي ليست مكتوبة لنوع واحد من الصالات. وجيم منزلي بزوج دمبل يعمل مثل صالة كاملة، لأن التمارين المناسبة لمعداتك موجودة فيها أيضًا. وكل ذلك داخل التطبيق، فيُفتح في جيم بلا إشارة، وتغذي التمارين الخطة والروتينات والسجل.'],
      ],
      faq: [
        ['هل أحتاج إلى إنترنت لأرى التمارين؟', 'لا. التمارين ومجسّماتها داخل التطبيق، فتُفتح المكتبة دون إشارة.'],
        ['هل التمارين صور أم فيديوهات؟', 'لا هذا ولا ذاك. كل تمرين مجسّم 3D يؤدي الحركة. أما فيديوهات الجلسات فمنفصلة وتُفتح على يوتيوب.'],
        ['هل أجد تمارين لا تحتاج إلى معدات؟', 'نعم. تمارين وزن الجسم موجودة في المكتبة إلى جانب تمارين الدمبل والأحزمة والكيتلبل والكابل والأجهزة والبار.'],
        ['هل يخبرني بالعضلات التي يعمل عليها التمرين؟', 'نعم. كل تمرين يعرض العضلات التي يعمل عليها، بجانب خطوات أدائه وأخطائه الشائعة.'],
      ],
    },
  },
  'progress-tracker': {
    en: {
      how: [
        'Log your sets as you train: there is nothing extra to enter.',
        'Open the Progress tab to see your records, charts and muscle map.',
        'Add your bodyweight there, and your body measurements from More.',
        'Check the estimated 1RM for a lift instead of testing your max.',
        'Watch your streak, weekly goal, medals and level build up.',
      ],
      sections: [
        ['Records you never have to enter', 'Personal records are caught for every lift as you log, so there is no list to keep. When a session beats an earlier one, the finish screen says so: a new personal record, with how many exercises it covers. Before you have logged anything the records page is empty, and it fills as you log sets. The records come from your own sets, so they are only as complete as your log.'],
        ['Estimated 1RM without testing it', 'A one-rep max is the most you could lift for a single rep, and finding it by testing is hard on the body and the nerves. Hadeed shows an estimated 1RM from the sets you already logged, so you know roughly where your max sits without testing it. It is an estimate, not a measurement, and it gets more useful the more sets you log. It is a number to plan around, not a promise about what you can lift on the day.'],
        ['Charts, the muscle map and the limits', 'Volume and bodyweight each get a chart, and body measurements are kept beside them. The muscle map shows which muscles you have been training and which you have been skipping. Streaks, a weekly goal, medals and levels count the habit, and home-screen widgets show today and this week. All of it is worked out on your phone from your own log. It shows what happened, and it does not judge your body or promise a change.'],
      ],
      faq: [
        ['Do I have to enter my records by hand?', 'No. Records are caught automatically from the sets you log.'],
        ['Is the 1RM a real test?', 'No, it is an estimate worked out from your logged sets, so you do not need to test your max.'],
        ['Does Hadeed have widgets?', 'Yes. Home-screen widgets for today and this week, on iPhone and Android.'],
        ['Does my progress data leave my phone?', 'No. Records, 1RM and charts are worked out on your phone from your own log, which is never sent to a server.'],
      ],
    },
    ar: {
      how: [
        'سجّل مجموعاتك أثناء التدريب: لا شيء إضافيًا تدخله.',
        'افتح تبويب التقدم لترى أرقامك القياسية ورسومك وخريطة العضلات.',
        'أضف وزن جسمك هناك، وقياسات جسمك من المزيد.',
        'اطّلع على تقدير 1RM لتمرين بدل أن تختبر أقصى وزنك.',
        'تابع سلسلة أيامك وهدفك الأسبوعي وميدالياتك ومستواك وهي تنمو.',
      ],
      sections: [
        ['أرقام قياسية لا تدخلها بيدك', 'تُلتقط الأرقام القياسية الشخصية لكل تمرين أثناء التسجيل، فلا توجد قائمة تحتفظ بها. وحين تتجاوز جلسة ما سبقها تخبرك شاشة الإنهاء بذلك: رقم قياسي جديد، مع عدد التمارين التي شملها. وقبل أن تسجل أي شيء تكون صفحة الأرقام فارغة، ثم تمتلئ كلما سجلت مجموعات. والأرقام مصدرها مجموعاتك أنت، فهي مكتملة بقدر اكتمال سجلك.'],
        ['تقدير 1RM دون اختباره', 'أقصى تكرار واحد هو أكبر وزن تستطيع رفعه مرة واحدة، والوصول إليه بالاختبار مرهق للجسم والأعصاب. يعرض حديد تقديرًا لـ1RM من المجموعات التي سجلتها فعلًا، فتعرف تقريبًا أين يقع أقصى وزنك دون اختباره. وهو تقدير لا قياس، ويزداد نفعًا كلما سجلت مجموعات أكثر. هو رقم تخطط حوله، لا وعد بما سترفعه في يوم الاختبار.'],
        ['الرسوم وخريطة العضلات والحدود', 'للحجم ولوزن الجسم رسم بياني لكل منهما، وتُحفظ قياسات الجسم بجانبهما. وتعرض خريطة العضلات ما تدربت عليه وما أهملته. وتعدّ السلاسل والهدف الأسبوعي والميداليات والمستويات عادتك، وتعرض ويدجت الشاشة الرئيسية اليوم والأسبوع. وكل ذلك يُحسب على هاتفك من سجلك أنت. هو يعرض ما حدث، ولا يحكم على جسمك ولا يعد بتغيير.'],
      ],
      faq: [
        ['هل أدخل أرقامي القياسية يدويًا؟', 'لا. تُلتقط الأرقام القياسية تلقائيًا من المجموعات التي تسجلها.'],
        ['هل 1RM اختبار حقيقي؟', 'لا، هو تقدير يُحسب من مجموعاتك المسجلة، فلا تحتاج إلى اختبار أقصى وزنك.'],
        ['هل في حديد ويدجت؟', 'نعم. ويدجت الشاشة الرئيسية لليوم وللأسبوع متاحة على الآيفون وأندرويد.'],
        ['هل تغادر بيانات تقدمي هاتفي؟', 'لا. الأرقام القياسية و1RM والرسوم تُحسب على هاتفك من سجلك الذي لا يُرسل إلى أي خادم.'],
      ],
    },
  },
  'calorie-counter': {
    en: {
      how: [
        'Open the Food tab.',
        'Set your goal as lose, keep or gain, and Hadeed sets your targets from it.',
        'Add what you ate from the 122 common foods built in.',
        'If a food is missing, add your own, or use quick add for a one-off entry.',
        'Read the calories left today, with protein, carbs and fat beside them.',
      ],
      sections: [
        ['What the diary shows', 'The main number is calories left today, so you can see at a glance how much room is left and not do the subtraction yourself. Beside it are protein, carbs and fat, the macros behind the calories. The diary sits in the same app as your plan and your log, so a day of training and a day of eating are one tap apart instead of in two apps.'],
        ['Targets set from your goal', 'You pick a goal: lose, keep or gain. Hadeed sets your calorie and macro targets from that goal, and the diary counts down from them. They are numbers to plan a day around. Hadeed does not promise that a target will change your weight by any amount, and it is not medical or dietetic advice. If you have a health condition or an eating concern, a doctor or dietitian should set your targets, not an app.'],
        ['Your own foods, and the limits', 'The built-in list has 122 common foods, which is a starting set and not every product on a shelf. For anything else you add your own food once and reuse it, or use quick add to enter calories for a single meal. Quick add is the fast route when you only need the total. There is no account and no email: the diary and your own foods stay on your phone, and what you eat stays on the device unless you send it somewhere yourself.'],
      ],
      faq: [
        ['How many foods are built in?', '122 common foods, plus any foods you add yourself.'],
        ['Does the diary work offline?', 'Yes. The built-in foods and your own foods live on your phone, so the diary works with no signal.'],
        ['Is the calorie target medical advice?', 'No. Targets are set from your goal of lose, keep or gain, and they are not medical advice or a promise of results.'],
        ['Is my food data sent anywhere?', 'No. Nothing you eat leaves the device, and there is no account.'],
      ],
    },
    ar: {
      how: [
        'افتح تبويب الطعام.',
        'حدّد هدفك: خسارة أو ثبات أو زيادة، فيضبط حديد أهدافك منه.',
        'أضف ما أكلته من الأطعمة الشائعة المدمجة وعددها 122.',
        'إن لم تجد طعامًا فأضف طعامك الخاص، أو استخدم الإضافة السريعة لمرة واحدة.',
        'اقرأ السعرات المتبقية اليوم، وبجانبها البروتين والكربوهيدرات والدهون.',
      ],
      sections: [
        ['ماذا تعرض اليوميات', 'الرقم الرئيسي هو السعرات المتبقية اليوم، فترى بنظرة كم بقي لك دون أن تجري عملية الطرح بنفسك. وبجانبه البروتين والكربوهيدرات والدهون، أي الماكروز التي وراء السعرات. وتقع اليوميات في التطبيق نفسه الذي فيه خطتك وسجلك، فيكون يوم التدريب ويوم الأكل على بعد لمسة واحدة بدل تطبيقين منفصلين.'],
        ['أهداف تُحسب من هدفك', 'تختار هدفًا: خسارة أو ثبات أو زيادة. ويضبط حديد أهداف السعرات والماكروز من هذا الهدف، وتعد اليوميات تنازليًا منها. هي أرقام تبني حولها يومك. وحديد لا يعد بأن هدفًا ما سيغير وزنك بأي مقدار، وهو ليس نصيحة طبية أو غذائية. وإن كانت لديك حالة صحية أو مشكلة في الأكل فينبغي أن يحدد طبيب أو أخصائي تغذية أهدافك، لا تطبيق.'],
        ['أطعمتك الخاصة والحدود', 'القائمة المدمجة فيها 122 طعامًا شائعًا، وهي مجموعة بداية وليست كل منتج على الرف. ولأي شيء آخر تضيف طعامك الخاص مرة واحدة وتعيد استخدامه، أو تستخدم الإضافة السريعة لإدخال سعرات وجبة واحدة. والإضافة السريعة هي الطريق الأسرع حين لا تحتاج إلا إلى المجموع. لا حساب ولا بريد إلكتروني: اليوميات وأطعمتك تبقى على هاتفك، ويبقى ما تأكله على جهازك ما لم ترسله أنت.'],
      ],
      faq: [
        ['كم طعامًا مدمجًا في التطبيق؟', '122 طعامًا شائعًا، إضافة إلى ما تضيفه بنفسك.'],
        ['هل تعمل اليوميات دون إنترنت؟', 'نعم. الأطعمة المدمجة وأطعمتك الخاصة على هاتفك، فتعمل اليوميات دون إشارة.'],
        ['هل هدف السعرات نصيحة طبية؟', 'لا. تُحدد الأهداف من هدفك: خسارة أو ثبات أو زيادة، وهي ليست نصيحة طبية ولا وعدًا بنتيجة.'],
        ['هل تُرسل بيانات طعامي إلى أي مكان؟', 'لا. لا يغادر ما تأكله جهازك، ولا يوجد حساب.'],
      ],
    },
  },
  'beginner-workout-plan': {
    en: {
      how: [
        'Open Hadeed and pick the days you can train, at the gym or at home.',
        'Open the Plan tab: your first plan is full body, with sets, reps and rest written in.',
        'Start a day and follow the warm-up, then the moves in order, then the cool-down.',
        'Tap a move to watch its figure loop through the rep and read its form steps.',
        'Watch the session video, in English or Arabic, then come back for the next day.',
      ],
      sections: [
        ['Why a beginner plan starts full body', 'A full body plan means each session has moves for the whole body, so a person who can only train two or three days a week is not leaving areas out. Hadeed starts there. As the number of days you pick goes up, the plan grows into an upper/lower split and then into splits, so you do not have to rebuild it by hand each time your week changes. The days you pick decide the shape of the plan.'],
        ['A first week, walked through', 'Say you pick three days. On the first one you open the day and begin with the warm-up, step by step. The first move shows a figure that loops through the rep, with form steps under it. You do your sets, the rest is written in, and the rest timer counts it down. After the last move comes the cool-down. The day turns to done on the week view, and you can watch the session video, in English or Arabic, any time.'],
        ['What it will not do', 'The plan tells you what to do today. It does not promise a result, it does not set a bodyweight target, and it cannot watch you lift, so a person who can stand next to you is still worth having. If you have an injury or a health condition, ask a qualified person before you begin. When the plan feels too small for you, build your own routines: they go on the same week as the plan.'],
      ],
      faq: [
        ['How many days a week should a beginner pick?', 'Pick the days you can actually keep. Hadeed takes anything from one to seven and builds the plan around them.'],
        ['Can I do the beginner plan at home?', 'Yes. Say you train at home and the plan is written for home, with the exercises that fit your equipment.'],
        ['What if I want to leave the plan later?', 'You can build your own routines, from push pull legs to 5x5, and put them on the same week as the plan.'],
        ['Does the beginner plan work without internet?', 'Yes. The plan, the moves and their figures are inside the app. Only the session videos need a connection.'],
      ],
    },
    ar: {
      how: [
        'افتح حديد واختر الأيام التي تستطيع التدريب فيها، في الجيم أو في البيت.',
        'افتح تبويب الخطة: خطتك الأولى للجسم كامل، بمجموعاتها وتكراراتها وراحتها مكتوبة.',
        'ابدأ يومًا واتبع الإحماء، ثم التمارين بالترتيب، ثم التهدئة.',
        'المس تمرينًا لتشاهد شخصيته تكرر الحركة وتقرأ خطوات أدائه.',
        'شاهد فيديو الجلسة، بالعربية أو الإنجليزية، ثم عد لليوم التالي.',
      ],
      sections: [
        ['لماذا تبدأ خطة المبتدئين بالجسم كامل', 'خطة الجسم كامل تعني أن في كل جلسة تمارين للجسم كله، فمن لا يستطيع التدريب إلا يومين أو ثلاثة في الأسبوع لا يترك مناطق دون عمل. ويبدأ حديد من هناك. وكلما زاد عدد الأيام التي تختارها تتحول الخطة إلى تقسيم علوي وسفلي ثم إلى تقسيمات، فلا تحتاج إلى إعادة بنائها بيدك كلما تغير أسبوعك. أيامك هي التي تحدد شكل الخطة.'],
        ['أسبوع أول خطوة بخطوة', 'لنفترض أنك اخترت ثلاثة أيام. في أولها تفتح اليوم وتبدأ بالإحماء، خطوة بخطوة. يعرض أول تمرين شخصية تكرر الحركة، وتحتها خطوات الأداء. تؤدي مجموعاتك، والراحة مكتوبة، ويعدّها مؤقت الراحة تنازليًا. وبعد آخر تمرين تأتي التهدئة. فيتحول اليوم إلى مكتمل في شاشة الأسبوع، ويمكنك مشاهدة فيديو الجلسة، بالعربية أو الإنجليزية، في أي وقت.'],
        ['ما لا تفعله الخطة', 'الخطة تقول لك ماذا تفعل اليوم. هي لا تعد بنتيجة، ولا تضع هدفًا لوزن جسمك، ولا تستطيع أن تراقبك وأنت ترفع، فيبقى وجود شخص يقف بجانبك مفيدًا. وإن كانت لديك إصابة أو حالة صحية فاسأل مختصًا قبل أن تبدأ. وحين تشعر أن الخطة صارت صغيرة عليك فابنِ روتيناتك الخاصة: توضع على أسبوع الخطة نفسه.'],
      ],
      faq: [
        ['كم يومًا في الأسبوع يختار المبتدئ؟', 'اختر الأيام التي تستطيع المواظبة عليها فعلًا. يقبل حديد من يوم إلى سبعة أيام ويبني الخطة حولها.'],
        ['هل أستطيع تنفيذ خطة المبتدئين في البيت؟', 'نعم. قل إنك تتدرب في البيت فتُكتب الخطة للبيت، بالتمارين التي تناسب معداتك.'],
        ['ماذا لو أردت ترك الخطة لاحقًا؟', 'يمكنك بناء روتيناتك الخاصة، من الدفع والسحب والأرجل إلى 5x5، ووضعها على أسبوع الخطة نفسه.'],
        ['هل تعمل خطة المبتدئين دون إنترنت؟', 'نعم. الخطة والتمارين ومجسّماتها داخل التطبيق. فقط فيديوهات الجلسات تحتاج إلى اتصال.'],
      ],
    },
  },
  'custom-routines': {
    en: {
      how: [
        'Open More, then Routines.',
        'Create a routine and give it a name, such as Push, Pull or Legs.',
        'Add exercises from the library to it.',
        'Put the routine on a day of your week, next to the plan.',
        'Or tap the muscles you want on the body map and let Hadeed build the session.',
      ],
      sections: [
        ['Programs you already run', 'Push pull legs, upper lower, full body, a bro split and 5x5 are all programs people already follow, and Hadeed does not ask you to give them up. You build each as a routine, with your own exercises, in your own order. Hadeed does not judge the program or swap it for its own. It gives your program a place to live, a week to sit on and a log that adds itself up.'],
        ['Building a session from the body map', 'Some days you have no routine and just know what you want to train. Tap the muscles you want on a front and back body map and Hadeed builds the session from them. The session comes loaded with the weights you lifted last time, so you start where you left off and do not look back through old entries. Pair exercises into a superset when you want to go straight from one to the next.'],
        ['How routines sit beside the plan', 'Your routines go on the same week as the plan, so a lifter who runs push pull legs on three days and uses Hadeed\'s plan for the rest of the week sees both in one place. Routines are built and stored on your phone, so you can plan a new split on a plane and train it in a gym with no signal. They are your program: Hadeed will not change them behind your back.'],
      ],
      faq: [
        ['Can I run 5x5 in Hadeed?', 'Yes. 5x5 is one of the programs you can build as your own routine.'],
        ['Can I use supersets in a routine?', 'Yes. Supersets are for the exercises you pair together.'],
        ['Does Hadeed change my routine for me?', 'No. A routine is the program you built. The plan is separate, and both go on the same week.'],
        ['Can I build a routine without internet?', 'Yes. Routines are built and stored on your phone, so no connection is needed.'],
      ],
    },
    ar: {
      how: [
        'افتح المزيد ثم الروتينات.',
        'أنشئ روتينًا وسمِّه، مثل الدفع أو السحب أو الأرجل.',
        'أضف إليه تمارين من المكتبة.',
        'ضع الروتين في يوم من أسبوعك، بجانب الخطة.',
        'أو المس العضلات التي تريدها على خريطة الجسم ودع حديد يبني الجلسة.',
      ],
      sections: [
        ['برامج تتبعها بالفعل', 'الدفع والسحب والأرجل، والعلوي والسفلي، والجسم كامل، وتقسيمة البودي بلدر، و5x5 كلها برامج يتبعها الناس أصلًا، ولا يطلب منك حديد التخلي عنها. تبني كل برنامج كروتين، بتمارينك أنت وبترتيبك أنت. وحديد لا يحكم على البرنامج ولا يستبدل به برنامجه. بل يمنح برنامجك مكانًا يعيش فيه، وأسبوعًا يوضع عليه، وسجلًا يجمع الأرقام وحده.'],
        ['بناء جلسة من خريطة الجسم', 'في بعض الأيام لا يكون لديك روتين، وتعرف فقط ما تريد تدريبه. المس العضلات التي تريدها على خريطة الجسم من الأمام والخلف فيبني حديد الجلسة منها. وتأتي الجلسة محمّلة بالأوزان التي رفعتها آخر مرة، فتبدأ من حيث انتهيت ولا تعود إلى السجلات القديمة. واجمع التمارين في مجموعة متعاقبة حين تريد الانتقال مباشرة من تمرين إلى آخر.'],
        ['كيف تجلس الروتينات بجانب الخطة', 'توضع روتيناتك على أسبوع الخطة نفسه، فمن يتبع الدفع والسحب والأرجل في ثلاثة أيام ويستخدم خطة حديد لبقية الأسبوع يراهما معًا في مكان واحد. وتُبنى الروتينات وتُحفظ على هاتفك، فتستطيع تخطيط تقسيم جديد في الطائرة والتدرب عليه في جيم بلا إشارة. هي برنامجك أنت: لا يغيّرها حديد من وراء ظهرك.'],
      ],
      faq: [
        ['هل أستطيع تنفيذ 5x5 في حديد؟', 'نعم. 5x5 من البرامج التي تستطيع بناءها كروتين خاص بك.'],
        ['هل أستخدم المجموعات المتعاقبة في الروتين؟', 'نعم. المجموعات المتعاقبة للتمارين التي تجمعها معًا.'],
        ['هل يغيّر حديد روتيني من تلقاء نفسه؟', 'لا. الروتين هو البرنامج الذي بنيته. الخطة منفصلة، ويوضع الاثنان على الأسبوع نفسه.'],
        ['هل أبني روتينًا دون إنترنت؟', 'نعم. تُبنى الروتينات وتُحفظ على هاتفك، فلا حاجة إلى اتصال.'],
      ],
    },
  },
  'offline-gym-app': {
    en: {
      how: [
        'Install Hadeed from the App Store, or join the Android closed test, and open it: no account to create.',
        'Plan, log, browse exercises and count calories with no signal, or with airplane mode on.',
        'Open More, then Settings, to choose units, theme, rest timer and the day your week starts.',
        'In Settings, back up to one file, or export your workouts as a CSV.',
        'Coming from another workout app? Use Import from another app in Settings.',
      ],
      sections: [
        ['What works with no signal', 'The plan is built on your phone, and so are the logging, the rest timer, your routines, the food diary and your progress charts. The 2,100+ exercises and their 3D figures are inside the app. That is why Hadeed opens instantly in a basement gym, on a plane or anywhere else the signal drops, and never waits on a connection. Only the session videos, which open on YouTube, and the optional AI coach need one.'],
        ['What stays on your phone', 'Your training history lives on your phone. There is no account, no email, no ads and nothing behind a paywall. Anonymous usage statistics and crash reports, which help fix bugs, are sent when there is a connection, and they never include your workouts, weights, notes or food. One limit follows from having no account: your history does not follow you to a new phone by itself, which is what the backup file is for.'],
        ['Backups, exports and moving in', 'Back up everything to one file whenever you want, and restore it on another phone. Export a CSV and the sessions open in any spreadsheet. If you are moving from another workout app, Hadeed imports the common export formats, so your history comes with you instead of starting at zero. The app is available in 30 languages, including full right-to-left Arabic, and has big buttons, a dark or light theme and a screen that can stay on mid-set.'],
      ],
      faq: [
        ['Does Hadeed collect my workout data?', 'No. Your history stays on your phone unless you turn on health sync or the AI coach yourself. Anonymous usage statistics and crash reports are sent when there is a connection, and they never include your workouts, weights, notes or food.'],
        ['How do I move to a new phone?', 'Back up to one file in Settings and restore it on the new phone. There is no account, so the file is how your history travels.'],
        ['Which languages does Hadeed support?', '30 languages, including full right-to-left Arabic.'],
        ['Which phones does it run on?', 'iPhone, from the App Store. On Android it is in a closed test you can join by email, with a Wear OS app that runs the session from your watch.'],
      ],
    },
    ar: {
      how: [
        'ثبّت حديد من App Store، أو انضم إلى الاختبار المغلق على أندرويد، وافتحه: لا حساب تنشئه.',
        'خطط وسجّل وتصفح التمارين واحسب السعرات دون إشارة، أو مع وضع الطيران.',
        'افتح المزيد ثم الإعدادات لتختار الوحدات والمظهر ومؤقت الراحة واليوم الذي يبدأ منه أسبوعك.',
        'من الإعدادات انسخ بياناتك احتياطيًا في ملف واحد، أو صدّر تمارينك بصيغة CSV.',
        'قادم من تطبيق تمارين آخر؟ استخدم الاستيراد من تطبيق آخر في الإعدادات.',
      ],
      sections: [
        ['ما الذي يعمل دون إشارة', 'تُبنى الخطة على هاتفك، وكذلك التسجيل ومؤقت الراحة وروتيناتك ويوميات الطعام ورسوم تقدمك. وأكثر من 2100 تمرين برسومها المتحركة داخل التطبيق. لهذا يفتح حديد فورًا في جيم تحت الأرض أو في الطائرة أو أي مكان تنقطع فيه الإشارة، ولا ينتظر اتصالًا أبدًا. ولا يحتاج إلى اتصال سوى فيديوهات الجلسات التي تُفتح على يوتيوب ومدرّب الذكاء الاصطناعي الاختياري.'],
        ['ما الذي يبقى على هاتفك', 'تاريخك التدريبي يعيش على هاتفك. لا حساب ولا بريد إلكتروني ولا إعلانات ولا شيء خلف اشتراك مدفوع. وتُرسل إحصاءات الاستخدام المجهولة وتقارير الأعطال، التي تساعد في إصلاح الأخطاء، عند وجود اتصال، ولا تتضمن أبدًا تمارينك أو أوزانك أو ملاحظاتك أو طعامك. وتنتج عن غياب الحساب حدود واحدة: تاريخك لا ينتقل إلى هاتف جديد من تلقاء نفسه، ولهذا وُجد ملف النسخ الاحتياطي.'],
        ['النسخ الاحتياطي والتصدير والانتقال إلى حديد', 'انسخ كل شيء احتياطيًا في ملف واحد متى شئت، واستعده على هاتف آخر. وصدّر ملف CSV فتُفتح الجلسات في أي جدول بيانات. وإن كنت قادمًا من تطبيق تمارين آخر فيستورد حديد صيغ التصدير الشائعة، فيأتي تاريخك معك بدل أن تبدأ من الصفر. والتطبيق متاح بـ30 لغة، منها العربية بدعم كامل لاتجاه اليمين إلى اليسار، وفيه أزرار كبيرة ومظهر داكن أو فاتح وشاشة يمكن إبقاؤها مضاءة أثناء المجموعة.'],
      ],
      faq: [
        ['هل يجمع حديد بيانات تمريني؟', 'لا. تاريخك يبقى على هاتفك ما لم تفعّل بنفسك المزامنة الصحية أو مدرّب الذكاء الاصطناعي. وتُرسل إحصاءات الاستخدام المجهولة وتقارير الأعطال عند وجود اتصال، ولا تتضمن أبدًا تمارينك أو أوزانك أو ملاحظاتك أو طعامك.'],
        ['كيف أنتقل إلى هاتف جديد؟', 'انسخ بياناتك احتياطيًا في ملف واحد من الإعدادات واستعده على الهاتف الجديد. لا يوجد حساب، فالملف هو وسيلة انتقال تاريخك.'],
        ['ما اللغات التي يدعمها حديد؟', '30 لغة، منها العربية بدعم كامل لاتجاه اليمين إلى اليسار.'],
        ['على أي هواتف يعمل؟', 'الآيفون من App Store. وعلى أندرويد هو في اختبار مغلق تنضم إليه بالبريد الإلكتروني، مع تطبيق Wear OS يشغّل الجلسة من ساعتك.'],
      ],
    },
  },
};
for (const f of FEATURES) {
  const m = MORE[f.slug];
  if (!m) throw new Error(`features-data: no depth content for ${f.slug}`);
  for (const lang of ['en', 'ar']) {
    f[lang].how = m[lang].how;
    f[lang].sections = m[lang].sections;
    f[lang].faq = [...f[lang].faq, ...m[lang].faq];
  }
}

// Written whole in their own file, so they join after the loops above.
FEATURES.push(...CALCULATOR_PAGES);

UI.en.howH = 'How it works';
UI.ar.howH = 'كيف يعمل';
UI.en.hubIntroH = 'What Hadeed is';
UI.ar.hubIntroH = 'ما هو حديد';
UI.en.hubIntro = [
  'Hadeed is a gym workout tracker and planner that works offline. Open it, pick the days you can train, at the gym or at home, and it lays out the week: what to train each day, how many sets and reps, and how long to rest. Then it tracks each day as you go, so the plan and the log are one thing and not two.',
  'It shows every move with a 3D figure you can turn, logs your sets with a rest timer that starts itself, and counts your calories next to your training. Records, an estimated 1RM, charts and a muscle map come from the sets you log. It is made for beginners who want to be told what to do today, for lifters chasing progressive overload, and for anyone who kept a gym log in a notebook.',
  'Your training stays on your phone. There is no account, no email, no ads and nothing behind a paywall, and it works without signal. It is on the App Store, and in a closed test on Android, in 30 languages, including right-to-left Arabic. Hadeed is Arabic for iron. Each page below goes into one part of the app.',
];
UI.ar.hubIntro = [
  'حديد تطبيق لتسجيل تمارين الجيم وتخطيطها يعمل دون إنترنت. افتحه واختر الأيام التي تستطيع التدريب فيها، في الجيم أو في البيت، فيرتب لك الأسبوع: ماذا تتدرب كل يوم، وكم مجموعة وتكرارًا، وكم تستريح. ثم يتابع كل يوم أثناء التقدم، فتكون الخطة والسجل شيئًا واحدًا لا شيئين.',
  'يعرض كل تمرين بمجسّم 3D يؤدي الحركة، ويسجل مجموعاتك بمؤقت راحة يبدأ تلقائيًا، ويحسب سعراتك بجانب تمرينك. والأرقام القياسية وتقدير 1RM والرسوم البيانية وخريطة العضلات كلها تأتي من المجموعات التي تسجلها. وهو مصنوع للمبتدئين الذين يريدون أن يُقال لهم ماذا يفعلون اليوم، وللمتدربين الذين يطاردون التحميل التدريجي، ولكل من كان يدوّن تمارينه في دفتر.',
  'تدريبك يبقى على هاتفك. لا حساب ولا بريد إلكتروني ولا إعلانات ولا شيء خلف اشتراك مدفوع، ويعمل بدون إشارة. وهو متاح على App Store، وفي اختبار مغلق على أندرويد، بـ30 لغة، منها العربية من اليمين إلى اليسار. وحديد معناها الحديد بالعربية. وكل صفحة في الأسفل تتناول جزءًا واحدًا من التطبيق.',
];
