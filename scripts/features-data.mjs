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
      h1: '5,800+ exercises, and you see each one move',
      title: 'Exercise Library: 5,800+ Animated Exercises | Hadeed',
      description: 'Over 5,000 exercises come with a drawn figure that loops through the rep, plus form steps, common mistakes and the muscles worked. Gym or home equipment.',
      lede: 'A name is not a movement. Each exercise loops as a drawn figure, so you see the rep before you do it.',
      points: [
        'More than 5,800 exercises, over 5,000 of them drawn as a figure that loops through the rep.',
        'Form steps for each one, and the mistakes people make.',
        'The muscles each exercise works.',
        'Barbell, dumbbell, machine, cable, kettlebell, band and bodyweight.',
        'A home gym with one pair of dumbbells works as well as a full gym floor.',
      ],
      faq: [
        ['How many exercises does Hadeed have?', 'More than 5,800. Over 5,000 come with a drawn figure that loops through the rep.'],
        ['Does each exercise show proper form?', 'Yes. Each one has form steps, the common mistakes and the muscles it works.'],
        ['Can I train at home with it?', 'Yes. The library covers dumbbells, bands, kettlebells and bodyweight as well as gym machines.'],
      ],
    },
    ar: {
      name: 'مكتبة التمارين',
      h1: 'أكثر من 5800 تمرين، وترى كل واحد يتحرك',
      title: 'مكتبة تمارين الجيم: أكثر من 5800 تمرين | حديد',
      description: 'أكثر من 5000 تمرين بشخصية مرسومة تكرر الحركة، مع خطوات الأداء والأخطاء الشائعة والعضلات العاملة. بأدوات الجيم أو البيت. مجاني وبدون إنترنت.',
      lede: 'الاسم وحده لا يشرح الحركة. كل تمرين يتكرر كشخصية مرسومة، فترى الأداء قبل أن تبدأ.',
      points: [
        'أكثر من 5800 تمرين، منها أكثر من 5000 بشخصية مرسومة تكرر الحركة.',
        'خطوات أداء لكل تمرين، والأخطاء الشائعة.',
        'العضلات التي يعمل عليها كل تمرين.',
        'بار ودمبل وأجهزة وكابل وكيتلبل وأحزمة مطاطية ووزن الجسم.',
        'جيم منزلي بزوج دمبل يعمل مثل صالة كاملة.',
      ],
      faq: [
        ['كم تمرينًا في حديد؟', 'أكثر من 5800 تمرين، منها أكثر من 5000 بشخصية مرسومة تكرر الحركة.'],
        ['هل يشرح كل تمرين طريقة الأداء الصحيحة؟', 'نعم. لكل تمرين خطوات أداء والأخطاء الشائعة والعضلات العاملة.'],
        ['هل أستطيع التمرين في البيت به؟', 'نعم. المكتبة تشمل الدمبل والأحزمة المطاطية والكيتلبل ووزن الجسم إلى جانب أجهزة الجيم.'],
      ],
    },
  },
  {
    slug: 'progress-tracker',
    shot: 'progress',
    related: ['gym-workout-log', 'calorie-counter', 'workout-planner'],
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
        'Home-screen widgets for today and this week on Android.',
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
        'ويدجت للشاشة الرئيسية لليوم وللأسبوع على أندرويد.',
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
    related: ['progress-tracker', 'workout-planner', 'offline-gym-app'],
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
        'Every move drawn as a figure that loops through the rep, with form steps.',
      ],
      faq: [
        ['I have never trained. Where do I start?', 'Pick the days you can train and Hadeed gives you a full body plan, with sets, reps and rest written in for each day.'],
        ['Will the plan change as I train more days?', 'Yes. It grows into upper/lower and splits as the days go up.'],
        ['How do I know how to do a move?', 'Each move is drawn as a figure that loops through the rep, with form steps and common mistakes, and each session has a video.'],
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
        'كل تمرين مرسوم كشخصية تكرر الحركة، مع خطوات الأداء.',
      ],
      faq: [
        ['لم أتمرن من قبل. من أين أبدأ؟', 'اختر الأيام التي تستطيع التدريب فيها، ويعطيك حديد خطة للجسم كامل مع المجموعات والتكرارات والراحة لكل يوم.'],
        ['هل تتغير الخطة إذا زادت أيام تمريني؟', 'نعم. تتحول إلى علوي وسفلي وتقسيمات كلما زادت الأيام.'],
        ['كيف أعرف طريقة أداء التمرين؟', 'كل تمرين مرسوم كشخصية تكرر الحركة، مع خطوات الأداء والأخطاء الشائعة، ولكل جلسة فيديو.'],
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
    ctaH: 'Know what to train today.', ctaMeta: 'Free · No ads · No account', downloadAria: 'Download Hadeed',
    appleAlt: 'Download on the App Store', playAlt: 'Get it on Google Play', playImg: 'google-play-en.png',
    hubTitle: 'Hadeed Features: Gym Planner, Log & Calories',
    hubDescription: 'Every Hadeed feature: a weekly workout planner, a set-by-set gym log, 5,800+ animated exercises, PRs and 1RM, a calorie counter, all offline.',
    hubH1: 'Everything Hadeed does',
    hubLede: 'A gym workout planner and log that works offline: it plans your week, shows every move, logs every set and counts your calories.',
    shotAlt: {
      week: 'The Hadeed week plan: days trained over six weeks and the sessions for this week',
      session: 'A Hadeed session in progress: bench press sets, reps, weight and the coach cue',
      exercise: 'The Hadeed bench press page: the drawn figure, muscles worked and form steps',
      progress: 'The Hadeed progress screen: bodyweight, measurements and a consistency heatmap',
      food: 'The Hadeed food diary: calories left today with protein, carbs and fat',
    },
    ogAlt: 'Hadeed: the week plan screen, days trained over six weeks and today\'s push session',
    appDesc: 'Hadeed is a free gym workout tracker and planner that works offline: a week plan, 5,800+ exercises you see move, sets, PRs and calories. No ads, no account.',
  },
  ar: {
    dir: 'rtl', locale: 'ar_EG', brand: 'حديد',
    features: 'المزايا', breadcrumb: 'مسار التنقل', crumbDownload: 'تحميل حديد',
    whatH: 'ماذا يفعل', faqH: 'أسئلة شائعة', moreH: 'المزيد في حديد', allFeatures: 'كل مزايا حديد',
    ctaH: 'اعرف ماذا تتدرب اليوم.', ctaMeta: 'مجاني · بلا إعلانات · بدون حساب', downloadAria: 'تحميل حديد',
    appleAlt: 'حمّل من App Store', playAlt: 'احصل عليه من Google Play', playImg: 'google-play-ar.png',
    hubTitle: 'مزايا حديد: مخطط وسجل تمارين الجيم والسعرات',
    hubDescription: 'كل مزايا حديد: مخطط تمارين أسبوعي، وسجل جيم لكل مجموعة، وأكثر من 5800 تمرين متحرك، والأرقام القياسية و1RM، وعداد سعرات، وكلها بدون إنترنت.',
    hubH1: 'كل ما يفعله حديد',
    hubLede: 'مخطط وسجل لتمارين الجيم يعمل بدون إنترنت: يرتب أسبوعك، ويعرض كل تمرين، ويسجل كل مجموعة، ويحسب سعراتك.',
    shotAlt: {
      week: 'خطة الأسبوع في حديد: أيام التمرين في آخر ستة أسابيع وجلسات هذا الأسبوع',
      session: 'جلسة جارية في حديد: مجموعات البنش برس والتكرارات والوزن ونصيحة المدرب',
      exercise: 'صفحة البنش برس في حديد: الشخصية المرسومة والعضلات العاملة وخطوات الأداء',
      progress: 'شاشة التقدم في حديد: وزن الجسم والقياسات وخريطة الاستمرارية',
      food: 'يوميات الطعام في حديد: السعرات المتبقية اليوم مع البروتين والكربوهيدرات والدهون',
    },
    ogAlt: 'حديد: شاشة خطة الأسبوع، أيام التمرين في آخر ستة أسابيع وتمرين الدفع اليوم',
    appDesc: 'حديد تطبيق مجاني لتسجيل تمارين الجيم وتخطيطها يعمل بدون إنترنت: خطة أسبوعية، وأكثر من 5800 تمرين تراها تتحرك، ومجموعات وأرقام قياسية وسعرات.',
  },
};

// Rafiq's page shape: each feature also answers "does it work offline" in its own section, and
// carries a fourth question. Sourced like the rest: the listing's WORKS OFFLINE paragraph, plus
// the app itself (figures, foods and plans ship in assets/; only the coaching videos open on
// YouTube). `h` overrides the section heading where offline is the page's own subject.
const DEPTH = {
  'workout-planner': {
    en: { p: 'The plan is built on your phone, so it works with no signal. Every move in it, with its drawn figure and form steps, is inside the app. Only the session videos need a connection: they open on YouTube.', faq: ['Can I change the day my week starts?', 'Yes. Your week starts on the day you choose.'] },
    ar: { p: 'تُبنى الخطة على هاتفك، فتعمل دون إنترنت. كل تمرين فيها، برسمه المتحرك وخطوات أدائه، موجود داخل التطبيق. فقط فيديوهات الجلسات تحتاج إلى اتصال، لأنها تُفتح على يوتيوب.', faq: ['هل أستطيع تغيير يوم بداية الأسبوع؟', 'نعم. يبدأ أسبوعك من اليوم الذي تختاره.'] },
  },
  'gym-workout-log': {
    en: { p: 'Logging never waits on a connection: sets, the rest timer and your notes save on your phone the moment you tap. A Wear OS app can run the session from your watch.', faq: ['Can I log supersets?', 'Yes. Pair exercises into a superset and log them together.'] },
    ar: { p: 'التسجيل لا ينتظر الاتصال أبدًا: المجموعات ومؤقت الراحة وملاحظاتك تُحفظ على هاتفك لحظة الضغط. ويمكن تشغيل الجلسة من ساعتك عبر تطبيق Wear OS.', faq: ['هل أستطيع تسجيل المجموعات المتعاقبة (سوبر سِت)؟', 'نعم. اجمع التمارين في مجموعة متعاقبة وسجّلها معًا.'] },
  },
  'exercise-library': {
    en: { p: 'The 5,800+ exercises and their drawn figures are inside the app, so the library opens in a basement gym with no signal. Search, form steps and muscles all work offline.', faq: ['What equipment does it cover?', 'Barbell, dumbbell, machine, cable, kettlebell, band and bodyweight.'] },
    ar: { p: 'أكثر من 5800 تمرين برسومها المتحركة موجودة داخل التطبيق، فتفتح المكتبة في جيم تحت الأرض بلا إشارة. البحث وخطوات الأداء والعضلات كلها تعمل دون إنترنت.', faq: ['ما المعدات التي تغطيها؟', 'البار والدمبل والأجهزة والكابل والكيتل بل والأحبال المطاطية ووزن الجسم.'] },
  },
  'progress-tracker': {
    en: { p: 'Records, 1RM and charts are worked out on your phone from your own log, so they update the second you finish a set, signal or not. Your log is never sent to a server.', faq: ['Does it show which muscles I skip?', 'Yes. A muscle map shows what you have been training and what you have been skipping.'] },
    ar: { p: 'الأرقام القياسية و1RM والرسوم البيانية تُحسب على هاتفك من سجلك، فتتحدث لحظة إنهاء المجموعة، بإشارة أو بدونها. سجلك لا يُرسل إلى أي خادم.', faq: ['هل يعرض العضلات التي أهملتها؟', 'نعم. خريطة العضلات تعرض ما تدربت عليه وما أهملته.'] },
  },
  'calorie-counter': {
    en: { p: 'The 122 built-in foods and your own foods live on your phone, so the diary works offline and nothing you eat leaves the device.', faq: ['Do I need an account to count calories?', 'No. There is no account and no email; the diary stays on your phone.'] },
    ar: { p: 'الأطعمة الـ122 المدمجة وأطعمتك الخاصة محفوظة على هاتفك، فتعمل يوميات الطعام دون إنترنت، ولا يغادر ما تأكله جهازك.', faq: ['هل أحتاج إلى حساب لحساب السعرات؟', 'لا. لا حساب ولا بريد إلكتروني، واليوميات تبقى على هاتفك.'] },
  },
  'beginner-workout-plan': {
    en: { p: 'The plan, the moves and their figures are all inside the app and work with no signal. The session videos, in English or Arabic, open on YouTube and need a connection.', faq: ['Is the beginner plan free?', 'Yes. Hadeed is free, with no ads and nothing behind a paywall.'] },
    ar: { p: 'الخطة والتمارين ورسومها كلها داخل التطبيق وتعمل دون إنترنت. أما فيديوهات الجلسات، بالعربية أو الإنجليزية، فتُفتح على يوتيوب وتحتاج إلى اتصال.', faq: ['هل خطة المبتدئين مجانية؟', 'نعم. حديد مجاني، بلا إعلانات ولا شيء مدفوع.'] },
  },
  'custom-routines': {
    en: { p: 'Routines are built and stored on your phone, so you can plan a new split on a plane and train it in a gym with no signal.', faq: ['Can I mix my routines with the plan?', 'Yes. Your routines go on the same week as the plan.'] },
    ar: { p: 'تُبنى الروتينات وتُحفظ على هاتفك، فتستطيع تخطيط تقسيم جديد في الطائرة والتدرب عليه في جيم بلا إشارة.', faq: ['هل أستطيع دمج روتيناتي مع الخطة؟', 'نعم. روتيناتك توضع على أسبوع الخطة نفسه.'] },
  },
  'offline-gym-app': {
    en: { h: 'What still needs the internet', p: 'Very little. The session and coaching videos open on YouTube. Anonymous usage statistics and crash reports, which help fix bugs, are sent when there is a connection; they never include your workouts, weights, notes or food.', faq: ['Is Hadeed free?', 'Yes. No ads, no subscription and nothing behind a paywall.'] },
    ar: { h: 'ما الذي يحتاج إلى إنترنت', p: 'القليل فقط. فيديوهات الجلسات والتدريب تُفتح على يوتيوب. وإحصاءات الاستخدام المجهولة وتقارير الأعطال، التي تساعد في إصلاح الأخطاء، تُرسل عند وجود اتصال، ولا تتضمن أبدًا تمارينك أو أوزانك أو ملاحظاتك أو طعامك.', faq: ['هل حديد مجاني؟', 'نعم. بلا إعلانات ولا اشتراك ولا شيء مدفوع.'] },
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
