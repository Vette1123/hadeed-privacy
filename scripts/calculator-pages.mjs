// The pages that carry a working calculator (calculators.mjs). Same rule as features-data.mjs: the app
// claims are the app's own, and the formulas are named so a reader can check them.
export const CALCULATOR_PAGES = [
  {
    slug: 'one-rep-max-calculator',
    related: ['progress-tracker', 'gym-workout-log', 'workout-planner', 'calorie-calculator'],
    en: {
      name: 'One-rep max calculator', h1: 'One-rep max calculator', title: 'One Rep Max Calculator: 1RM in kg or lb | Hadeed',
      description: 'Enter the weight and reps of one hard set to get your estimated one-rep max in kg or lb, plus the weight to aim for at 2 to 12 reps. Free, no sign-up.',
      lede: 'Enter one hard set to see your estimated one-rep max, and the weight to aim for at every rep count from 1 to 12.',
      points: ['Your estimated one-rep max from any set of 1 to 12 reps.', 'Two formulas side by side: Epley and Brzycki.', 'A table with the weight for each number of reps.', 'Kilograms or pounds.', 'Nothing to install and nothing sent: the sum runs in your browser.'],
      how: ['Take a recent set where you had nothing, or almost nothing, left at the end.', 'Enter the weight, counting the bar, and choose the reps you finished.', 'Read your estimated max, then use the table to pick a weight for the reps you plan to do.', 'Do the sum again after a few weeks of training with a new set.'],
      sections: [
        ['Where the number comes from', 'The main figure uses the Epley formula: the weight times one plus the reps divided by 30. So 80 kg for 5 reps gives 80 × (1 + 5 ÷ 30), or about 93.3 kg. The second figure uses Brzycki: the weight times 36, divided by 37 minus the reps, which gives 90 kg for the same set. The two agree closely at low reps and drift apart as the reps rise. If they are far apart, read the result as a range and start with the lower one.'],
        ['Why it stops at 12 reps', 'A set of 20 says more about how long you can keep going than about how strong you are. Above 12 reps the formulas start to print numbers that few people could lift, so this calculator does not guess. For the closest estimate use a set of 3 to 6 reps with good form. A set you stopped early will give a max that is too low, because the formula assumes you could not have done another rep.'],
        ['Using it in training', 'Most programs write their work as a share of your max, such as 5 sets of 5 at 80%. Once you know the max, the table turns that into a weight on the bar. Round down to the plates you have. The table is an average across many lifters, so expect to be a rep or two off on some lifts, and more on leg exercises, where many people can do extra reps. You do not need to test a true single to train well, and if you do test one, use a rack with safeties or a spotter.'],
      ],
      offline: { h: 'In the Hadeed app, it does this for you', p: 'Hadeed works out an estimated 1RM from the sets you log, so the number moves as you train and you never have to type it in. It catches a personal record by itself, and it works in a gym with no signal. Your training history stays on your phone, with no account and no ads.' },
      faq: [
        ['How accurate is a one-rep max calculator?', 'It is an estimate. It is closest for sets of 1 to 6 reps taken near your limit, and less exact as the reps rise.'],
        ['Which formula should I use, Epley or Brzycki?', 'Either, as long as you stay with one so your numbers can be compared over time. Brzycki is the more careful of the two below 10 reps.'],
        ['Do I count the bar?', 'Yes. Enter the whole weight you lifted, bar and plates. A standard Olympic bar weighs 20 kg, or about 45 lb.'],
        ['Does it work for dumbbells and machines?', 'Yes, if you always count the same way. For dumbbells enter the weight of one hand. A max on one machine does not carry over to another.'],
      ],
    },
    ar: {
      name: 'حاسبة 1RM', h1: 'حاسبة أقصى وزن لتكرار واحد 1RM', title: 'حاسبة 1RM: أقصى وزن لتكرار واحد | حديد',
      description: 'اكتب وزن مجموعة قوية واحدة وعدد تكراراتها لتعرف أقصى وزن تقديري لتكرار واحد، والوزن المناسب من تكرارين إلى 12 تكرارًا، بالكيلو أو الرطل.',
      lede: 'اكتب مجموعة قوية واحدة لتعرف أقصى وزن تقديري لتكرار واحد، والوزن المناسب لكل عدد من التكرارات حتى 12.',
      points: ['أقصى وزن تقديري من أي مجموعة من تكرار واحد إلى 12.', 'معادلتان جنبًا إلى جنب: إيبلي وبرزيكي.', 'جدول بالوزن المناسب لكل عدد من التكرارات.', 'بالكيلوجرام أو بالرطل.', 'لا تثبيت ولا إرسال بيانات: الحساب يتم في متصفحك.'],
      how: ['اختر مجموعة حديثة انتهيت منها ولم يبق عندك جهد، أو بقي القليل.', 'اكتب الوزن كاملًا مع البار، واختر التكرارات التي أكملتها.', 'اقرأ الحد التقديري، ثم اختر من الجدول وزنًا للتكرارات التي تنويها.', 'أعد الحساب بعد أسابيع من التدريب بمجموعة جديدة.'],
      sections: [
        ['من أين يأتي الرقم؟', 'الرقم الأساسي بمعادلة إيبلي: الوزن مضروبًا في واحد زائد التكرارات مقسومة على 30. فمن رفع 80 كجم 5 تكرارات يخرج له نحو 93.3 كجم. والرقم الثاني بمعادلة برزيكي: الوزن في 36 مقسومًا على 37 ناقص التكرارات، ويخرج 90 كجم للمجموعة نفسها. تتقارب المعادلتان في التكرارات القليلة وتتباعدان كلما زادت. فإن كان الفرق كبيرًا فاعتبر النتيجة مدى بين الرقمين، وابدأ بالأقل.'],
        ['لماذا يتوقف الحساب عند 12 تكرارًا؟', 'مجموعة من 20 تكرارًا تقيس قدرتك على الاستمرار أكثر مما تقيس قوتك. وفوق 12 تكرارًا تعطي المعادلات أوزانًا لا يرفعها إلا القليل، ولهذا لا تخمّن الحاسبة. لأقرب تقدير استخدم مجموعة من 3 إلى 6 تكرارات بأداء سليم. وإن توقفت مبكرًا خرج الرقم أقل من الحقيقة، لأن المعادلة تفترض أنك لم تكن تستطيع تكرارًا آخر.'],
        ['كيف تستخدمه في تدريبك؟', 'تكتب أغلب البرامج أوزانها كنسبة من الحد الأقصى، مثل 5 مجموعات من 5 تكرارات على 80%. وحين تعرف الحد الأقصى يحوّل الجدول هذه النسبة إلى وزن على البار. قرّب إلى الأقل حسب الأقراص المتاحة. والجدول متوسط لكثير من المتدربين، فقد تزيد أو تنقص تكرارًا أو اثنين في بعض التمارين، وأكثر من ذلك في تمارين الأرجل. ولا تحتاج إلى تجربة أقصى وزن فعلًا لتتدرب جيدًا، وإن جربته فاستخدم حاملًا بقضبان أمان أو اطلب من يساعدك.'],
      ],
      offline: { h: 'في تطبيق حديد يتم هذا وحده', p: 'يحسب حديد الحد الأقصى التقديري من المجموعات التي تسجلها، فيتغير الرقم مع تدريبك دون أن تكتبه. ويلتقط رقمك القياسي وحده، ويعمل في صالة بلا إشارة. وتاريخك التدريبي يبقى على هاتفك، بدون حساب وبدون إعلانات.' },
      faq: [
        ['ما دقة حاسبة 1RM؟', 'هي تقدير. أقرب ما تكون في المجموعات من تكرار إلى 6 تكرارات قرب أقصى جهدك، وتقل الدقة كلما زادت التكرارات.'],
        ['أي معادلة أختار: إيبلي أم برزيكي؟', 'أي منهما، بشرط أن تثبت على واحدة لتقارن أرقامك مع الوقت. وبرزيكي أكثر تحفظًا تحت 10 تكرارات.'],
        ['هل أحسب وزن البار؟', 'نعم. اكتب الوزن كاملًا، البار والأقراص. ووزن البار الأولمبي المعتاد 20 كجم، أي نحو 45 رطلًا.'],
        ['هل تصلح للدمبل والأجهزة؟', 'نعم إن حسبت بالطريقة نفسها كل مرة. في الدمبل اكتب وزن اليد الواحدة. والحد الأقصى على جهاز لا ينتقل إلى جهاز آخر.'],
      ],
    },
  },
  {
    slug: 'calorie-calculator',
    related: ['calorie-counter', 'progress-tracker', 'one-rep-max-calculator', 'beginner-workout-plan'],
    en: {
      name: 'Calorie calculator', h1: 'Calorie and macro calculator', title: 'Calorie Calculator: TDEE and Macros | Hadeed',
      description: 'Work out the calories you need each day to lose, keep or gain weight, with protein, carbs and fat in grams. Uses the Mifflin-St Jeor formula. Free.',
      lede: 'Enter your age, height, weight and how often you train to see your calories for the day, with protein, carbs and fat.',
      points: ['Your daily calories to lose, keep or gain weight.', 'Protein, carbs and fat in grams.', 'The calories that keep your weight, and what your body burns at rest.', 'The Mifflin-St Jeor formula, the same one the Hadeed app uses.', 'What you type stays in your browser.'],
      how: ['Choose your sex, then enter your age, height and weight.', 'Pick the activity line that matches a normal week, not your best week.', 'Choose lose, keep or gain.', 'Eat near the number for two to three weeks, watch the scale, then adjust by 100 to 200 calories.'],
      sections: [
        ['How the number is worked out', 'First comes the energy your body uses at rest, by the Mifflin-St Jeor formula: 10 times your weight in kilograms, plus 6.25 times your height in centimetres, minus 5 times your age, then plus 5 for men or minus 161 for women. That is multiplied by your activity, from 1.2 for desk work to 1.725 for training six or seven days a week. The result is the total that should keep your weight where it is, often called TDEE.'],
        ['Lose, keep or gain', 'To lose, 500 calories come off the total, which is about half a kilo a week for many people. To gain, 300 go on top. The result never goes below what your body uses at rest, nor below 1,200 calories for women and 1,500 for men. If your number is sitting on that floor, moving more is a better lever than eating less.'],
        ['Protein, carbs and fat', 'Protein is set from your body weight: 1.6 grams per kilo to keep, 1.8 to gain and 2 to lose. A quarter of your calories go to fat and the rest to carbs. These are starting points and you can shift carbs and fat to suit the food you like. If your weight is far above what is healthy for your height, the protein figure comes out higher than you need.'],
        ['Why your real number can differ', 'Formulas describe an average person. Two people with the same age, height and weight can differ by a few hundred calories a day. The usual mistake is to pick an activity level that is too high: three gym sessions and a desk job is light or moderate, not high. Your weight over three weeks tells you more than any calculator.'],
      ],
      offline: { h: 'Keep to it in the Hadeed app', p: 'Hadeed sets the same targets from your profile and shows what is left today, with 122 common foods built in and room for your own. Your food diary sits next to your training log, it works offline, and everything stays on your phone. It is free, with no account and no ads.' },
      faq: [
        ['How many calories do I need a day?', 'It depends on your age, height, weight and activity. Enter them above to see the total that keeps your weight, and the target to lose or gain.'],
        ['What is TDEE?', 'Total daily energy expenditure: everything you burn in a day, from resting to training. Eating that amount should keep your weight steady.'],
        ['Is 500 calories a day the right cut?', 'It is a common starting point, about half a kilo a week for many people. A smaller cut is easier to keep and costs you less in the gym.'],
        ['Can teenagers use it?', 'No. It is for adults of 18 and over. Growing bodies need a different approach, so ask a doctor or dietitian.'],
      ],
    },
    ar: {
      name: 'حاسبة السعرات', h1: 'حاسبة السعرات والماكروز', title: 'حاسبة السعرات اليومية والماكروز TDEE | حديد',
      description: 'احسب السعرات التي تحتاجها يوميًا لخسارة الوزن أو الثبات أو الزيادة، مع البروتين والكربوهيدرات والدهون بالجرام. بمعادلة ميفلين سان جيور.',
      lede: 'اكتب عمرك وطولك ووزنك وعدد أيام تمرينك لتعرف سعراتك في اليوم، مع البروتين والكربوهيدرات والدهون.',
      points: ['سعراتك اليومية لخسارة الوزن أو الثبات أو الزيادة.', 'البروتين والكربوهيدرات والدهون بالجرام.', 'السعرات التي تثبّت وزنك، وما يحرقه جسمك في الراحة.', 'معادلة ميفلين سان جيور، وهي نفسها في تطبيق حديد.', 'ما تكتبه يبقى في متصفحك.'],
      how: ['اختر الجنس، ثم اكتب العمر والطول والوزن.', 'اختر النشاط الذي يشبه أسبوعك المعتاد، لا أفضل أسابيعك.', 'اختر الهدف: خسارة أو ثبات أو زيادة.', 'التزم بالرقم تقريبًا أسبوعين أو ثلاثة، وراقب الميزان، ثم عدّل بمقدار 100 إلى 200 سعرة.'],
      sections: [
        ['كيف يُحسب الرقم؟', 'نبدأ بما يستهلكه جسمك في الراحة بمعادلة ميفلين سان جيور: 10 في وزنك بالكيلو، زائد 6.25 في طولك بالسنتيمتر، ناقص 5 في عمرك، ثم زائد 5 للرجال أو ناقص 161 للنساء. ثم يُضرب الناتج في معامل النشاط، من 1.2 للعمل المكتبي إلى 1.725 لمن يتمرن ستة أيام أو سبعة. والناتج هو السعرات التي تثبّت وزنك، وتُعرف باسم TDEE.'],
        ['خسارة أو ثبات أو زيادة', 'للخسارة ننقص 500 سعرة من المجموع، أي نحو نصف كيلو في الأسبوع عند كثير من الناس. وللزيادة نضيف 300. ولا ينزل الرقم عما يستهلكه جسمك في الراحة، ولا عن 1200 سعرة للنساء و1500 للرجال. فإن وجدت رقمك عند هذا الحد فزيادة الحركة أنفع لك من تقليل الأكل.'],
        ['البروتين والكربوهيدرات والدهون', 'يُحسب البروتين من وزنك: 1.6 جرام لكل كيلو للثبات، و1.8 للزيادة، و2 للخسارة. وربع السعرات للدهون والباقي للكربوهيدرات. هذه نقطة بداية، ويمكنك التبديل بين الكربوهيدرات والدهون حسب أكلك. وإن كان وزنك أعلى بكثير من المناسب لطولك فسيخرج رقم البروتين أكثر مما تحتاج.'],
        ['لماذا قد يختلف رقمك الحقيقي؟', 'المعادلات تصف شخصًا متوسطًا. وقد يختلف اثنان بالعمر والطول والوزن نفسه بمئات السعرات في اليوم. والخطأ الشائع اختيار نشاط أعلى من الواقع: ثلاثة أيام تمرين مع عمل مكتبي نشاط خفيف أو متوسط، وليس عاليًا. ووزنك خلال ثلاثة أسابيع أصدق من أي حاسبة.'],
      ],
      offline: { h: 'التزم بها في تطبيق حديد', p: 'يحسب حديد الأهداف نفسها من بياناتك ويعرض ما تبقى لك اليوم، ومعه 122 طعامًا شائعًا وأطعمتك الخاصة. ويوميات أكلك بجانب سجل تمرينك، ويعمل بدون إنترنت، وكل شيء يبقى على هاتفك. مجاني، بدون حساب وبدون إعلانات.' },
      faq: [
        ['كم سعرة أحتاج في اليوم؟', 'يعتمد ذلك على العمر والطول والوزن والنشاط. اكتبها في الحاسبة لترى السعرات التي تثبّت وزنك، وهدف الخسارة أو الزيادة.'],
        ['ما معنى TDEE؟', 'مجموع ما تحرقه في اليوم، من الراحة إلى التمرين. ومن يأكل هذا المقدار يفترض أن يثبت وزنه.'],
        ['هل إنقاص 500 سعرة مناسب؟', 'هو نقطة بداية شائعة، نحو نصف كيلو في الأسبوع عند كثير من الناس. والإنقاص الأقل أسهل في الالتزام وأرفق بأدائك في الجيم.'],
        ['هل تصلح لمن هم دون 18 سنة؟', 'لا، هي للبالغين. فالجسم في مرحلة النمو يحتاج إلى حساب آخر، فاسأل طبيبًا أو أخصائي تغذية.'],
      ],
    },
  },
];
