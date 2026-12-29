// All teaching content of the handout: English text + Arabic translation.
// Source: "Radiofrequency Treatment — Pain Management – Practical | Dr. Mohamed Abbas".

export interface Bi {
  en: string;
  ar: string;
}

export const titleBlock = {
  eyebrow: { en: 'Pain Management — Practical', ar: 'إدارة الألم — الجانب العملي' },
  title: { en: 'Radiofrequency Treatment', ar: 'علاج الترددات الراديوية' },
  subtitle: { en: 'Dr. Mohamed Abbas', ar: 'د. محمد عباس' },
  lead: {
    en: 'High-frequency electric current has been in use for treating pain. The nerves are coagulated by passing a high-frequency alternating current (100,000–500,000 Hz) so that pain signal transmission is blocked.',
    ar: 'يُستخدم التيار الكهربائي عالي التردد في علاج الألم. تُخثَّر الأعصاب عن طريق تمرير تيار كهربائي متناوب عالي التردد (100,000–500,000 هرتز)، وبذلك يُمنع انتقال إشارات الألم.',
  },
};

export const introFacts: { value: string; en: string; ar: string }[] = [
  { value: '100–500 kHz', en: 'High-frequency alternating current', ar: 'تيار متناوب عالي التردد' },
  { value: '22G', en: 'Disposable cannula with a fine probe inside', ar: 'قنية أحادية الاستعمال بداخلها مسبار رفيع' },
  { value: '200 mA', en: 'Target current', ar: 'التيار المستهدف' },
  { value: '90 s', en: 'Maximum lesion growth', ar: 'أقصى نمو لمنطقة التأثير' },
  { value: '80 °C', en: 'Above this temperature is dangerous', ar: 'ما فوقها يُعدّ خطراً' },
];

// ---------------------------------------------------------------------------
// Radiofrequency Ablation (RFA)
// ---------------------------------------------------------------------------

export const rfa = {
  title: { en: 'Radiofrequency Ablation', ar: 'الاستئصال بالترددات الراديوية' },
  lines: [
    {
      en: 'Radiofrequency is applied through an electrode which is a 22G disposable cannula with a fine probe inside.',
      ar: 'يُطبَّق التردد الراديوي من خلال قطب كهربائي، وهو عبارة عن قنية أحادية الاستعمال قياس 22G تحتوي بداخلها على مسبار رفيع.',
    },
    {
      en: 'The distal non-insulated part is called the active tip.',
      ar: 'يُسمّى الجزء البعيد غير المعزول بالطرف النشط (Active tip).',
    },
    {
      en: 'There is formation of heat at the electrode tip which heats up the tissues in the immediate vicinity.',
      ar: 'تتولّد الحرارة عند طرف القطب الكهربائي، مما يؤدي إلى تسخين الأنسجة المحيطة به مباشرة.',
    },
    {
      en: 'Radiofrequency generator system creates a voltage gradient between the active electrode and ground plate.',
      ar: 'ينشئ نظام مولّد التردد الراديوي فرقاً في الجهد بين القطب النشط واللوحة الأرضية.',
    },
    {
      en: 'This leads to generation of current which creates an electric force on ions.',
      ar: 'يؤدي ذلك إلى توليد تيار كهربائي يُحدث قوة كهربائية تؤثر في الأيونات.',
    },
    {
      en: 'Movement of ions produces heat which is dissipated because of conduction and blood circulation (heat washout).',
      ar: 'تؤدي حركة الأيونات إلى إنتاج الحرارة، ثم تتبدد هذه الحرارة عن طريق التوصيل والدورة الدموية (التخلص من الحرارة بفعل جريان الدم).',
    },
    {
      en: 'The heat propagates parallel to the active tip and not ahead of the tip.',
      ar: 'تنتشر الحرارة بمحاذاة الطرف النشط، ولا تنتشر إلى الأمام أمام الطرف.',
      key: true,
    },
    {
      en: 'Electrode ideally should be placed parallel to the nerve for maximum efficacy.',
      ar: 'من الأفضل وضع القطب الكهربائي موازياً للعصب للحصول على أعلى فعالية.',
      key: true,
    },
    {
      en: 'A temperature greater than 80° is dangerous.',
      ar: 'تُعدّ درجة الحرارة التي تزيد على 80 درجة خطرة.',
      warn: true,
    },
    {
      en: 'The target is to achieve a current of 200 mA.',
      ar: 'الهدف هو الوصول إلى تيار كهربائي مقداره 200 ملي أمبير.',
      key: true,
    },
    {
      en: 'The growth of the lesion is maximum at 90 s.',
      ar: 'يكون نمو منطقة التأثير في أقصى حد له عند 90 ثانية.',
      key: true,
    },
    {
      en: 'The procedure coagulates nervous tissue and creates a barrier to the transmission of nociceptive impulses.',
      ar: 'يؤدي الإجراء إلى تخثير النسيج العصبي وتكوين حاجز يمنع انتقال السيالات العصبية المسؤولة عن الإحساس بالألم.',
    },
  ] satisfies (Bi & { key?: boolean; warn?: boolean })[],
  sideEffects: {
    en: 'The most common side effects include numbness, hyperaesthesia, infection, haematoma and allergy.',
    ar: 'تشمل الآثار الجانبية الأكثر شيوعاً: الخدر، وفرط الحساسية، والعدوى، والورم الدموي، والحساسية.',
    items: [
      { en: 'Numbness', ar: 'الخدر' },
      { en: 'Hyperaesthesia', ar: 'فرط الحساسية' },
      { en: 'Infection', ar: 'العدوى' },
      { en: 'Haematoma', ar: 'الورم الدموي' },
      { en: 'Allergy', ar: 'الحساسية' },
    ] as Bi[],
  },
};

// ---------------------------------------------------------------------------
// Pulsed Radiofrequency (PRF)
// ---------------------------------------------------------------------------

export const prf = {
  title: { en: 'Pulse Radiofrequency', ar: 'الترددات الراديوية النبضية' },
  lines: [
    {
      en: 'The procedure involves the same principle but achieves results with less destructive temperature.',
      ar: 'يعتمد هذا الإجراء على المبدأ نفسه، لكنه يحقق النتائج باستخدام درجة حرارة أقل تسبباً بتلف الأنسجة.',
    },
    {
      en: 'The aim is to achieve dense electric field at low temperature.',
      ar: 'الهدف هو تكوين مجال كهربائي كثيف عند درجة حرارة منخفضة.',
      key: true,
    },
    {
      en: 'This is achieved by interrupting heat generation so that the temperature does not reach higher levels.',
      ar: 'يتحقق ذلك من خلال إيقاف توليد الحرارة بشكل متقطع، حتى لا تصل درجة الحرارة إلى مستويات مرتفعة.',
    },
    {
      en: 'This is done by giving short-lasting bursts (20 ms) of current twice per second followed by a quiet period of 480 ms.',
      ar: 'يتم ذلك بإعطاء دفعات قصيرة من التيار (20 ملي ثانية) مرتين في الثانية، تتبعها فترة توقف مقدارها 480 ملي ثانية.',
      key: true,
    },
    {
      en: 'The procedure does not lead to sensory or motor loss.',
      ar: 'لا يؤدي هذا الإجراء إلى فقدان الإحساس أو فقدان الوظيفة الحركية.',
    },
    {
      en: 'The effect is mainly on small unmyelinated fibres.',
      ar: 'يتركز التأثير بصورة أساسية على الألياف العصبية الصغيرة غير المغلَّفة بالميالين.',
    },
    {
      en: 'Recurrence of pain is due to adaptation of the neuron and not due to regeneration of the nervous tissue.',
      ar: 'تحدث عودة الألم بسبب تكيّف الخلية العصبية، وليس بسبب تجدد النسيج العصبي.',
    },
    {
      en: 'Efficacy of pulse radiofrequency is maximum when it is applied to the axon instead of the neuronal cell body.',
      ar: 'تكون فعالية الترددات الراديوية النبضية في أعلى مستوياتها عند تطبيقها على المحور العصبي (Axon) بدلاً من جسم الخلية العصبية.',
      key: true,
    },
  ] satisfies (Bi & { key?: boolean })[],
};

// ---------------------------------------------------------------------------
// Technique
// ---------------------------------------------------------------------------

export const technique = {
  title: { en: 'Technique', ar: 'الطريقة' },
  steps: [
    {
      en: 'Generator is set up in pulse mode (2 into 20 ms).',
      ar: 'يُضبط المولّد على النمط النبضي (2 × 20 ملي ثانية).',
    },
    {
      en: 'Motor stimulation can be omitted as pulse radiofrequency does not affect motor fibres.',
      ar: 'يمكن الاستغناء عن التحفيز الحركي؛ لأن الترددات الراديوية النبضية لا تؤثر في الألياف الحركية.',
    },
    {
      en: 'If impedance is more than 400, inject normal saline or local anaesthetic solution.',
      ar: 'إذا كانت الممانعة الكهربائية أكثر من 400، يُحقن محلول ملحي طبيعي أو محلول مخدر موضعي.',
    },
    {
      en: 'Perform procedure at 45 V for 2 min.',
      ar: 'يُجرى الإجراء بجهد 45 فولت لمدة دقيقتين.',
    },
  ] as Bi[],
};

// ---------------------------------------------------------------------------
// Phases after pulse radiofrequency
// ---------------------------------------------------------------------------

export const phases = {
  title: { en: 'The phases after the pulse radiofrequency', ar: 'المراحل التي تحدث بعد الترددات الراديوية النبضية' },
  items: [
    { en: 'Stunning phase.', ar: 'مرحلة التثبيط المؤقت (Stunning phase).', when: '0', phase: 'phase1' },
    {
      en: 'Postoperative discomfort: it may last for 3 weeks.',
      ar: 'الانزعاج بعد الإجراء: قد يستمر لمدة 3 أسابيع.',
      when: '3 weeks',
      phase: 'phase2',
    },
    {
      en: 'This is due to neuritis because of damage to nervous tissue and due to exposure to electric field.',
      ar: 'يحدث ذلك بسبب التهاب العصب الناتج عن تضرر النسيج العصبي والتعرّض للمجال الكهربائي.',
      when: '',
      phase: 'phase2',
    },
    {
      en: 'Beneficial effect: duration of pain relief is less as compared to radiofrequency ablation.',
      ar: 'التأثير العلاجي المفيد: تكون مدة تخفيف الألم أقصر مقارنة بالاستئصال بالترددات الراديوية.',
      when: 'benefit',
      phase: 'phase3',
    },
    {
      en: 'Recurrence of pain: it is due to neuronal adaptation.',
      ar: 'عودة الألم: تحدث بسبب تكيّف الخلايا العصبية.',
      when: 'recurrence',
      phase: 'phase4',
    },
  ] as (Bi & { when?: string; phase?: string })[],
};

// ---------------------------------------------------------------------------
// Indications (6)
// ---------------------------------------------------------------------------

export interface Indication {
  id: string;
  n: number;
  en: string;
  ar: string;
  short: Bi;
  method: 'RFA' | 'PRF' | 'both';
  evidence: 'good' | 'limited' | 'none';
}

export const indications: Indication[] = [
  {
    id: 'trigeminal',
    n: 1,
    en: 'Trigeminal neuralgia: thermocoagulation of the trigeminal ganglion has shown efficacy though pulse radiofrequency has not shown much benefit.',
    ar: 'ألم العصب ثلاثي التوائم: أظهر التخثير الحراري للعقدة ثلاثية التوائم فعالية، بينما لم تُظهر الترددات الراديوية النبضية فائدة كبيرة.',
    short: { en: 'Trigeminal neuralgia', ar: 'ألم العصب ثلاثي التوائم' },
    method: 'RFA',
    evidence: 'good',
  },
  {
    id: 'sphenopalatine',
    n: 2,
    en: 'RF of the sphenopalatine ganglion: mostly used for cluster headache and facial pain.',
    ar: 'الترددات الراديوية للعقدة الوتدية الحنكية: تُستخدم غالباً لعلاج الصداع العنقودي وآلام الوجه.',
    short: { en: 'Sphenopalatine ganglion', ar: 'العقدة الوتدية الحنكية' },
    method: 'both',
    evidence: 'good',
  },
  {
    id: 'cervical-facet',
    n: 3,
    en: 'Cervical zygapophyseal joint pain: efficacy has been shown for cervicogenic headache and patients can have up to six treatments.',
    ar: 'ألم المفاصل الوجيهية العنقية: ثبتت فعالية العلاج في حالات الصداع الناشئ من الرقبة، ويمكن أن يتلقى المريض ما يصل إلى ست جلسات علاجية.',
    short: { en: 'Cervical zygapophyseal joint', ar: 'المفاصل الوجيهية العنقية' },
    method: 'RFA',
    evidence: 'good',
  },
  {
    id: 'cervical-radicular',
    n: 4,
    en: 'Cervical radicular pain: effective for cervicobrachialgia. Evidence is limited for PRF.',
    ar: 'الألم الجذري العنقي: يُعدّ فعّالاً في علاج الألم العنقي العضدي، لكن الأدلة على فعالية الترددات الراديوية النبضية (PRF) ما زالت محدودة.',
    short: { en: 'Cervical radicular pain', ar: 'الألم الجذري العنقي' },
    method: 'both',
    evidence: 'limited',
  },
  {
    id: 'lumbar',
    n: 5,
    en: 'Lumbar zygapophyseal and radicular pain.',
    ar: 'ألم المفاصل الوجيهية القطنية والألم الجذري القطني.',
    short: { en: 'Lumbar zygapophyseal & radicular', ar: 'المفاصل الوجيهية القطنية والألم الجذري' },
    method: 'both',
    evidence: 'good',
  },
  {
    id: 'sacroiliac',
    n: 6,
    en: 'Sacroiliac joint.',
    ar: 'مفصل العجز والحرقفة.',
    short: { en: 'Sacroiliac joint', ar: 'مفصل العجز والحرقفة' },
    method: 'both',
    evidence: 'good',
  },
];

export const evidenceLabels: Record<Indication['evidence'], Bi> = {
  good: { en: 'Good evidence', ar: 'دليل جيد' },
  limited: { en: 'Limited evidence', ar: 'دليل محدود' },
  none: { en: 'Not much benefit', ar: 'فائدة قليلة' },
};

// ---------------------------------------------------------------------------
// Quiz
// ---------------------------------------------------------------------------

export interface QuizQuestion {
  q: Bi;
  options: Bi[];
  answer: number;
  explain: Bi;
}

export const quiz: QuizQuestion[] = [
  {
    q: {
      en: 'What frequency range is used to coagulate nerves in radiofrequency treatment?',
      ar: 'ما مدى التردد المستخدم لتخثير الأعصاب في علاج الترددات الراديوية؟',
    },
    options: [
      { en: '50–60 Hz', ar: '50–60 هرتز' },
      { en: '100,000–500,000 Hz', ar: '100,000–500,000 هرتز' },
      { en: '1,000–2,000 Hz', ar: '1,000–2,000 هرتز' },
      { en: '500,000–1,000,000 Hz', ar: '500,000–1,000,000 هرتز' },
    ],
    answer: 1,
    explain: {
      en: 'A high-frequency alternating current (100,000–500,000 Hz) is passed to coagulate the nerves and block pain signals.',
      ar: 'يُمرَّر تيار متناوب عالي التردد (100,000–500,000 هرتز) لتخثير الأعصاب ومنع إشارات الألم.',
    },
  },
  {
    q: { en: 'What is the active tip?', ar: 'ما هو الطرف النشط (Active tip)؟' },
    options: [
      { en: 'The generator display', ar: 'شاشة المولّد' },
      { en: 'The ground plate', ar: 'اللوحة الأرضية' },
      { en: 'The distal non-insulated part of the electrode', ar: 'الجزء البعيد غير المعزول من القطب' },
      { en: 'The hub of the cannula', ar: 'قاعدة القنية' },
    ],
    answer: 2,
    explain: {
      en: 'The distal non-insulated part of the electrode is called the active tip.',
      ar: 'يُسمّى الجزء البعيد غير المعزول من القطب بالطرف النشط.',
    },
  },
  {
    q: { en: 'In which direction does the heat propagate from the active tip?', ar: 'بأي اتجاه تنتشر الحرارة من الطرف النشط؟' },
    options: [
      { en: 'Ahead of the tip', ar: 'إلى الأمام أمام الطرف' },
      { en: 'Parallel to the active tip, not ahead of it', ar: 'بمحاذاة الطرف النشط، وليس أمامه' },
      { en: 'Only backwards away from the nerve', ar: 'إلى الخلف بعيداً عن العصب فقط' },
      { en: 'Equally in all directions', ar: 'بشكل متساوٍ في كل الاتجاهات' },
    ],
    answer: 1,
    explain: {
      en: 'The heat propagates parallel to the active tip and not ahead of the tip, so the electrode is placed parallel to the nerve.',
      ar: 'تنتشر الحرارة بمحاذاة الطرف النشط ولا تنتشر أمامه، لذلك يوضع القطب موازياً للعصب.',
    },
  },
  {
    q: { en: 'Which temperature is dangerous?', ar: 'أي درجة حرارة تُعدّ خطرة؟' },
    options: [
      { en: 'Above 60 °C', ar: 'أكثر من 60 °م' },
      { en: 'Above 70 °C', ar: 'أكثر من 70 °م' },
      { en: 'Above 80 °C', ar: 'أكثر من 80 °م' },
      { en: 'Above 100 °C only', ar: 'أكثر من 100 °م فقط' },
    ],
    answer: 2,
    explain: { en: 'A temperature greater than 80° is dangerous.', ar: 'درجة الحرارة التي تزيد على 80 درجة خطرة.' },
  },
  {
    q: { en: 'What are the target current and the time at which lesion growth is maximum?', ar: 'ما التيار المستهدف والوقت الذي يكون فيه نمو منطقة التأثير بأقصى حد؟' },
    options: [
      { en: '200 mA — 90 s', ar: '200 ملي أمبير — 90 ثانية' },
      { en: '100 mA — 30 s', ar: '100 ملي أمبير — 30 ثانية' },
      { en: '400 mA — 60 s', ar: '400 ملي أمبير — 60 ثانية' },
      { en: '20 mA — 120 s', ar: '20 ملي أمبير — 120 ثانية' },
    ],
    answer: 0,
    explain: {
      en: 'The target is 200 mA; the growth of the lesion is maximum at 90 s.',
      ar: 'الهدف 200 ملي أمبير، ونمو منطقة التأثير يبلغ أقصاه عند 90 ثانية.',
    },
  },
  {
    q: { en: 'How is pulse radiofrequency delivered?', ar: 'كيف تُعطى الترددات الراديوية النبضية؟' },
    options: [
      { en: 'A continuous current for 2 minutes', ar: 'تيار متواصل لمدة دقيقتين' },
      { en: '20 ms bursts twice per second, then a quiet period of 480 ms', ar: 'دفعات 20 ملي ثانية مرتين في الثانية، ثم فترة توقف 480 ملي ثانية' },
      { en: 'One 500 ms burst every second', ar: 'دفعة واحدة 500 ملي ثانية كل ثانية' },
      { en: 'A 480 ms burst twice per second', ar: 'دفعة 480 ملي ثانية مرتين في الثانية' },
    ],
    answer: 1,
    explain: {
      en: 'Short bursts (20 ms) of current twice per second are followed by a quiet period of 480 ms, keeping temperature low.',
      ar: 'دفعات قصيرة (20 ملي ثانية) مرتين في الثانية تتبعها فترة توقف 480 ملي ثانية، فتبقى الحرارة منخفضة.',
    },
  },
  {
    q: { en: 'Pulse radiofrequency mainly affects which fibres?', ar: 'على أي ألياف تؤثر الترددات الراديوية النبضية بشكل أساسي؟' },
    options: [
      { en: 'Motor fibres only', ar: 'الألياف الحركية فقط' },
      { en: 'Large myelinated fibres', ar: 'الألياف الكبيرة المغلَّفة بالميالين' },
      { en: 'Small unmyelinated fibres', ar: 'الألياف الصغيرة غير المغلَّفة بالميالين' },
      { en: 'All fibres equally', ar: 'كل الألياف بالتساوي' },
    ],
    answer: 2,
    explain: {
      en: 'The effect is mainly on small unmyelinated fibres; there is no sensory or motor loss.',
      ar: 'يتركز التأثير على الألياف الصغيرة غير المغلَّفة بالميالين، ولا يحدث فقدان للإحساس أو الحركة.',
    },
  },
  {
    q: { en: 'Why does pain recur after pulse radiofrequency?', ar: 'لماذا يعود الألم بعد الترددات الراديوية النبضية؟' },
    options: [
      { en: 'Regeneration of nervous tissue', ar: 'تجدد النسيج العصبي' },
      { en: 'Neuronal adaptation', ar: 'تكيّف الخلايا العصبية' },
      { en: 'Infection of the needle site', ar: 'عدوى موضع الإبرة' },
      { en: 'A wrong generator setting', ar: 'ضبط خاطئ للمولّد' },
    ],
    answer: 1,
    explain: {
      en: 'Recurrence of pain is due to neuronal adaptation, not regeneration of nervous tissue.',
      ar: 'تحدث عودة الألم بسبب تكيّف الخلايا العصبية، وليس بسبب تجدد النسيج العصبي.',
    },
  },
  {
    q: { en: 'If the impedance is more than 400, what should you do?', ar: 'إذا كانت الممانعة أكثر من 400، ماذا تفعل؟' },
    options: [
      { en: 'Increase voltage to 90 V', ar: 'ارفع الجهد إلى 90 فولت' },
      { en: 'Inject normal saline or local anaesthetic solution', ar: 'احقن محلولاً ملحياً طبيعياً أو محلول مخدر موضعي' },
      { en: 'Switch to continuous ablation', ar: 'حوّل إلى الاستئصال المستمر' },
      { en: 'Stop the procedure permanently', ar: 'أوقف الإجراء نهائياً' },
    ],
    answer: 1,
    explain: {
      en: 'If impedance is more than 400, inject normal saline or local anaesthetic solution.',
      ar: 'إذا كانت الممانعة أكثر من 400، يُحقن محلول ملحي طبيعي أو محلول مخدر موضعي.',
    },
  },
  {
    q: { en: 'In pulse radiofrequency technique, the generator is set at:', ar: 'في طريقة الترددات الراديوية النبضية يُضبط المولّد على:' },
    options: [
      { en: '45 V for 2 min', ar: '45 فولت لمدة دقيقتين' },
      { en: '80 V for 90 s', ar: '80 فولت لمدة 90 ثانية' },
      { en: '200 V for 3 weeks', ar: '200 فولت لمدة 3 أسابيع' },
      { en: '400 V for 20 ms', ar: '400 فولت لمدة 20 ملي ثانية' },
    ],
    answer: 0,
    explain: {
      en: 'Pulse mode is 2 × 20 ms and the procedure is performed at 45 V for 2 min.',
      ar: 'النمط النبضي هو 2 × 20 ملي ثانية، ويُجرى الإجراء بجهد 45 فولت لمدة دقيقتين.',
    },
  },
];
