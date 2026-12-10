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
      { q: 'هل يمكنني تجربة درجات متوقعة قبل الامتحانات؟', a: 'نعم، أدخل موادك الحالية مع الدرجات المتوقعة لترى أين سيصل معدلك، ثم عدّل درجة مادة واحدة لمعرفة ما تحتاجه لتحقيق هدفك.' },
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
  es: {
    age: [
      { q: '¿Cómo calculo mi edad exacta?', a: 'Ingrese su fecha de nacimiento en el campo "Fecha de Nacimiento", establezca la fecha objetivo y haga clic en "Calcular Edad". El resultado muestra años, meses y días con precisión.' },
      { q: '¿Puedo convertir fechas entre los calendarios gregoriano e hijri?', a: 'Sí, use la sección "Conversor Hijri ↔ Gregoriano" debajo de la calculadora. Elija la dirección, ingrese la fecha en formato YYYY-MM-DD y haga clic en "Convertir".' },
      { q: '¿Cómo se determina mi signo zodiacal?', a: 'Su signo zodiacal se determina automáticamente por el mes y día de su fecha de nacimiento, no por el año. Permanece igual toda su vida.' },
      { q: '¿Es la calculadora precisa para uso oficial?', a: 'La calculadora es precisa para uso general, pero para documentos oficiales recomendamos verificar con un calendario aprobado debido a ligeras diferencias entre métodos de cálculo hijri.' },
      { q: '¿Qué son los años bisiestos y cómo afectan el cálculo?', a: 'Los años bisiestos añaden un día extra a febrero cada cuatro años. La calculadora los tiene en cuenta automáticamente al calcular los días totales.' },
    ],
    gpa: [
      { q: '¿Qué es el GPA (Promedio de Calificaciones)?', a: 'El GPA es un promedio ponderado de sus calificaciones basado en las horas de crédito de cada curso. Se calcula en una escala de 4.0 en la mayoría de las universidades.' },
      { q: '¿Cómo añado un nuevo curso?', a: 'Haga clic en "Añadir Curso" e ingrese el nombre del curso, las horas de crédito y la calificación. El GPA se actualiza automáticamente.' },
      { q: '¿Puedo calcular el promedio semestral y acumulado?', a: 'Sí, la calculadora muestra su promedio semestral y puede añadir cursos de semestres anteriores para calcular el promedio acumulado.' },
      { q: '¿Qué significan las calificaciones como A+ y B-?', a: 'Cada calificación tiene un valor numérico en la escala 4.0, por ejemplo, A+ = 4.0, B+ = 3.3, C = 2.0. Consulte la tabla de escala de calificaciones.' },
      { q: '¿Los cursos con más créditos afectan más el GPA?', a: 'Sí, los cursos con más horas de crédito tienen mayor peso en el cálculo del GPA, por lo que su calificación impacta más significativamente.' },
    ],
    bmi: [
      { q: '¿Qué es el Índice de Masa Corporal (IMC)?', a: 'El IMC es una medida que evalúa su peso en relación con su altura. Se clasifica en cuatro categorías: bajo peso, normal, sobrepeso y obesidad.' },
      { q: '¿Qué sistema de unidades debo usar?', a: 'Puede usar el sistema métrico (cm/kg) o el imperial (ft/lbs). Ambos dan el mismo resultado preciso.' },
      { q: '¿Es el IMC adecuado para atletas?', a: 'El IMC puede ser alto para los atletas debido a la masa muscular, pero esto no significa que tengan sobrepeso. Consulte a un especialista para medir la grasa corporal.' },
      { q: '¿Cuál es el rango de peso ideal?', a: 'El rango de peso ideal se calcula según su altura usando valores saludables de IMC (18.5 a 24.9).' },
      { q: '¿Con qué frecuencia debo revisar mi IMC?', a: 'Se recomienda revisar el IMC cada pocos meses en lugar de centrarse en las fluctuaciones diarias naturales de peso.' },
    ],
    mortgage: [
      { q: '¿Cómo calculo mi pago mensual de hipoteca?', a: 'Ingrese el precio de la propiedad, el pago inicial, la tasa de interés anual y el plazo del préstamo, luego haga clic en "Calcular Hipoteca".' },
      { q: '¿Qué es una tabla de amortización?', a: 'Es una tabla que muestra cómo se divide cada pago mensual entre capital e intereses, y cómo disminuye el saldo mes a mes.' },
      { q: '¿Cómo afecta el pago inicial al pago mensual?', a: 'Un pago inicial mayor reduce el monto del préstamo, lo que disminuye el pago mensual y los intereses totales.' },
      { q: '¿Puedo ahorrar dinero haciendo pagos adicionales?', a: 'Sí, hacer un pago adicional al año puede reducir años de su hipoteca y ahorrar miles en intereses.' },
      { q: '¿Cuál es la diferencia entre tasa fija y variable?', a: 'La tasa fija permanece igual durante el préstamo, mientras que la variable cambia con las condiciones del mercado. Esta calculadora usa tasa fija.' },
    ],
    compound: [
      { q: '¿Qué es el interés compuesto?', a: 'El interés compuesto significa ganar rendimientos sobre su capital y sobre los intereses acumulados, lo que genera crecimiento exponencial.' },
      { q: '¿Cómo uso la calculadora de interés compuesto?', a: 'Ingrese la inversión inicial, la aportación mensual, la tasa de interés anual y los años, luego haga clic en "Calcular Crecimiento".' },
      { q: '¿Cuál es la diferencia entre aportación mensual e inversión inicial?', a: 'La inversión inicial es el monto que deposita al principio, mientras que la aportación mensual es lo que añade cada mes.' },
      { q: '¿Está garantizado el rendimiento calculado?', a: 'No, es una proyección teórica basada en una tasa fija. Los rendimientos reales pueden variar por fluctuaciones del mercado, comisiones e impuestos.' },
      { q: '¿Cuándo debo empezar a invertir?', a: 'Cuanto antes empiece, mejor, porque el interés compuesto necesita tiempo. Incluso las pequeñas aportaciones crecen significativamente en décadas.' },
    ],
    loan: [
      { q: '¿Qué es la cuota mensual (EMI)?', a: 'La cuota mensual es el monto fijo que paga cada mes para amortizar un préstamo, compuesto por una parte del capital y una de los intereses.' },
      { q: '¿Cómo calculo mi pago mensual del préstamo?', a: 'Ingrese el monto del préstamo, la tasa de interés anual y el plazo, luego haga clic en "Calcular Préstamo".' },
      { q: '¿Funciona para todo tipo de préstamos?', a: 'Sí, funciona para préstamos personales, de auto, estudiantiles y comerciales con tasa fija y pagos mensuales iguales.' },
      { q: '¿Cómo reduzco los intereses totales?', a: 'Elija un plazo más corto si puede pagar una cuota mayor, o compare varias ofertas para encontrar la tasa más baja.' },
      { q: '¿Se incluyen comisiones e impuestos?', a: 'No, esta calculadora solo calcula intereses. Añada comisiones adicionales manualmente a sus estimaciones.' },
    ],
    calories: [
      { q: '¿Cómo determina la calculadora mis necesidades calóricas?', a: 'Usa la ecuación Mifflin-St Jeor para calcular la Tasa Metabólica Basal (TMB), luego la multiplica por un factor de actividad para obtener el TDEE.' },
      { q: '¿Cuál es la diferencia entre TMB y TDEE?', a: 'La TMB son las calorías que su cuerpo quema en reposo total, mientras que el TDEE es la TMB multiplicada por su factor de actividad.' },
      { q: '¿Cómo elijo el nivel de actividad correcto?', a: 'Elija "sedentario" si no hace ejercicio, "ligeramente activo" para 1-3 días/semana, "moderadamente activo" para 3-5 días, "muy activo" para 6-7 días.' },
      { q: '¿Qué son los macronutrientes?', a: 'Los macronutrientes son proteínas, carbohidratos y grasas. La calculadora muestra cuántos gramos de cada uno necesita diariamente.' },
      { q: '¿Debo seguir las calorías calculadas exactamente?', a: 'Úselas como guía general. Monitoree su progreso cada dos semanas y ajuste las calorías según los resultados.' },
    ],
    geometry: [
      { q: '¿Qué figuras puedo calcular?', a: 'La calculadora soporta seis figuras: rectángulo, triángulo, círculo, trapecio, paralelogramo y cuadrado.' },
      { q: '¿Cómo calculo el área de un círculo?', a: 'Seleccione "Círculo" e ingrese el radio. El área se calcula con la fórmula π × radio².' },
      { q: '¿Puedo calcular el perímetro también?', a: 'Sí, la calculadora muestra tanto el área como el perímetro para cada figura seleccionada.' },
      { q: '¿Cómo calculo el área de una habitación?', a: 'Seleccione "Rectángulo" e ingrese el largo y ancho en metros. Multiplique el área por el precio por metro cuadrado.' },
      { q: '¿Qué valor de π usa la calculadora?', a: 'La calculadora usa π ≈ 3.14159, preciso para todas las aplicaciones prácticas.' },
    ],
  },
  fr: {
    age: [
      { q: 'Comment calculer mon âge exact ?', a: 'Entrez votre date de naissance dans le champ "Date de Naissance", définissez la date cible, puis cliquez sur "Calculer l\'Âge". Le résultat affiche années, mois et jours.' },
      { q: 'Puis-je convertir des dates entre calendriers grégorien et hégirien ?', a: 'Oui, utilisez la section "Convertisseur Hégirien ↔ Grégorien" sous la calculatrice. Choisissez la direction, entrez la date au format YYYY-MM-DD, puis cliquez sur "Convertir".' },
      { q: 'Comment mon signe du zodiaque est-il déterminé ?', a: 'Votre signe est déterminé automatiquement par le mois et le jour de votre naissance, pas l\'année. Il reste le même toute votre vie.' },
      { q: 'La calculatrice est-elle précise pour un usage officiel ?', a: 'Elle est précise pour un usage général, mais pour les documents officiels, vérifiez avec un calendrier approuvé en raison de légères différences entre méthodes de calcul hégirien.' },
      { q: 'Que sont les années bissextiles et comment affectent-elles le calcul ?', a: 'Les années bissextiles ajoutent un jour supplémentaire en février tous les quatre ans. La calculatrice en tient compte automatiquement.' },
    ],
    gpa: [
      { q: 'Qu\'est-ce que le GPA ?', a: 'Le GPA est une moyenne pondérée de vos notes basée sur les crédits de chaque cours. Il est calculé sur une échelle de 4.0 dans la plupart des universités.' },
      { q: 'Comment ajouter un nouveau cours ?', a: 'Cliquez sur "Ajouter un Cours" puis entrez le nom du cours, les crédits et la note. Le GPA se met à jour automatiquement.' },
      { q: 'Puis-je calculer le GPA semestriel et cumulatif ?', a: 'Oui, la calculatrice affiche votre GPA semestriel et vous pouvez ajouter des cours des semestres précédents pour le GPA cumulatif.' },
      { q: 'Que signifient les notes comme A+ et B- ?', a: 'Chaque note a une valeur numérique sur l\'échelle 4.0, par exemple A+ = 4.0, B+ = 3.3, C = 2.0. Consultez le tableau de l\'échelle des notes.' },
      { q: 'Les cours à plus de crédits affectent-ils plus le GPA ?', a: 'Oui, les cours avec plus de crédits ont un poids plus important, donc votre note les concernant a un impact plus significatif.' },
    ],
    bmi: [
      { q: 'Qu\'est-ce que l\'IMC ?', a: 'L\'IMC est une mesure qui évalue votre poids par rapport à votre taille. Il est classé en quatre catégories : insuffisant, normal, surpoids et obésité.' },
      { q: 'Quel système d\'unités utiliser ?', a: 'Vous pouvez utiliser le système métrique (cm/kg) ou impérial (pi/lbs). Les deux donnent le même résultat précis.' },
      { q: 'L\'IMC convient-il aux athlètes ?', a: 'L\'IMC peut être élevé pour les athlètes en raison de la masse musculaire. Consultez un spécialiste pour mesurer la graisse corporelle.' },
      { q: 'Quelle est la plage de poids idéal ?', a: 'Elle est calculée selon votre taille en utilisant les valeurs saines d\'IMC (18.5 à 24.9).' },
      { q: 'À quelle fréquence vérifier mon IMC ?', a: 'Il est recommandé de vérifier l\'IMC tous les quelques mois plutôt que de se concentrer sur les fluctuations quotidiennes.' },
    ],
    mortgage: [
      { q: 'Comment calculer ma mensualité hypothécaire ?', a: 'Entrez le prix du bien, la mise de fonds, le taux d\'intérêt annuel et la durée, puis cliquez sur "Calculer l\'Hypothèque".' },
      { q: 'Qu\'est-ce qu\'un tableau d\'amortissement ?', a: 'C\'est un tableau montrant comment chaque mensualité se répartit entre capital et intérêts, et comment le solde diminue.' },
      { q: 'Comment la mise de fonds affecte-t-elle la mensualité ?', a: 'Une mise de fonds plus importante réduit le montant du prêt, ce qui diminue la mensualité et les intérêts totaux.' },
      { q: 'Puis-je économiser en faisant des paiements supplémentaires ?', a: 'Oui, un paiement supplémentaire par an peut réduire de plusieurs années votre hypothèque et économiser des milliers.' },
      { q: 'Quelle est la différence entre taux fixe et variable ?', a: 'Le taux fixe reste le même pendant toute la durée, tandis que le variable change avec les conditions du marché. Cette calculatrice utilise un taux fixe.' },
    ],
    compound: [
      { q: 'Qu\'est-ce que l\'intérêt composé ?', a: 'L\'intérêt composé signifie gagner des rendements sur votre capital et sur les intérêts accumulés, créant une croissance exponentielle.' },
      { q: 'Comment utiliser la calculatrice d\'intérêts composés ?', a: 'Entrez l\'investissement initial, le versement mensuel, le taux annuel et les années, puis cliquez sur "Calculer la Croissance".' },
      { q: 'Quelle est la différence entre versement mensuel et investissement initial ?', a: 'L\'investissement initial est le montant déposé au départ, tandis que le versement mensuel est ce que vous ajoutez chaque mois.' },
      { q: 'Le rendement calculé est-il garanti ?', a: 'Non, c\'est une projection théorique basée sur un taux fixe. Les rendements réels peuvent varier.' },
      { q: 'Quand dois-je commencer à investir ?', a: 'Plus tôt vous commencez, mieux c\'est, car l\'intérêt composé a besoin de temps. Même de petites contributions croissent sur des décennies.' },
    ],
    loan: [
      { q: 'Qu\'est-ce que la mensualité (EMI) ?', a: 'C\'est le montant fixe que vous payez chaque mois pour rembourser un prêt, comprenant une part de capital et une part d\'intérêts.' },
      { q: 'Comment calculer ma mensualité de prêt ?', a: 'Entrez le montant du prêt, le taux d\'intérêt annuel et la durée, puis cliquez sur "Calculer le Prêt".' },
      { q: 'Cela fonctionne-t-il pour tous les types de prêts ?', a: 'Oui, pour les prêts personnels, auto, étudiants et commerciaux à taux fixe et mensualités égales.' },
      { q: 'Comment réduire les intérêts totaux ?', a: 'Choisissez une durée plus courte si vous pouvez assumer une mensualité plus élevée, ou comparez plusieurs offres.' },
      { q: 'Les frais et taxes sont-ils inclus ?', a: 'Non, cette calculatrice ne calcule que les intérêts. Ajoutez les frais supplémentaires manuellement.' },
    ],
    calories: [
      { q: 'Comment la calculatrice détermine-t-elle mes besoins caloriques ?', a: 'Elle utilise l\'équation Mifflin-St Jeor pour le métabolisme de base (BMR), puis le multiplie par un facteur d\'activité pour le TDEE.' },
      { q: 'Quelle est la différence entre BMR et TDEE ?', a: 'Le BMR est les calories brûlées au repos total, tandis que le TDEE est le BMR multiplié par votre facteur d\'activité.' },
      { q: 'Comment choisir le bon niveau d\'activité ?', a: 'Choisissez "sédentaire" sans exercice, "légèrement actif" pour 1-3 jours/semaine, "modérément actif" pour 3-5 jours, "très actif" pour 6-7 jours.' },
      { q: 'Que sont les macronutriments ?', a: 'Ce sont les protéines, glucides et lipides. La calculatrice montre combien de grammes de chaque vous sont nécessaires.' },
      { q: 'Dois-je suivre exactement les calories calculées ?', a: 'Utilisez-les comme guide. Surveillez vos progrès toutes les deux semaines et ajustez.' },
    ],
    geometry: [
      { q: 'Quelles formes puis-je calculer ?', a: 'La calculatrice supporte six formes : rectangle, triangle, cercle, trapèze, parallélogramme et carré.' },
      { q: 'Comment calculer l\'aire d\'un cercle ?', a: 'Sélectionnez "Cercle" et entrez le rayon. L\'aire est calculée avec π × rayon².' },
      { q: 'Puis-je calculer le périmètre aussi ?', a: 'Oui, la calculatrice affiche l\'aire et le périmètre pour chaque forme.' },
      { q: 'Comment calculer l\'aire d\'une pièce ?', a: 'Sélectionnez "Rectangle" et entrez la longueur et largeur en mètres. Multipliez l\'aire par le prix au mètre carré.' },
      { q: 'Quelle valeur de π utilise la calculatrice ?', a: 'La calculatrice utilise π ≈ 3.14159, précis pour toutes les applications pratiques.' },
    ],
  },
  de: {
    age: [
      { q: 'Wie berechne ich mein genaues Alter?', a: 'Geben Sie Ihr Geburtsdatum in das Feld "Geburtsdatum" ein, setzen Sie das Zieldatum und klicken Sie auf "Alter berechnen". Das Ergebnis zeigt Jahre, Monate und Tage.' },
      { q: 'Kann ich zwischen gregorianischen und hidschri Daten konvertieren?', a: 'Ja, verwenden Sie den "Hidschri ↔ Gregorianisch Konverter" unter der Rechnung. Wählen Sie die Richtung, geben Sie das Datum als YYYY-MM-DD ein und klicken Sie auf "Konvertieren".' },
      { q: 'Wie wird mein Sternzeichen bestimmt?', a: 'Ihr Sternzeichen wird automatisch durch Monat und Tag Ihres Geburtsdatums bestimmt, nicht durch das Jahr. Es bleibt lebenslang gleich.' },
      { q: 'Ist der Rechner für offizielle Zwecke genau genug?', a: 'Er ist für allgemeine Nutzung genau, aber für offizielle Dokumente empfehlen wir die Verifizierung mit einem genehmigten Kalender.' },
      { q: 'Was sind Schaltjahre und wie beeinflussen sie die Berechnung?', a: 'Schaltjahre fügen Februar alle vier Jahre einen Tag hinzu. Der Rechner berücksichtigt sie automatisch.' },
    ],
    gpa: [
      { q: 'Was ist der GPA?', a: 'Der GPA ist ein gewichteter Durchschnitt Ihrer Noten basierend auf den Credits jedes Kurses. Er wird auf einer 4.0-Skala berechnet.' },
      { q: 'Wie füge ich einen neuen Kurs hinzu?', a: 'Klicken Sie auf "Kurs hinzufügen" und geben Sie Kursname, Credits und Note ein. Der GPA aktualisiert sich automatisch.' },
      { q: 'Kann ich Semester- und Gesamt-GPA berechnen?', a: 'Ja, der Rechner zeigt Ihren Semester-GPA und Sie können Kurse früherer Semester hinzufügen für den Gesamt-GPA.' },
      { q: 'Was bedeuten Noten wie A+ und B-?', a: 'Jede Note hat einen numerischen Wert auf der 4.0-Skala, z.B. A+ = 4.0, B+ = 3.3, C = 2.0. Siehe die Notenskala-Tabelle.' },
      { q: 'Beeinflussen Kurse mit mehr Credits den GPA mehr?', a: 'Ja, Kurse mit mehr Credits haben ein höheres Gewicht, daher wirkt sich Ihre Note dort stärker aus.' },
    ],
    bmi: [
      { q: 'Was ist der BMI?', a: 'Der BMI ist ein Maß, das Ihr Gewicht relativ zu Ihrer Größe bewertet. Er wird in vier Kategorien eingeteilt: Untergewicht, Normalgewicht, Übergewicht und Adipositas.' },
      { q: 'Welches Einheitensystem soll ich verwenden?', a: 'Sie können metrisch (cm/kg) oder imperial (ft/lbs) verwenden. Beide geben dasselbe genaue Ergebnis.' },
      { q: 'Ist der BMI für Sportler geeignet?', a: 'Der BMI kann bei Sportlern wegen der Muskelmasse hoch sein. Konsultieren Sie einen Spezialisten für Körperfettmessung.' },
      { q: 'Was ist der Idealgewichtsbereich?', a: 'Er wird basierend auf Ihrer Größe mit gesunden BMI-Werten (18.5 bis 24.9) berechnet.' },
      { q: 'Wie oft sollte ich meinen BMI überprüfen?', a: 'Es wird empfohlen, den BMI alle paar Monate zu überprüfen statt sich auf tägliche Schwankungen zu konzentrieren.' },
    ],
    mortgage: [
      { q: 'Wie berechne ich meine monatliche Hypotheksrate?', a: 'Geben Sie Immobilienpreis, Anzahlung, Zinssatz und Laufzeit ein, dann klicken Sie auf "Hypothek berechnen".' },
      { q: 'Was ist ein Tilgungsplan?', a: 'Eine Tabelle, die zeigt, wie jede monatliche Rate zwischen Tilgung und Zinsen aufgeteilt wird und wie die Restschuld sinkt.' },
      { q: 'Wie beeinflusst die Anzahlung die monatliche Rate?', a: 'Eine höhere Anzahlung reduziert die Kreditsumme und senkt damit die monatliche Rate und die Gesamtzinsen.' },
      { q: 'Kann ich durch zusätzliche Zahlungen sparen?', a: 'Ja, eine zusätzliche Zahlung pro Jahr kann Jahre von Ihrer Hypothek streichen und Tausende sparen.' },
      { q: 'Was ist der Unterschied zwischen festem und variablem Zinssatz?', a: 'Ein fester Zinssatz bleibt gleich, ein variabler ändert sich mit den Marktbedingungen. Dieser Rechner verwendet einen festen Zinssatz.' },
    ],
    compound: [
      { q: 'Was ist Zinseszins?', a: 'Zinseszins bedeutet Erträge auf Ihr Kapital und auf angesammelte Zinsen, was zu exponentiellem Wachstum führt.' },
      { q: 'Wie verwende ich den Zinseszinsrechner?', a: 'Geben Sie Anfangsinvestition, monatlichen Beitrag, Zinssatz und Jahre ein, dann klicken Sie auf "Wachstum berechnen".' },
      { q: 'Was ist der Unterschied zwischen monatlichem Beitrag und Anfangsinvestition?', a: 'Die Anfangsinvestition ist der anfängliche Betrag, der monatliche Beitrag ist was Sie jeden Monat hinzufügen.' },
      { q: 'Ist die berechnete Rendite garantiert?', a: 'Nein, es ist eine theoretische Projektion. Tatsächliche Erträge können durch Marktschwankungen, Gebühren und Steuern abweichen.' },
      { q: 'Wann sollte ich anfangen zu investieren?', a: 'Je früher, desto besser, da Zinseszins Zeit braucht. Auch kleine Beiträge wachsen über Jahrzehnte erheblich.' },
    ],
    loan: [
      { q: 'Was ist eine monatliche Rate (EMI)?', a: 'Die monatliche Rate ist der feste Betrag, den Sie jeden Monat zur Rückzahlung eines Kredits zahlen, bestehend aus Tilgung und Zinsen.' },
      { q: 'Wie berechne ich meine monatliche Kreditrate?', a: 'Geben Sie Kreditsumme, Zinssatz und Laufzeit ein, dann klicken Sie auf "Kredit berechnen".' },
      { q: 'Funktioniert das für alle Kreditarten?', a: 'Ja, für persönliche, Auto-, Studien- und Geschäftskredite mit festem Zinssatz und gleichen monatlichen Raten.' },
      { q: 'Wie reduziere ich die Gesamtzinsen?', a: 'Wählen Sie eine kürzere Laufzeit, wenn Sie die höhere Rate verkraften können, oder vergleichen Sie mehrere Angebote.' },
      { q: 'Sind Gebühren und Steuern enthalten?', a: 'Nein, dieser Rechner berechnet nur Zinsen. Fügen Sie zusätzliche Gebühren manuell hinzu.' },
    ],
    calories: [
      { q: 'Wie bestimmt der Rechner meinen Kalorienbedarf?', a: 'Er verwendet die Mifflin-St Jeor-Gleichung für den Grundumsatz (BMR) und multipliziert mit einem Aktivitätsfaktor für den Gesamtenergiebedarf (TDEE).' },
      { q: 'Was ist der Unterschied zwischen BMR und TDEE?', a: 'BMR sind die Kalorien in völliger Ruhe, TDEE ist BMR multipliziert mit Ihrem Aktivitätsfaktor.' },
      { q: 'Wie wähle ich das richtige Aktivitätsniveau?', a: 'Wählen Sie "sitzend" ohne Sport, "leicht aktiv" für 1-3 Tage/Woche, "mäßig aktiv" für 3-5 Tage, "sehr aktiv" für 6-7 Tage.' },
      { q: 'Was sind Makronährstoffe?', a: 'Das sind Protein, Kohlenhydrate und Fette. Der Rechner zeigt, wie viele Gramm Sie täglich benötigen.' },
      { q: 'Sollte ich die Kalorien genau befolgen?', a: 'Verwenden Sie sie als Leitfaden. Überwachen Sie Ihren Fortschritt alle zwei Wochen und passen Sie an.' },
    ],
    geometry: [
      { q: 'Welche Formen kann ich berechnen?', a: 'Der Rechner unterstützt sechs Formen: Rechteck, Dreieck, Kreis, Trapez, Parallelogramm und Quadrat.' },
      { q: 'Wie berechne ich die Fläche eines Kreises?', a: 'Wählen Sie "Kreis" und geben Sie den Radius ein. Die Fläche wird mit π × Radius² berechnet.' },
      { q: 'Kann ich auch den Umfang berechnen?', a: 'Ja, der Rechner zeigt sowohl Fläche als auch Umfang für jede Form.' },
      { q: 'Wie berechne ich die Fläche eines Raumes?', a: 'Wählen Sie "Rechteck" und geben Sie Länge und Breite in Metern ein. Multiplizieren Sie die Fläche mit dem Preis pro Quadratmeter.' },
      { q: 'Welchen π-Wert verwendet der Rechner?', a: 'Der Rechner verwendet π ≈ 3.14159, genau genug für alle praktischen Anwendungen.' },
    ],
  },
};

export function getFAQs(lang: LanguageCode, calcId: CalculatorId): FAQItem[] {
  return faqs[lang]?.[calcId] ?? faqs.en[calcId];
}
