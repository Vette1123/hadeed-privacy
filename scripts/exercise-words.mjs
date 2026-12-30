// The words around the exercise library: page labels, group intros and the gym names people type.
// The exercises themselves (names, steps, mistakes) are data from the app, content/exercises.json.
//
// WHAT A PAGE MAY SAY: what a move is, which muscles it works, and how to pick one. No promises
// about results, no medical advice.

/** Arabic counts change the noun: 3 تمارين, 11 تمرينًا, 100 تمرين. */
export function countAr(n) {
  if (n === 1) return 'تمرين واحد';
  if (n === 2) return 'تمرينان';
  const rest = n % 100;
  if (rest >= 3 && rest <= 10) return `${n} تمارين`;
  if (rest >= 11) return `${n} تمرينًا`;
  return `${n} تمرين`;
}
const many = (n) => n.toLocaleString('en-US');
export const countEn = (n) => `${many(n)} ${n === 1 ? 'exercise' : 'exercises'}`;

export const EX = {
  en: {
    library: 'Exercises',
    showH: (n) => `${many(n)} exercises, shown and explained`,
    showP: 'Each one has its own page: a 3D figure that moves through the rep and turns under your finger, the steps, and the muscles it works. Free to read here, nothing to install. In the app you log your sets on them.',
    showAll: (n) => `See all ${many(n)} exercises`, showGear: 'By equipment', showKnown: 'The best-known moves', showFigure: 'A 3D figure doing a barbell squat',
    findL: 'Find an exercise', findP: 'Bench press, back, plank…', findSome: '{n} found', findWide: 'No match with these filters. {n} found in the whole library.', findNone: 'No exercise has that name. Try a shorter word.', findEmpty: 'No exercise fits all of these filters. Change one of them.', findWait: 'Searching…', findLost: 'The search did not load. Check your connection and try again, or use the lists below.',
    anyMuscle: 'Any muscle', anyGear: 'Any equipment', anyLevel: 'Any level', noGear: 'No equipment', findClear: 'Clear', findMore: 'Show more',
    seeAll: (n, label) => `See all ${many(n)} ${label[0].toLowerCase()}${label.slice(1)}`,
    hubTitle: (n) => `${many(n)} Gym Exercises With 3D Figures | Hadeed`,
    hubDescription: (n) => `${many(n)} gym and home exercises, each with a 3D figure, clear steps, the muscles it works and the mistakes to avoid. Browse by muscle or equipment.`,
    hubH1: 'Gym exercises, shown and explained',
    hubLede: (n) => `${many(n)} exercises with a 3D figure that moves through the rep, the steps in order, the muscles worked and the mistakes beginners make. Pick a muscle, or pick what you have to train with.`,
    byMuscle: 'By muscle', byGear: 'By equipment', all: 'All exercises', startWith: 'Start with these', startText: 'The moves most programmes are built from.',
    narrow: 'Narrow it down', primary: 'Main muscle', secondary: 'Also works', gear: 'Equipment', level: 'Level', aka: 'Also called',
    howH: (name) => `How to do the ${name}`, mistakesH: 'Common mistakes', insteadH: 'Same muscle, other ways to train it', browseH: 'Keep browsing', more: 'See them all',
    figureAlt: (name) => `${name}: a 3D figure doing the exercise, the working muscles lit`,
    shows: (link, name) => `The figure shows the ${link}, the closest move we have a figure for. The steps below are for the ${name}.`,
    turn: 'Drag to turn', pause: 'Pause the figure', play: 'Play the figure',
    allH: (label) => `All ${label}`, seeLibrary: 'The whole exercise library', and: ' and ', comma: ', ',
    level1: { Beginner: 'a beginner', Intermediate: 'an intermediate', Advanced: 'an advanced' },
  },
  ar: {
    library: 'التمارين',
    showH: (n) => `${countAr(n)} بمجسّمات 3D والشرح`,
    showP: 'لكل تمرين صفحة: مجسّم ثلاثي الأبعاد يؤدي الحركة وتديره بإصبعك، والخطوات، والعضلات العاملة. اقرأها هنا مجانًا دون تثبيت أي شيء، وفي التطبيق تسجّل مجموعاتك عليها.',
    showAll: () => 'شاهد كل التمارين', showGear: 'حسب الأداة', showKnown: 'أشهر التمارين', showFigure: 'مجسّم ثلاثي الأبعاد يؤدي السكوات بالبار',
    findL: 'ابحث عن تمرين', findP: 'بنش، ظهر، بلانك…', findSome: 'عدد النتائج: {n}', findWide: 'لا نتائج مع عوامل التصفية هذه. عدد النتائج في المكتبة كلها: {n}', findNone: 'لا يوجد تمرين بهذا الاسم. جرّب كلمة أقصر.', findEmpty: 'لا يوجد تمرين يطابق كل عوامل التصفية هذه. غيّر أحدها.', findWait: 'جارٍ البحث…', findLost: 'لم يُحمَّل البحث. تحقق من اتصالك وحاول مرة أخرى، أو استخدم القوائم أدناه.',
    anyMuscle: 'كل العضلات', anyGear: 'كل الأدوات', anyLevel: 'كل المستويات', noGear: 'بدون أدوات', findClear: 'مسح', findMore: 'عرض المزيد',
    seeAll: (n, label) => `شاهد كل ${label} (${n})`,
    hubTitle: (n) => `${countAr(n)} للجيم والبيت بمجسّمات 3D | حديد`,
    hubDescription: (n) => `${countAr(n)} للجيم والبيت، لكل منها مجسّم ثلاثي الأبعاد وخطوات واضحة والعضلات العاملة والأخطاء الشائعة. تصفحها حسب العضلة أو الأداة.`,
    hubH1: 'تمارين الجيم بمجسّمات 3D والشرح',
    hubLede: (n) => `${countAr(n)}، مع مجسّم ثلاثي الأبعاد يؤدي الحركة، والخطوات بالترتيب، والعضلات العاملة، والأخطاء التي يقع فيها المبتدئون. اختر عضلة، أو اختر الأداة المتوفرة لديك.`,
    byMuscle: 'حسب العضلة', byGear: 'حسب الأداة', all: 'كل التمارين', startWith: 'ابدأ بهذه', startText: 'التمارين التي تُبنى منها أغلب البرامج.',
    narrow: 'حدّد أكثر', primary: 'العضلة الأساسية', secondary: 'تعمل أيضًا', gear: 'الأداة', level: 'المستوى', aka: 'يُعرف أيضًا باسم',
    howH: (name) => `طريقة أداء ${name}`, mistakesH: 'أخطاء شائعة', insteadH: 'العضلة نفسها بطرق أخرى', browseH: 'تابع التصفح', more: 'شاهدها كلها',
    figureAlt: (name) => `${name}: مجسّم ثلاثي الأبعاد يؤدي التمرين والعضلات العاملة مضاءة`,
    shows: (link, name) => `المجسّم يوضح ${link}، وهو أقرب تمرين لدينا له مجسّم. أما الخطوات أدناه فهي لتمرين ${name}.`,
    turn: 'اسحب للتدوير', pause: 'أوقف المجسّم', play: 'شغّل المجسّم',
    allH: (label) => `كل ${label}`, seeLibrary: 'مكتبة التمارين كاملة', and: ' و', comma: '، ',
    level1: { Beginner: 'للمبتدئين', Intermediate: 'للمستوى المتوسط', Advanced: 'للمتقدمين' },
  },
};

// Muscle groups. `label` is what people search ("chest exercises", "تمارين الصدر"); `mid` is the
// muscle inside a sentence.
export const MUSCLES = {
  chest: {
    en: { label: 'Chest exercises', mid: 'chest', intro: 'The chest pushes: it brings the arms forward and across the body. Presses load it heaviest, flyes stretch it further, and push-ups need nothing at all. An incline bench moves the work toward the upper chest. One press and one fly is a full chest session for most people.' },
    ar: { label: 'تمارين الصدر', mid: 'الصدر', intro: 'الصدر عضلة دفع: يحرك الذراعين للأمام ونحو منتصف الجسم. تمارين الضغط تحمّله أثقل وزن، والتفتيح يمده أكثر، والضغط الأرضي لا يحتاج إلى أي أداة. المقعد المائل ينقل العمل نحو أعلى الصدر. تمرين ضغط وتمرين تفتيح يكفيان أغلب الناس في الجلسة الواحدة.' },
  },
  back: {
    en: { label: 'Back exercises', mid: 'back', intro: 'The back pulls. Pulling down from above, as in pull-ups and pulldowns, works the lats that give the back its width. Pulling toward you, as in rows, works the middle of the back. A session with one of each covers both.' },
    ar: { label: 'تمارين الظهر', mid: 'الظهر', intro: 'الظهر عضلة سحب. السحب من الأعلى، مثل العقلة والسحب العلوي، يشغّل العضلة الظهرية العريضة التي تعطي الظهر عرضه. والسحب نحوك، مثل التجديف، يشغّل منتصف الظهر. تمرين من كل نوع في الجلسة يغطي الاثنين.' },
  },
  shoulders: {
    en: { label: 'Shoulder exercises', mid: 'shoulders', intro: 'The shoulder has three parts: front, side and rear. Overhead presses work the front the most, lateral raises work the side, and reverse flyes work the rear, which most people skip. Raises need far less weight than presses.' },
    ar: { label: 'تمارين الأكتاف', mid: 'الأكتاف', intro: 'للكتف ثلاثة أجزاء: أمامي وجانبي وخلفي. الضغط فوق الرأس يشغّل الأمامي أكثر، والرفرفة الجانبية تشغّل الجانبي، والتفتيح العكسي يشغّل الخلفي الذي يهمله كثيرون. تمارين الرفرفة تحتاج إلى وزن أقل بكثير من تمارين الضغط.' },
  },
  biceps: {
    en: { label: 'Biceps exercises', mid: 'biceps', intro: 'The biceps bend the elbow and turn the palm up. Every curl trains them; the grip and the angle of the arm change which part works hardest. They also work in every row and pull-up, so two curls after a back day are often enough.' },
    ar: { label: 'تمارين البايسبس', mid: 'البايسبس', intro: 'البايسبس يثني المرفق ويدير الكف للأعلى. كل تمارين الكيرل تدربه، والقبضة وزاوية الذراع تغيران الجزء الأكثر عملًا. وهو يعمل أيضًا في كل تجديف وعقلة، فغالبًا ما يكفي تمرينان له بعد يوم الظهر.' },
  },
  triceps: {
    en: { label: 'Triceps exercises', mid: 'triceps', intro: 'The triceps straighten the elbow and make up most of the upper arm. Pushdowns are the easiest place to start, overhead extensions stretch the long head, and dips and close-grip presses let you use the most weight.' },
    ar: { label: 'تمارين الترايسبس', mid: 'الترايسبس', intro: 'الترايسبس يفرد المرفق ويشكّل الجزء الأكبر من أعلى الذراع. الدفع لأسفل أسهل بداية، والتمديد فوق الرأس يمد الرأس الطويل، والديبس والضغط بقبضة ضيقة يسمحان بأثقل وزن.' },
  },
  forearm: {
    en: { label: 'Forearm exercises', mid: 'forearms', intro: 'The forearms close the hand and move the wrist. Wrist curls train them directly, and hanging or carrying trains the grip that often gives out first on pulls and deadlifts. Use light weights and slow reps.' },
    ar: { label: 'تمارين الساعد', mid: 'الساعد', intro: 'عضلات الساعد تغلق اليد وتحرك المعصم. كيرل المعصم يدربها مباشرة، والتعلق وحمل الأوزان يدربان القبضة التي كثيرًا ما تتعب أولًا في السحب والرفعة الميتة. استخدم أوزانًا خفيفة وتكرارات بطيئة.' },
  },
  trapezius: {
    en: { label: 'Trap exercises', mid: 'traps', intro: 'The trapezius runs from the neck to the middle of the back and lifts and steadies the shoulder blades. Shrugs train the top of it. Lift straight up toward the ears and lower slowly; rolling the shoulders adds nothing.' },
    ar: { label: 'تمارين الترابيس', mid: 'الترابيس', intro: 'عضلة الترابيس تمتد من الرقبة إلى منتصف الظهر، وترفع لوحي الكتف وتثبتهما. هز الكتفين يدرب جزأها العلوي. ارفع للأعلى مباشرة نحو الأذنين وانزل ببطء، فلا فائدة من تدوير الكتفين.' },
  },
  abdomen: {
    en: { label: 'Ab exercises', mid: 'abs', intro: 'The abs curl the trunk and keep it still. Crunches and leg raises train the first job, planks and hollow holds the second. Slow and controlled beats a hundred fast reps, and the lower back should not take over.' },
    ar: { label: 'تمارين البطن', mid: 'البطن', intro: 'عضلات البطن تثني الجذع وتثبته. الكرانش ورفع الساقين يدربان الثني، والبلانك وثبات الجسم المجوف يدربان التثبيت. البطء والتحكم أفضل من مئة تكرار سريع، ولا تدع أسفل الظهر يقوم بالعمل.' },
  },
  obliques: {
    en: { label: 'Oblique exercises', mid: 'obliques', intro: 'The obliques run down the sides of the waist. They bend and turn the trunk, and stop it from bending when a weight pulls to one side. Side planks are the gentlest start.' },
    ar: { label: 'تمارين الخواصر', mid: 'الخواصر', intro: 'العضلات المائلة تمتد على جانبي الخصر. تثني الجذع وتديره، وتمنعه من الميل عندما يسحبك وزن إلى جهة واحدة. البلانك الجانبي أخف بداية.' },
  },
  quads: {
    en: { label: 'Quad exercises', mid: 'quads', intro: 'The quads are the front of the thigh and straighten the knee. Squats, lunges and the leg press train them with the rest of the leg; the leg extension trains them alone. Start with one big move and finish with one machine.' },
    ar: { label: 'تمارين الأرجل الأمامية', mid: 'الفخذ الأمامي', intro: 'العضلة الرباعية هي مقدمة الفخذ وتفرد الركبة. السكوات واللانج وضغط الأرجل تدربها مع بقية الساق، وتمديد الأرجل يدربها وحدها. ابدأ بتمرين كبير واختم بجهاز.' },
  },
  hamstrings: {
    en: { label: 'Hamstring exercises', mid: 'hamstrings', intro: 'The hamstrings are the back of the thigh. They bend the knee and push the hips forward, so they need two kinds of move: a leg curl, and a hinge such as a good morning.' },
    ar: { label: 'تمارين الفخذ الخلفي', mid: 'الفخذ الخلفي', intro: 'أوتار الركبة هي عضلات الفخذ الخلفية. تثني الركبة وتدفع الورك للأمام، لذلك تحتاج إلى نوعين من التمارين: كيرل الساق، وتمرين انحناء من الورك مثل الجود مورنينج.' },
  },
  glutes: {
    en: { label: 'Glute exercises', mid: 'glutes', intro: 'The glutes push the hips forward and are the strongest muscles in the body. Deadlifts and squats load them heaviest, and bridges train them with no strain on the back. Finish each rep by squeezing them, not by leaning back.' },
    ar: { label: 'تمارين المؤخرة', mid: 'الأرداف', intro: 'عضلات الأرداف تدفع الورك للأمام، وهي أقوى عضلات الجسم. الرفعة الميتة والسكوات تحمّلها أثقل وزن، وتمارين الجسر تدربها دون إجهاد الظهر. أنهِ كل تكرار بشدّها لا بالميل للخلف.' },
  },
  calves: {
    en: { label: 'Calf exercises', mid: 'calves', intro: 'The calves lift the heel. Standing raises work the larger muscle, seated raises the one beneath it. Go all the way down, pause, and rise as high as you can: short bouncing reps are the usual mistake.' },
    ar: { label: 'تمارين السمانة', mid: 'السمانة', intro: 'السمانة ترفع الكعب. الرفع واقفًا يشغّل العضلة الأكبر، والرفع جالسًا يشغّل التي تحتها. انزل حتى النهاية وتوقف لحظة ثم ارتفع إلى أقصى حد، فالتكرارات القصيرة المرتدة هي الخطأ المعتاد.' },
  },
};

// Equipment with enough moves for a page of its own. `mod` joins a muscle label for the pages
// that cross the two: "Chest exercises with dumbbells", "تمارين الصدر بالدمبل".
export const GEAR = {
  // Not a tool in the data: bodyweight moves whose steps ask for no bar, bench or box (build-exercises.mjs).
  Home: {
    slug: 'home',
    en: { label: 'Home exercises without equipment', mod: 'at home, no equipment', intro: 'No gym, no weights, no bench: every move here needs only some floor, and a few use a wall. Push-ups, squats, lunges, planks and bridges cover the whole body between them. When a set gets easy, slow each rep down or switch to one leg before you add more reps.' },
    ar: { label: 'تمارين منزلية بدون أدوات', mod: 'في البيت بدون أدوات', intro: 'بلا جيم وبلا أوزان وبلا مقعد: كل تمرين هنا لا يحتاج إلا إلى مساحة من الأرض، وبعضها يستند إلى حائط. الضغط والسكوات واللانج والبلانك والجسر تغطي الجسم كله معًا. عندما تصبح المجموعة سهلة، أبطئ كل تكرار أو انتقل إلى ساق واحدة قبل أن تزيد التكرارات.' },
  },
  Dumbbell: {
    slug: 'dumbbell',
    en: { label: 'Dumbbell exercises', mod: 'with dumbbells', intro: 'One pair of dumbbells trains the whole body. Each arm works alone, so the stronger side cannot carry the weaker one, and you can drop out of a rep without a spotter. The price is a lower top weight than a barbell.' },
    ar: { label: 'تمارين الدمبل', mod: 'بالدمبل', intro: 'زوج واحد من الدمبل يدرب الجسم كله. كل ذراع تعمل وحدها فلا يحمل الجانب الأقوى عن الأضعف، ويمكنك إيقاف التكرار دون مساعد. في المقابل يكون أقصى وزن أقل من البار.' },
  },
  Barbell: {
    slug: 'barbell',
    en: { label: 'Barbell exercises', mod: 'with a barbell', intro: 'The barbell holds the most weight and goes up in the smallest steps, which is why squats, presses, rows and deadlifts are built on it. Learn each one with the empty bar first.' },
    ar: { label: 'تمارين البار', mod: 'بالبار', intro: 'البار يحمل أثقل وزن ويزيد بأصغر الخطوات، ولهذا تُبنى عليه تمارين السكوات والضغط والتجديف والرفعة الميتة. تعلّم كل تمرين بالبار الفارغ أولًا.' },
  },
  Machine: {
    slug: 'machine',
    en: { label: 'Machine exercises', mod: 'on machines', intro: 'A machine fixes the path, so you can think about the muscle and not about balance. That makes machines a good place to start, and a safe place to train close to your limit alone. Set the seat first: the joint should line up with the pivot.' },
    ar: { label: 'تمارين الأجهزة', mod: 'على الأجهزة', intro: 'الجهاز يثبّت مسار الحركة، فتركز على العضلة لا على التوازن. لهذا تصلح الأجهزة بداية جيدة، ومكانًا آمنًا للتدرب قرب أقصى جهدك وحدك. اضبط المقعد أولًا: يجب أن يكون المفصل على خط محور الجهاز.' },
  },
  Cable: {
    slug: 'cable',
    en: { label: 'Cable exercises', mod: 'with cables', intro: 'A cable pulls with the same force from the start of the rep to the end, where a dumbbell goes light at the top. Move the pulley up or down and the same station trains a different muscle.' },
    ar: { label: 'تمارين الكيبل', mod: 'بالكيبل', intro: 'الكيبل يسحب بالقوة نفسها من بداية التكرار إلى نهايته، بينما يخف الدمبل في الأعلى. ارفع البكرة أو اخفضها فيدرب الجهاز نفسه عضلة أخرى.' },
  },
  Bodyweight: {
    slug: 'bodyweight',
    en: { label: 'Bodyweight exercises', mod: 'with bodyweight', intro: 'Your own weight is the load, on the floor, on a bar or on a bench. To make a move harder, slow it down, pause at the bottom, or use one arm or one leg. For moves that need nothing but floor, open the home exercises below.' },
    ar: { label: 'تمارين بوزن الجسم', mod: 'بوزن الجسم', intro: 'وزنك هو الحمل، على الأرض أو على عارضة أو على مقعد. لتصعيب التمرين أبطئ الحركة، أو توقف في الأسفل، أو استخدم ذراعًا واحدة أو ساقًا واحدة. وللتمارين التي لا تحتاج إلا إلى الأرض افتح صفحة تمارين البيت بالأسفل.' },
  },
  Band: {
    slug: 'band',
    en: { label: 'Resistance band exercises', mod: 'with a resistance band', intro: 'A band fits in a pocket and gets harder the further it stretches, so the end of the rep is the heavy part. Stand further from the anchor, or double the band, to add load.' },
    ar: { label: 'تمارين شريط المقاومة', mod: 'بشريط المقاومة', intro: 'شريط المقاومة يوضع في الجيب ويزداد ثقلًا كلما تمدد، فتكون نهاية التكرار هي الجزء الأصعب. ابتعد عن نقطة التثبيت أو ضاعف الشريط لتزيد الحمل.' },
  },
  Kettlebell: {
    slug: 'kettlebell',
    en: { label: 'Kettlebell exercises', mod: 'with a kettlebell', intro: 'The weight hangs below the handle, so a kettlebell swings, cleans and carries better than a dumbbell. Learn the swing first: the hips throw the bell, the arms only guide it.' },
    ar: { label: 'تمارين الكيتل بيل', mod: 'بالكيتل بيل', intro: 'الوزن يتدلى تحت المقبض، فيصلح الكيتل بيل للأرجحة والحمل أكثر من الدمبل. تعلّم الأرجحة أولًا: الورك يدفع الوزن والذراعان توجهانه فقط.' },
  },
  Rings: {
    slug: 'rings',
    en: { label: 'Gymnastic ring exercises', mod: 'on rings', intro: 'Rings move, so every rep also trains the muscles that hold the shoulder still. That makes a ring push-up much harder than one on the floor. Hang them low and keep the feet down until the shaking stops.' },
    ar: { label: 'تمارين الحلقات', mod: 'على الحلقات', intro: 'الحلقات تتحرك، فكل تكرار يدرب أيضًا العضلات التي تثبت الكتف. لهذا يكون الضغط على الحلقات أصعب بكثير من الضغط على الأرض. علّقها منخفضة وأبقِ قدميك على الأرض حتى يتوقف الاهتزاز.' },
  },
};

// What Arabic gym-goers call a move: mostly the English name in Arabic letters. The app's own
// Arabic name leads the page; these are what they type. The first matching row wins.
const GYM_AR = [
  // Names that hold another move's word: no gym name is better than the wrong one.
  [/hip dip|leg raised|on leg press|rear delt row|handstand|bench pull-up/, ''],
  [/chest dip|triceps? dip|ring dip/, 'ديبس، متوازي'],
  [/rear lateral raise|reverse fly|revers fly|rear delt (raise|fly)/, 'رير دلت فلاي، كتف خلفي'],
  [/close-grip bench press/, 'كلوز جريب بنش'],
  [/incline.*bench press/, 'بنش مائل، إنكلاين بنش برس'],
  [/decline.*bench press/, 'ديكلاين بنش برس'],
  [/bench press/, 'بنش برس'],
  [/romanian deadlift/, 'رومانيان ديدليفت، RDL'],
  [/sumo deadlift/, 'سومو ديدليفت'],
  [/deadlift/, 'ديدليفت'],
  [/hack squat/, 'هاك سكوات'],
  [/goblet squat/, 'جوبلت سكوات'],
  [/front squat/, 'فرونت سكوات'],
  [/single leg split squat|bulgarian/, 'بلغاريان سكوات'],
  [/split squat/, 'سبليت سكوات'],
  [/lunge/, 'لانجز، طعنات'],
  [/leg press/, 'ليج برس'],
  [/leg extension/, 'ليج إكستنشن، رفرفة أرجل أمامية'],
  [/leg curl/, 'ليج كيرل، رفرفة أرجل خلفية'],
  [/hip thrust/, 'هيب ثرست'],
  [/glute bridge/, 'جلوت بريدج'],
  [/pulldown/, 'لات بول داون، سحب ظهر'],
  [/chin-up/, 'تشن أب'],
  [/pull-up/, 'بول أب'],
  [/t bar row/, 'تي بار رو'],
  [/bent over row/, 'بنت أوفر رو'],
  [/seated row/, 'سيتد رو، سحب أرضي'],
  [/upright row/, 'أبرايت رو'],
  [/one-arm dumbbell row/, 'منشار دمبل'],
  [/push-up/, 'بوش أب'],
  [/pec deck/, 'بيك ديك، فراشة'],
  [/ fly/, 'فلاي، فراشة'],
  [/cross-?over/, 'كروس أوفر'],
  [/lateral raise/, 'لاترال ريز، رفرفة جانبي'],
  [/front raise/, 'فرونت ريز، رفرفة أمامي'],
  [/arnold press/, 'أرنولد برس'],
  [/shoulder press|overhead press|military press/, 'شولدر برس'],
  [/shrug/, 'شرجز، ترابيس'],
  [/face pull/, 'فيس بول'],
  [/pushdown/, 'بوش داون'],
  [/lying triceps extension|skull/, 'سكل كراشر'],
  [/kickback/, 'كيك باك'],
  [/overhead tricep/, 'ترايسبس أوفر هيد'],
  [/ dip|^dip/, 'ديبس، متوازي'],
  [/preacher curl/, 'بريتشر كيرل، ارتكاز'],
  [/hammer curl/, 'هامر كيرل'],
  [/concentration curl/, 'كونسنتريشن كيرل'],
  [/wrist curl/, 'ريست كيرل'],
  [/calf raise/, 'كالف ريز، سمانة'],
  [/kettlebell swing/, 'كيتل بيل سوينج'],
  [/leg raise/, 'ليج ريز'],
];

/** The names an Arabic reader may know this move by, as a list. */
export function gymAr(nameEn, nameAr) {
  const n = nameEn.toLowerCase();
  const row = GYM_AR.find(([re]) => re.test(n));
  return row?.[1] ? row[1].split('، ').filter((w) => !nameAr.includes(w)) : [];
}
