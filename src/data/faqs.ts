import type { LanguageCode } from '../types';
import type { CalculatorId } from '../types';

export interface FAQItem {
  q: string;
  a: string;
}

export type FAQData = Record<CalculatorId, FAQItem[]>;

const faqs: Record<LanguageCode, FAQData> = {
  ar: {
    age: [
      { q: 'كيف أحسب عمري بالضبط؟', a: 'أدخل تاريخ ميلادك في حقل "تاريخ الميلاد" ثم حدد التاريخ الذي تريد حساب العمر عنده في حقل "التاريخ المستهدف" واضغط على زر "احسب العمر". ستظهر النتيجة بالسنوات والأشهر والأيام بدقة.' },
      { q: 'هل يمكنني تحويل التاريخ من الميلادي إلى الهجري؟', a: 'نعم، استخدم قسم "محول هجري ↔ ميلادي" أسفل الحاسبة. اختر اتجاه التحويل، أدخل التاريخ بصيغة YYYY-MM-DD، ثم اضغط "تحويل" للحصول على النتيجة فوراً.' },
      { q: 'كيف يُحسب برجي الفلكي؟', a: 'يُحدد البرج الفلكي تلقائياً بناءً على شهر ويوم تاريخ ميلادك، وليس السنة. يبقى برجك ثابتاً طوال حياتك.' },
      { q: 'هل تُحتسب السنوات الكبيسة في النتيجة؟', a: 'نعم، تفسر الحاسبة السنوات الكبيسة تلقائياً عند حساب إجمالي الأيام، فكل سنة كبيسة تضيف يوماً إلى شهر فبراير وتُدخل في العد الإجمالي.' },
      { q: 'هل يمكن استخدام الحاسبة لحساب عمر حدث معين؟', a: 'نعم، ضع تاريخ الحدث في حقل "تاريخ الميلاد" وتاريخ اليوم في حقل "التاريخ المستهدف"، وستحصل على المدة المنقضية بين التاريخين بالسنوات والأشهر والأيام.' },
    ],
    gpa: [
      { q: 'ما هو المعدل التراكمي (GPA)؟', a: 'المعدل التراكمي هو متوسط مرجح لدرجاتك يعتمد على الساعات المعتمدة لكل مادة. يُحسب على مقياس 4.0 في معظم الجامعات.' },
      { q: 'كيف أضيف مادة جديدة؟', a: 'اضغط على زر "إضافة مادة" ثم أدخل اسم المادة وعدد الساعات المعتمدة والدرجة الحرفية. سيُحدث المعدل تلقائياً.' },
      { q: 'هل يمكنني حساب المعدل الفصلي والتراكمي معاً؟', a: 'نعم، تُظهر الحاسبة المعدل الفصلي بناءً على المواد المدخلة، ويمكنك إضافة مواد من فصول سابقة لحساب المعدل التراكمي.' },
      { q: 'ماذا تعني الدرجات الحرفية مثل A+ و B-؟', a: 'كل درجة حرفية لها قيمة رقمية على مقياس 4.0، فمثلاً A+ = 4.0 و B+ = 3.3 و C = 2.0. راجع جدول مقياس الدرجات المعروض في الحاسبة.' },
      { q: 'هل المواد ذات الساعات المعتمدة الأكبر تؤثر أكثر في المعدل؟', a: 'نعم، المادة ذات 4 ساعات معتمدة لها وزن ضعف مادة ذات ساعتين، لذا فإن درجتك فيها تؤثر في معدلك النهائي بدرجة أكبر.' },
    ],
    bmi: [
      { q: 'ما هو مؤشر كتلة الجسم (BMI)؟', a: 'مؤشر كتلة الجسم هو مقياس يُستخدم لتقييم وزنك بالنسبة لطولك. يُصنف إلى أربع فئات: نقص الوزن، وزن طبيعي، زيادة الوزن، والسمنة.' },
      { q: 'أي نظام وحدات يجب أن أستخدم؟', a: 'يمكنك استخدام النظام المتري (سنتيمتر/كيلوجرام) أو الإمبراطوري (قدم/رطل). كلاهما يعطي نفس النتيجة الدقيقة.' },
      { q: 'هل مؤشر كتلة الجسم مناسب للرياضيين؟', a: 'قد يكون مؤشر كتلة الجسم مرتفعاً لدى الرياضيين بسبب كتلة العضلات، لكن هذا لا يعني أنهم يعانون من زيادة الوزن. استشر مختص لقياس نسبة الدهون بدقة.' },
      { q: 'كيف يُحسب نطاق الوزن المثالي؟', a: 'يُحسب نطاق الوزن المثالي من طولك باستخدام القيم الصحية للمؤشر (18.5 إلى 24.9)، فيظهر لك أقل وأكبر وزن صحي لطولك.' },
      { q: 'كم مرة يجب أن أفحص مؤشر كتلة الجسم؟', a: 'يُفضل فحصه كل بضعة أشهر لمتابعة الاتجاه العام، بدلاً من التركيز على تقلبات الوزن اليومية الطبيعية.' },
    ],
    mortgage: [
      { q: 'كيف أحسب دفعتي الشهرية للرهن العقاري؟', a: 'أدخل سعر العقار والدفع المقدم وسعر الفائدة السنوي ومدة القرض، ثم اضغط "احسب الرهن العقاري" لمعرفة دفعتك الشهرية وإجمالي الفائدة.' },
      { q: 'ما هو جدول الإطفاء؟', a: 'جدول الإطفاء هو جدول يُظهر كيف تُقسم كل دفعة شهرية بين أصل القرض والفائدة، وكيف يقل الرصيد المتبقي شهراً بعد شهر.' },
      { q: 'كيف يؤثر الدفع المقدم على دفعتي الشهرية؟', a: 'الدفع المقدم الأكبر يقلل مبلغ القرض وبالتالي يقلل الدفعة الشهرية وإجمالي الفائدة المدفوعة على مدى عمر القرض.' },
      { q: 'هل يمكنني توفير المال بدفع دفعات إضافية؟', a: 'نعم، دفع دفعة إضافية واحدة سنوياً يمكن أن يختصر سنوات من رهنك العقاري ويوفر آلاف الدولارات في الفائدة.' },
      { q: 'ما الفرق بين الفائدة الثابتة والمتغيرة؟', a: 'الفائدة الثابتة تبقى كما هي طوال مدة القرض، بينما تتغير الفائدة المتغيرة مع ظروف السوق. تستخدم هذه الحاسبة فائدة ثابتة.' },
    ],
    compound: [
      { q: 'ما هي الفائدة المركبة؟', a: 'الفائدة المركبة تعني كسب عوائد على أصولك وعلى الفائدة المتراكمة أيضاً، مما يؤدي إلى نمو أسي لثروتك بمرور الوقت.' },
      { q: 'كيف أستخدم حاسبة الفائدة المركبة؟', a: 'أدخل مبلغ الاستثمار الأولي والمساهمة الشهرية وسعر الفائدة السنوي وعدد السنوات، ثم اضغط "احسب النمو" لرؤية القيمة المستقبلية لاستثمارك.' },
      { q: 'ما الفرق بين المساهمة الشهرية والاستثمار الأولي؟', a: 'الاستثمار الأولي هو المبلغ الذي تودعه في البداية، بينما المساهمة الشهرية هي المبلغ الذي تضيفه كل شهر بشكل منتظم.' },
      { q: 'هل العائد المحسوب مضمون؟', a: 'لا، العائد المحسوب هو توقع نظري بافتراض سعر فائدة ثابت. قد تختلف العوائد الفعلية بسبب تقلبات السوق والرسوم والضرائب.' },
      { q: 'متى يجب أن أبدأ الاستثمار؟', a: 'كلما بدأت مبكراً كان أفضل، لأن الفائدة المركبة تحتاج إلى وقت لتعمل. حتى المساهمات الصغيرة تنمو بشكل كبير عبر عقود.' },
    ],
    loan: [
      { q: 'ما هو القسط الشهري (EMI)؟', a: 'القسط الشهري هو المبلغ الثابت الذي تدفعه كل شهر لسداد القرض، ويشمل جزءاً من أصل القرض وجزءاً من الفائدة.' },
      { q: 'كيف أحسب القسط الشهري لقرضي؟', a: 'أدخل مبلغ القرض وسعر الفائدة السنوي ومدة القرض بالأشهر أو السنوات، ثم اضغط "احسب القرض" لمعرفة قسطك الشهري وإجمالي الفائدة.' },
      { q: 'هل تصلح هذه الحاسبة لكل أنواع القروض؟', a: 'نعم، تصلح للقروض الشخصية وقروض السيارات والقروض الطلابية والقروض التجارية، طالما أن القرض يستخدم سعر فائدة ثابت ودفعات شهرية متساوية.' },
      { q: 'كيف أقلل إجمالي الفائدة المدفوعة؟', a: 'اختر مدة قرض أقصر إذا استطعت تحمل قسط شهري أعلى، أو قارن بين عدة عروض لاختيار أقل سعر فائدة.' },
      { q: 'هل تشمل النتائج الرسوم والضرائب؟', a: 'لا، تحسب الحاسبة الفائدة فقط. أضف الرسوم الإضافية مثل رسوم إنشاء القرض والتأمين إلى تقديراتك يدوياً.' },
    ],
    calories: [
      { q: 'كيف تحسب الحاسبة احتياجي من السعرات؟', a: 'تستخدم الحاسبة معادلة ميفلين-سان جيور لحساب معدل الأيض الأساسي (BMR)، ثم تضربه في معامل النشاط للحصول على إجمالي إنفاق الطاقة اليومي (TDEE).' },
      { q: 'ما هو الفرق بين BMR و TDEE؟', a: 'BMR هو السعرات التي يحرقها جسمك في حالة الراحة التامة، بينما TDEE هو BMR مضروباً في معامل نشاطك ليشمل السعرات المحروقة عبر الحركة والتمرين.' },
      { q: 'كيف أختار مستوى النشاط المناسب؟', a: 'اختر "خامل" إذا كنت لا تتمرن، "نشط قليلاً" للتمرين 1-3 أيام أسبوعياً، "نشط معتدل" لـ 3-5 أيام، "نشط جداً" لـ 6-7 أيام، و"نشط للغاية" إذا كان عملك بدنياً وتمرن أيضاً.' },
      { q: 'ما هي العناصر الغذائية الكبرى (الماكروز)؟', a: 'العناصر الغذائية الكبرى هي البروتين والكربوهيدرات والدهون. تُظهر الحاسبة كم غرام من كل عنصر تحتاجه يومياً بناءً على توزيع السعرات.' },
      { q: 'هل يجب أن أتبع السعرات المحسوبة بدقة؟', a: 'استخدمها كدليل عام. راقب تقدمك كل أسبوعين وعدّل السعرات بناءً على النتائج. التغييرات التدريجية أكثر استدامة من التغييرات المفاجئة الكبيرة.' },
    ],
    geometry: [
      { q: 'ما الأشكال التي يمكنني حساب مساحتها؟', a: 'تدعم الحاسبة ستة أشكال: المستطيل والمثلث والدائرة وشبه المنحرف ومتوازي الأضلاع والمربع.' },
      { q: 'كيف أحسب مساحة دائرة؟', a: 'اختر "دائرة" من قائمة الأشكال، ثم أدخل نصف القطر. تُحسب المساحة باستخدام الصيغة π × نصف القطر².' },
      { q: 'هل يمكنني حساب المحيط أيضاً؟', a: 'نعم، تُظهر الحاسبة المساحة والمحيط معاً لكل شكل تختاره.' },
      { q: 'كيف أحسب مساحة غرفة لتقدير تكلفة الأرضيات؟', a: 'اختر "مستطيل" وأدخل الطول والعرض بالأمتار، ثم اضرب المساحة في سعر المتر المربع، وأضف 10% للهالك والقص.' },
      { q: 'ما قيمة π المستخدمة في الحاسبة؟', a: 'تستخدم الحاسبة قيمة π ≈ 3.14159، وهي دقيقة بما يكفي لجميع التطبيقات العملية بما فيها البناء والهندسة.' },
    ],
  },
  en: {
    age: [
      { q: 'How do I calculate my exact age?', a: 'Enter your birth date in the "Birth Date" field, set the target date you want to calculate age at, then click "Calculate Age". The result shows years, months, and days precisely.' },
      { q: 'Can I convert dates between Gregorian and Hijri calendars?', a: 'Yes, use the "Hijri ↔ Gregorian Converter" section below the calculator. Choose the conversion direction, enter the date in YYYY-MM-DD format, then click "Convert".' },
      { q: 'How is my zodiac sign determined?', a: 'Your zodiac sign is automatically determined by the month and day of your birth date, not the year. It stays the same throughout your life.' },
      { q: 'Is the calculator accurate enough for official use?', a: 'The calculator is accurate for general use, but for official documents we recommend verifying with an approved calendar due to slight differences between Hijri calculation methods.' },
      { q: 'What are leap years and how do they affect age calculation?', a: 'Leap years add an extra day to February every four years. The calculator accounts for them automatically when computing total days.' },
    ],
    gpa: [
      { q: 'What is GPA (Grade Point Average)?', a: 'GPA is a weighted average of your grades based on the credit hours of each course. It is calculated on a 4.0 scale at most universities.' },
      { q: 'How do I add a new course?', a: 'Click "Add Course" then enter the course name, credit hours, and letter grade. The GPA updates automatically.' },
      { q: 'Can I calculate both semester and cumulative GPA?', a: 'Yes, the calculator shows your semester GPA based on entered courses, and you can add courses from previous semesters to compute your cumulative GPA.' },
      { q: 'What do letter grades like A+ and B- mean?', a: 'Each letter grade has a numeric value on the 4.0 scale, e.g., A+ = 4.0, B+ = 3.3, C = 2.0. See the grade scale table displayed in the calculator.' },
      { q: 'Do higher-credit courses affect GPA more?', a: 'Yes, courses with more credit hours carry more weight in GPA calculation, so your grade in them impacts your final GPA more significantly.' },
    ],
    bmi: [
      { q: 'What is Body Mass Index (BMI)?', a: 'BMI is a measure used to assess your weight relative to your height. It is classified into four categories: underweight, normal, overweight, and obese.' },
      { q: 'Which unit system should I use?', a: 'You can use the metric system (cm/kg) or the imperial system (ft/lbs). Both give the same accurate result.' },
      { q: 'Is BMI suitable for athletes?', a: 'BMI may be high for athletes due to muscle mass, but this does not mean they are overweight. Consult a specialist for accurate body fat measurement.' },
      { q: 'What is the ideal weight range?', a: 'The ideal weight range is calculated based on your height using healthy BMI values (18.5 to 24.9). It shows the healthy weight appropriate for your height.' },
      { q: 'How often should I check my BMI?', a: 'It is recommended to review your BMI every few months rather than focusing on daily natural weight fluctuations.' },
    ],
    mortgage: [
      { q: 'How do I calculate my monthly mortgage payment?', a: 'Enter the property price, down payment, annual interest rate, and loan term, then click "Calculate Mortgage" to see your monthly payment and total interest.' },
      { q: 'What is an amortization schedule?', a: 'An amortization schedule is a table showing how each monthly payment is split between principal and interest, and how the remaining balance decreases month by month.' },
      { q: 'How does the down payment affect my monthly payment?', a: 'A larger down payment reduces the loan amount, which lowers your monthly payment and total interest paid over the life of the loan.' },
      { q: 'Can I save money by making extra payments?', a: 'Yes, making one extra payment per year can cut years off your mortgage and save thousands of dollars in interest.' },
      { q: 'What is the difference between fixed and variable interest rates?', a: 'A fixed rate stays the same throughout the loan term, while a variable rate changes with market conditions. This calculator uses a fixed rate.' },
    ],
    compound: [
      { q: 'What is compound interest?', a: 'Compound interest means earning returns on your principal and on accumulated interest as well, leading to exponential growth of your wealth over time.' },
      { q: 'How do I use the compound interest calculator?', a: 'Enter your initial investment, monthly contribution, annual interest rate, and number of years, then click "Calculate Growth" to see the future value.' },
      { q: 'What is the difference between monthly contribution and initial investment?', a: 'The initial investment is the amount you deposit upfront, while the monthly contribution is the amount you add each month regularly.' },
      { q: 'Is the calculated return guaranteed?', a: 'No, the calculated return is a theoretical projection based on a fixed interest rate. Actual returns may vary due to market fluctuations, fees, and taxes.' },
      { q: 'When should I start investing?', a: 'The earlier you start, the better, because compound interest needs time to work. Even small contributions grow significantly over decades.' },
    ],
    loan: [
      { q: 'What is EMI (Equated Monthly Installment)?', a: 'EMI is the fixed amount you pay each month to repay a loan, consisting of a portion of the principal and a portion of the interest.' },
      { q: 'How do I calculate my monthly loan payment?', a: 'Enter the loan amount, annual interest rate, and loan term in months or years, then click "Calculate Loan" to see your monthly payment and total interest.' },
      { q: 'Does this calculator work for all types of loans?', a: 'Yes, it works for personal, auto, student, and business loans, as long as the loan uses a fixed interest rate and equal monthly payments.' },
      { q: 'How do I reduce total interest paid?', a: 'Choose a shorter loan term if you can afford the higher monthly payment, or compare multiple offers to find the lowest interest rate.' },
      { q: 'Are fees and taxes included in this calculator?', a: 'No, this calculator computes interest only. Add extra fees like origination fees and insurance to your estimates manually.' },
    ],
    calories: [
      { q: 'How does the calculator determine my calorie needs?', a: 'It uses the Mifflin-St Jeor equation to compute your Basal Metabolic Rate (BMR), then multiplies it by an activity factor to get your Total Daily Energy Expenditure (TDEE).' },
      { q: 'What is the difference between BMR and TDEE?', a: 'BMR is the calories your body burns at complete rest, while TDEE is BMR multiplied by your activity factor to include calories burned through movement and exercise.' },
      { q: 'How do I choose the right activity level?', a: 'Choose "sedentary" if you do not exercise, "lightly active" for 1-3 days/week, "moderately active" for 3-5 days, "very active" for 6-7 days, and "extra active" if you have a physical job and also exercise.' },
      { q: 'What are macronutrients (macros)?', a: 'Macronutrients are protein, carbohydrates, and fats. The calculator shows how many grams of each you need daily based on your calorie distribution.' },
      { q: 'Should I follow the calculated calories exactly?', a: 'Use them as a general guide. Monitor your progress every two weeks and adjust calories based on results. Gradual changes are more sustainable than sudden large ones.' },
    ],
    geometry: [
      { q: 'What shapes can I calculate the area of?', a: 'The calculator supports six shapes: rectangle, triangle, circle, trapezoid, parallelogram, and square.' },
      { q: 'How do I calculate the area of a circle?', a: 'Select "Circle" from the shape list, then enter the radius. The area is calculated using the formula π × radius².' },
      { q: 'Can I also calculate the perimeter?', a: 'Yes, the calculator displays both area and perimeter for every shape you select.' },
      { q: 'How do I calculate a room area for flooring cost?', a: 'Select "Rectangle" and enter the room length and width in meters. Multiply the area by the price per square meter for cost, and add 10% for waste.' },
      { q: 'What value of π does the calculator use?', a: 'The calculator uses π ≈ 3.14159, which is accurate enough for all practical applications.' },
    ],
  },
};

export function getFAQs(lang: LanguageCode, calcId: CalculatorId): FAQItem[] {
  return faqs[lang]?.[calcId] ?? faqs.en[calcId];
}
