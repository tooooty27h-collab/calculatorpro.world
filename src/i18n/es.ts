import type { Translation } from './types';

const es: Translation = {
  nav: {
    brand: 'Calculator Pro',
    tagline: 'Calculadoras Avanzadas Multilingües',
  },
  hero: {
    title: 'Calculadoras Profesionales para Cada Necesidad',
    subtitle: 'Ocho calculadoras potentes y de precisión con soporte multilingüe completo. Calcule edad, promedio académico (GPA), IMC, pagos hipotecarios, interés compuesto, préstamos, calorías y geometría — todo en un solo lugar.',
    cta: 'Explorar Calculadoras',
  },
  languageSwitcher: {
    label: 'Idioma',
  },
  cookie: {
    message: 'Usamos cookies para mejorar su experiencia y servir anuncios personalizados de Google AdSense. Al hacer clic en "Aceptar todo", usted consiente el uso de cookies.',
    acceptAll: 'Aceptar Todo',
    decline: 'Solo Esenciales',
    privacyLink: 'Lea nuestra Política de Privacidad',
  },
  footer: {
    rights: 'Todos los derechos reservados.',
    description: 'Calculator Pro ofrece herramientas de cálculo gratuitas de nivel profesional con soporte multilingüe completo para usuarios de todo el mundo.',
    columns: { calculators: 'Calculadoras', pages: 'Páginas', legal: 'Legal' },
    links: {
      home: 'Inicio',
      about: 'Acerca de',
      privacy: 'Política de Privacidad',
      contact: 'Contacto',
      terms: 'Términos de Servicio',
      disclaimer: 'Aviso Legal',
      blog: 'Blog',
    },
  },
  pages: {
    blogTitle: 'Blog Educativo',
    blogSubtitle: 'Artículos detallados sobre matemáticas, finanzas, salud y herramientas de cálculo para mejorar sus conocimientos.',
    backToBlog: 'Volver al Blog',
    readMore: 'Leer Más',
    faqTitle: 'Preguntas Frecuentes',
    contactTitle: 'Contáctenos',
    contactSubtitle: 'Bienvenido a sus preguntas, sugerencias y comentarios. Complete el formulario y le responderemos lo antes posible.',
    lastUpdated: 'Última actualización',
  },
  calculators: {
    age: {
      name: 'Calculadora de Edad y Fechas',
      shortDesc: 'Calcule su edad exacta, convierta fechas hijri-gregorianas y descubra su signo zodiacal.',
      description: 'Calcule su edad exacta en años, meses y días. Convierta entre los calendarios hijri y gregoriano, descubra el día de la semana en que nació, los días hasta su próximo cumpleaños y su signo zodiacal.',
    },
    gpa: {
      name: 'Calculadora de Promedio Académico (GPA)',
      shortDesc: 'Registre cursos, créditos y calificaciones para calcular su promedio semestral y acumulado.',
      description: 'Un registro académico dinámico. Ingrese múltiples cursos, créditos y calificaciones en letras para calcular su promedio semestral y acumulado (GPA) en tiempo real.',
    },
    bmi: {
      name: 'Calculadora de IMC y Peso Ideal',
      shortDesc: 'Calcule su IMC con unidades métricas o imperiales y un indicador codificado por colores.',
      description: 'Admite unidades métricas (cm/kg) e imperiales (lbs/pulgadas) con un indicador visual codificado por colores. Muestra la clasificación del IMC y sugiere un rango de peso ideal.',
    },
    mortgage: {
      name: 'Calculadora de Hipoteca',
      shortDesc: 'Calcule pagos mensuales, intereses totales y consulte tablas de amortización.',
      description: 'Ingrese el precio de la propiedad, el pago inicial, la tasa de interés y el plazo del préstamo. Obtenga el pago mensual, los intereses totales y una tabla de amortización completa.',
    },
    compound: {
      name: 'Calculadora de Interés Compuesto',
      shortDesc: 'Proyecte el crecimiento de su patrimonio con una inversión inicial y aportaciones mensuales.',
      description: 'Ingrese la inversión inicial, las aportaciones mensuales, la tasa de interés anual y los años para proyectar el crecimiento de su patrimonio a lo largo del tiempo.',
    },
    loan: {
      name: 'Calculadora de Préstamos',
      shortDesc: 'Calculadora genérica de cuotas mensuales (EMI) con desglose total de pagos.',
      description: 'Una calculadora de cuotas mensuales versátil. Ingrese el monto del préstamo, la tasa de interés y el plazo para obtener su pago mensual y un desglose completo.',
    },
    calories: {
      name: 'Calculadora de Calorías y Macronutrientes',
      shortDesc: 'Calcule sus necesidades calóricas diarias según su nivel de actividad y metas de peso.',
      description: 'Determine sus necesidades calóricas diarias según su nivel de actividad y metas de peso, con un desglose de macronutrientes para proteínas, carbohidratos y grasas.',
    },
    geometry: {
      name: 'Calculadora de Área y Geometría',
      shortDesc: 'Calculadora rápida de área para las principales figuras geométricas.',
      description: 'Calcule el área y el perímetro de las principales figuras geométricas, incluidos rectángulos, triángulos, círculos, trapecios, paralelogramos y cuadrados.',
    },
  },
  age: {
    title: 'Calculadora de Edad y Fechas',
    birthDate: 'Fecha de Nacimiento',
    targetDate: 'Fecha Objetivo',
    calculate: 'Calcular Edad',
    results: {
      age: 'Su Edad',
      years: 'Años',
      months: 'Meses',
      days: 'Días',
      totalDays: 'Días Totales',
      totalWeeks: 'Semanas Totales',
      totalMonths: 'Meses Totales',
      birthWeekday: 'Día de Nacimiento',
      daysToBirthday: 'Días para el Próximo Cumpleaños',
      zodiacSign: 'Signo Zodiacal',
      zodiacSymbol: 'Símbolo',
    },
    hijriConverter: {
      title: 'Conversor Hijri ↔ Gregoriano',
      fromGregorian: 'Gregoriano → Hijri',
      fromHijri: 'Hijri → Gregoriano',
      gregorianDate: 'Fecha Gregoriana',
      hijriDate: 'Fecha Hijri',
      result: 'Resultado',
      convert: 'Convertir',
    },
    zodiacs: ['Capricornio', 'Acuario', 'Piscis', 'Aries', 'Tauro', 'Géminis', 'Cáncer', 'Leo', 'Virgo', 'Libra', 'Escorpio', 'Sagitario'],
    weekdays: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
  },
  gpa: {
    title: 'Calculadora de Promedio Académico (GPA)',
    courseName: 'Nombre del Curso',
    credits: 'Créditos',
    grade: 'Calificación',
    addCourse: 'Añadir Curso',
    removeCourse: 'Eliminar',
    semesterGPA: 'Promedio Semestral',
    cumulativeGPA: 'Promedio Acumulado',
    totalCredits: 'Créditos Totales',
    emptyState: 'Añada su primer curso para comenzar a calcular su promedio.',
    gradeScale: 'Escala de Calificaciones',
    grades: {
      'A+': 'A+ (4.0)',
      'A': 'A (4.0)',
      'A-': 'A- (3.7)',
      'B+': 'B+ (3.3)',
      'B': 'B (3.0)',
      'B-': 'B- (2.7)',
      'C+': 'C+ (2.3)',
      'C': 'C (2.0)',
      'C-': 'C- (1.7)',
      'D+': 'D+ (1.3)',
      'D': 'D (1.0)',
      'F': 'F (0.0)',
    },
  },
  bmi: {
    title: 'Calculadora de IMC y Peso Ideal',
    unitSystem: 'Sistema de Unidades',
    metric: 'Métrico (cm/kg)',
    imperial: 'Imperial (ft/lbs)',
    height: 'Altura',
    weight: 'Peso',
    feet: 'Pies',
    inches: 'Pulgadas',
    lbs: 'Libras',
    cm: 'cm',
    kg: 'kg',
    calculate: 'Calcular IMC',
    yourBMI: 'Su IMC',
    classification: 'Clasificación',
    idealWeight: 'Rango de Peso Ideal',
    classifications: {
      underweight: 'Bajo Peso',
      normal: 'Peso Normal',
      overweight: 'Sobrepeso',
      obese: 'Obesidad',
    },
  },
  mortgage: {
    title: 'Calculadora de Hipoteca',
    propertyPrice: 'Precio de la Propiedad',
    downPayment: 'Pago Inicial',
    interestRate: 'Tasa de Interés Anual (%)',
    loanTerm: 'Plazo del Préstamo',
    years: 'Años',
    calculate: 'Calcular Hipoteca',
    monthlyPayment: 'Pago Mensual',
    totalInterest: 'Intereses Totales Pagados',
    totalPaid: 'Monto Total Pagado',
    loanAmount: 'Monto del Préstamo',
    amortization: 'Tabla de Amortización',
    month: 'Mes',
    principal: 'Capital',
    interest: 'Interés',
    balance: 'Saldo Restante',
    payment: 'Pago',
  },
  compound: {
    title: 'Calculadora de Interés Compuesto',
    initialInvestment: 'Inversión Inicial',
    monthlyContribution: 'Aportación Mensual',
    annualRate: 'Tasa de Interés Anual (%)',
    years: 'Periodo de Inversión (Años)',
    calculate: 'Calcular Crecimiento',
    futureValue: 'Valor Futuro',
    totalContributions: 'Aportaciones Totales',
    totalInterest: 'Intereses Totales Ganados',
    growthChart: 'Proyección de Crecimiento',
    year: 'Año',
    balance: 'Saldo',
  },
  loan: {
    title: 'Calculadora de Préstamos',
    loanAmount: 'Monto del Préstamo',
    interestRate: 'Tasa de Interés Anual (%)',
    loanTerm: 'Plazo del Préstamo',
    months: 'Meses',
    years: 'Años',
    calculate: 'Calcular Préstamo',
    monthlyPayment: 'Pago Mensual (Cuota)',
    totalPayment: 'Pago Total',
    totalInterest: 'Intereses Totales',
    breakdown: 'Desglose de Pagos',
  },
  calories: {
    title: 'Calculadora de Calorías y Macronutrientes',
    gender: 'Género',
    male: 'Hombre',
    female: 'Mujer',
    age: 'Edad',
    weight: 'Peso (kg)',
    height: 'Altura (cm)',
    activityLevel: 'Nivel de Actividad',
    goal: 'Meta de Peso',
    calculate: 'Calcular Calorías',
    dailyCalories: 'Necesidades Calóricas Diarias',
    bmr: 'Tasa Metabólica Basal (TMB)',
    tdee: 'Gasto Energético Diario Total (TDEE)',
    protein: 'Proteínas',
    carbs: 'Carbohidratos',
    fats: 'Grasas',
    activityLevels: {
      sedentary: 'Sedentario (poco o ningún ejercicio)',
      light: 'Ligeramente Activo (1-3 días/semana)',
      moderate: 'Moderadamente Activo (3-5 días/semana)',
      active: 'Muy Activo (6-7 días/semana)',
      veryActive: 'Extra Activo (trabajo físico + ejercicio)',
    },
    goals: {
      lose: 'Bajar de Peso',
      maintain: 'Mantener Peso',
      gain: 'Subir de Peso',
    },
  },
  geometry: {
    title: 'Calculadora de Área y Geometría',
    selectShape: 'Seleccione una Figura',
    rectangle: 'Rectángulo',
    triangle: 'Triángulo',
    circle: 'Círculo',
    trapezoid: 'Trapecio',
    parallelogram: 'Paralelogramo',
    square: 'Cuadrado',
    calculate: 'Calcular',
    area: 'Área',
    perimeter: 'Perímetro',
    length: 'Longitud',
    width: 'Ancho',
    base: 'Base',
    height: 'Altura',
    radius: 'Radio',
    side: 'Lado',
    sideA: 'Lado A',
    sideB: 'Lado B',
  },
  seoGuides: {
    age: `## Calculadora de Edad y Fechas — Guía Completa

### ¿Qué es la Calculadora de Edad y Fechas?

La Calculadora de Edad y Fechas es una herramienta de precisión diseñada para calcular su edad exacta en años, meses y días desde su fecha de nacimiento hasta cualquier fecha objetivo. Más allá del simple cálculo de la edad, esta herramienta también convierte fechas entre los calendarios hijri (islámico lunar) y gregoriano (solar), identifica el día de la semana en que nació, cuenta los días restantes hasta su próximo cumpleaños y determina su signo zodiacal según su fecha de nacimiento. Es una utilidad todo en uno para cualquier persona que necesite información detallada sobre fechas y edad, ya sea para uso personal, profesional o administrativo.

### Por qué es importante

Conocer su edad exacta es útil para mucho más que celebrar cumpleaños. Es esencial para documentos legales, solicitudes de visa, cálculos de seguros, planificación de la jubilación y verificaciones de elegibilidad para diversos programas gubernamentales e institucionales. Muchos trámites requieren que indique su edad precisa en años, meses y días, y un error de un solo día puede retrasar todo un proceso. El conversor hijri-gregoriano es especialmente valioso para usuarios de países islámicos o para quienes trabajan con ambos sistemas de calendario, como profesionales de recursos humanos, gestores documentales y comunidades musulmanas en diáspora. Conocer su signo zodiacal es un interés cultural muy popular en muchas sociedades, mientras que saber el día de la semana en que nació añade un detalle personal curioso y divertido. Además, la función de cuenta regresiva hasta el próximo cumpleaños resulta práctica para planificar celebraciones, reservar locales con antelación o preparar regalos sin dejarse sorprender por la fecha.

### La fórmula matemática

El cálculo de la edad funciona comparando la fecha de nacimiento con la fecha objetivo paso a paso:

1. **Años** = Año objetivo − Año de nacimiento (reste 1 si el cumpleaños aún no ha ocurrido este año)
2. **Meses** = Meses restantes después de contabilizar los años completos
3. **Días** = Días restantes después de contabilizar los meses completos

Para los totales, se cuentan todos los días entre ambas fechas, incluidos los años bisiestos cuando proceda.

**Ejemplo resuelto:** Si su fecha de nacimiento es el 15 de marzo de 1995 y la fecha objetivo es el 10 de septiembre de 2026:
- Años: 2026 − 1995 = 31, pero el 15 de marzo ya ha pasado, así que los años completos = 31
- Meses: Del 15 de marzo al 10 de septiembre = 5 meses completos (abril, mayo, junio, julio, agosto)
- Días: Resto del 10 de septiembre − 15 de marzo = 26 días (después de contabilizar los meses)
- Días totales = 31 × 365 + días bisiestos ≈ 11.510 días

Para la conversión hijri, el calendario hijri es un calendario lunar con 354 o 355 días por año, aproximadamente once días menos que el calendario gregoriano. La conversión aproximada utiliza la relación: **1 año gregoriano ≈ 1,03069 años hijri**. Esta diferencia acumulativa significa que las fechas hijri se desplazan cada año respecto a las gregorianas, por lo que una herramienta de conversión precisa es indispensable.

### Consejos prácticos

- Siempre verifique dos veces la fecha de nacimiento ingresada — un solo día de diferencia puede cambiar los resultados del día de la semana y del signo zodiacal.
- Use el conversor hijri para festividades islámicas, observancias religiosas y documentos oficiales en países como Arabia Saudita, Egipto o Emiratos Árabes Unidos.
- La función de "días para el próximo cumpleaños" es ideal para planificar celebraciones, reservar restaurantes o seguir hitos personales.
- Su signo zodiacal se determina por el mes y día de nacimiento, no por el año — permanece igual toda su vida, así que solo necesita calcularlo una vez.
- Si trabaja con fechas históricas, recuerde que los calendarios no siempre estuvieron sincronizados; verifique el contexto histórico cuando sea relevante.`,
    gpa: `## Calculadora de Promedio Académico (GPA) — Guía Completa

### ¿Qué es la Calculadora de Promedio Académico?

La Calculadora de GPA (Promedio de Calificaciones, por sus siglas en inglés Grade Point Average) es una herramienta académica dinámica que permite a los estudiantes ingresar múltiples cursos, sus horas de crédito y calificaciones en letras para calcular tanto el promedio semestral como el acumulado en tiempo real. Admite la escala de calificación estándar de 4.0 utilizada por la mayoría de las universidades y colegios del mundo, incluyendo las variaciones con signos más y menos que refinan el valor de cada nota. La interfaz permite añadir y eliminar cursos libremente, de modo que puede ajustar su carga académica en cualquier momento y ver al instante cómo cada cambio afecta su promedio general.

### Por qué es importante

Su promedio académico es una de las métricas más importantes de su carrera estudiantil. Determina su situación académica, la elegibilidad para becas y ayudas financieras, las admisiones a programas de posgrado, oportunidades de intercambio universitario e incluso las oportunidades laborales en campos competitivos donde los empleadores solicitan el expediente académico. Llevar un seguimiento de su promedio durante el semestre le ayuda a entender cómo cada calificación impacta su desempeño general y le motiva a mantener o mejorar su posición antes de que sea demasiado tarde. Muchos estudiantes no se dan cuenta de que un solo curso con calificación baja puede arrastrar un promedio acumulado construido durante varios semestres, por lo que proyectar el impacto con antelación es una estrategia esencial para la planificación académica a largo plazo.

### La fórmula matemática

El GPA se calcula como un promedio ponderado de los puntos de calificación, donde el peso de cada curso es su número de créditos:

**GPA = Σ (Puntos de Calificación × Créditos) ÷ Σ Créditos**

Esto significa que un curso de 4 créditos tiene el doble de peso que uno de 2 créditos, por lo que su calificación afecta proporcionalmente más al promedio final.

**Ejemplo resuelto:** Suponga que tiene tres cursos:
- Matemáticas: 4 créditos, calificación A (4.0) → 4.0 × 4 = 16,0
- Inglés: 3 créditos, calificación B+ (3.3) → 3.3 × 3 = 9,9
- Historia: 3 créditos, calificación A− (3.7) → 3.7 × 3 = 11,1

Puntos de calificación totales = 16,0 + 9,9 + 11,1 = 37,0
Créditos totales = 4 + 3 + 3 = 10
GPA = 37,0 ÷ 10 = **3,70**

### Consejos prácticos

- Ingrese todos sus cursos al inicio del semestre para proyectar su promedio antes de los exámenes finales y saber qué nota mínima necesita en cada asignatura.
- Use la función de promedio acumulado incluyendo cursos de semestres anteriores para tener una visión completa de su trayectoria.
- Recuerde que los cursos con más créditos tienen un mayor impacto en su promedio — priorícelos al distribuir su tiempo de estudio.
- Verifique la escala de calificación específica de su institución, ya que algunas universidades usan las calificaciones con signo más/menos de forma diferente o aplican porcentajes distintos.
- Si está postulando a un posgrado en el extranjero, confirme si la escala de su institución se convierte directamente o si necesita una equivalencia oficial.`,
    bmi: `## Calculadora de IMC y Peso Ideal — Guía Completa

### ¿Qué es la Calculadora de IMC y Peso Ideal?

La Calculadora de IMC (Índice de Masa Corporal) y Peso Ideal es una herramienta de evaluación de salud que calcula su índice de masa corporal utilizando unidades métricas (centímetros y kilogramos) o imperiales (pies y libras). Proporciona un indicador visual codificado por colores que muestra su clasificación de IMC de un vistazo y sugiere un rango saludable de peso ideal basado en su altura. La herramienta está diseñada para ser accesible tanto para profesionales de la salud como para el público general, y permite alternar entre sistemas de unidades con un solo clic, lo que la hace útil para personas de cualquier país sin necesidad de conversiones manuales.

### Por qué es importante

El IMC es una herramienta de cribado ampliamente utilizada en todo el mundo para identificar si una persona tiene bajo peso, un peso saludable, sobrepeso u obesidad. Aunque no es una herramienta de diagnóstico definitiva, proporciona una instantánea rápida y útil de su peso en relación con su altura, y es el estándar que emplean organizaciones como la Organización Mundial de la Salud para clasificar el estado ponderal de las poblaciones. Mantener un IMC dentro del rango normal se asocia con un menor riesgo de enfermedades crónicas como cardiopatías, diabetes tipo 2, hipertensión arterial y ciertos tipos de cáncer. Conocer su rango de peso ideal le da una meta concreta y realista, en lugar de perseguir un número arbitrario que puede no ser saludable para su complexión corporal particular.

### La fórmula matemática

**Métrico:** IMC = Peso (kg) ÷ Altura (m)²

**Imperial:** IMC = 703 × Peso (lbs) ÷ Altura (pulgadas)²

La clasificación estándar de la OMS es:
- Bajo peso: IMC < 18,5
- Peso normal: IMC 18,5–24,9
- Sobrepeso: IMC 25,0–29,9
- Obesidad: IMC ≥ 30,0

**Ejemplo resuelto (métrico):** Si pesa 70 kg y mide 175 cm (1,75 m):
- IMC = 70 ÷ (1,75)² = 70 ÷ 3,0625 = **22,86**
- Clasificación: Peso Normal (18,5–24,9)

**Rango de peso ideal** para 1,75 m:
- Límite inferior: 18,5 × 3,0625 = 56,7 kg
- Límite superior: 24,9 × 3,0625 = 76,3 kg

### Consejos prácticos

- El IMC no distingue entre músculo y grasa — los atletas y culturistas pueden tener un IMC alto pero estar perfectamente sanos debido a su mayor masa muscular.
- Use el rango de peso ideal como guía, no como un objetivo estricto — la composición corporal importa más que un solo número en la báscula.
- Combine el IMC con la medición de la circunferencia de la cintura para una imagen de salud más completa, ya que la grasa abdominal conlleva mayores riesgos metabólicos.
- Si su IMC está fuera del rango normal, consulte a un profesional de la salud para obtener consejos personalizados antes de iniciar cualquier dieta o programa de ejercicio.
- Las personas mayores pueden tolerar un IMC ligeramente más alto sin los mismos riesgos asociados a edades más tempranas, por lo que el contexto individual siempre es relevante.`,
    mortgage: `## Calculadora de Hipoteca — Guía Completa

### ¿Qué es la Calculadora de Hipoteca?

La Calculadora de Hipoteca es una herramienta financiera que calcula su pago hipotecario mensual basado en el precio de la propiedad, el pago inicial, la tasa de interés anual y el plazo del préstamo. También calcula los intereses totales pagados durante la vida del préstamo y genera una tabla de amortización completa que muestra cómo se divide cada pago entre capital e intereses mes a mes. Esta tabla es especialmente reveladora, ya que permite ver cómo en los primeros años la mayor parte de cada pago se destina a intereses, mientras que el capital apenas se reduce, un fenómeno que sorprende a muchos compradores primerizos.

### Por qué es importante

Comprar una vivienda es una de las decisiones financieras más importantes que la mayoría de las personas tomará jamás, y suele implicar un compromiso de pago de décadas. Conocer su pago mensual con antelación le ayuda a presupuestar de forma eficaz, comparar ofertas de préstamos de diferentes bancos y determinar cuánta vivienda puede permitirse realmente sin comprometer su calidad de vida. La tabla de amortización revela cuántos intereses paga a lo largo del tiempo y cómo los pagos adicionales o anticipados pueden ahorrarle miles de dólares. Sin una calculadora como esta, es fácil subestimar el costo real de una hipoteca, ya que el precio de la propiedad es solo una parte del total que terminará pagando una vez sumados los intereses durante veinte o treinta años.

### La fórmula matemática

El pago mensual se calcula utilizando la fórmula estándar de amortización de préstamos:

**M = P × [r(1+r)^n] ÷ [(1+r)^n − 1]**

Donde:
- M = Pago mensual
- P = Monto del préstamo (precio de la propiedad − pago inicial)
- r = Tasa de interés mensual (tasa anual ÷ 12 ÷ 100)
- n = Número total de pagos (años × 12)

**Ejemplo resuelto:** Precio de la propiedad = $300.000, pago inicial = $60.000 (20%), tasa = 5%, plazo = 30 años:
- P = $240.000
- r = 0,05 ÷ 12 = 0,004167
- n = 360
- M = 240.000 × [0,004167 × (1,004167)^360] ÷ [(1,004167)^360 − 1]
- M ≈ **$1.288,37** por mes
- Total pagado = $1.288,37 × 360 = $463.813
- Intereses totales = $463.813 − $240.000 = **$223.813**

### Consejos prácticos

- Un pago inicial más grande reduce el monto del préstamo y puede eliminar la necesidad de seguro hipotecario privado (PMI), lo que reduce su pago mensual.
- Incluso pequeñas diferencias en la tasa de interés se componen significativamente a lo largo de 30 años — compare entre varios prestamistas y no se quede con la primera oferta.
- Hacer un pago adicional al año, o dividir su pago mensual en dos quincenas, puede reducir varios años de su hipoteca y ahorrar miles en intereses.
- Use la tabla de amortización para ver exactamente cuándo su patrimonio acumulado comienza a crecer de forma significativa, ya que los primeros años son mayoritariamente intereses.
- Considere los costos de cierre, impuestos y seguros al calcular cuánta vivienda puede permitirse, no solo el precio de la propiedad.`,
    compound: `## Calculadora de Interés Compuesto — Guía Completa

### ¿Qué es la Calculadora de Interés Compuesto?

La Calculadora de Interés Compuesto proyecta el valor futuro de una inversión basándose en un depósito inicial, aportaciones mensuales regulares, una tasa de interés anual y la duración de la inversión. Muestra cómo crece su patrimonio a lo largo del tiempo gracias al poder del interés compuesto — generando rendimientos no solo sobre el capital inicial, sino también sobre los intereses acumulados que se van reinvirtiendo periodo tras periodo. La calculadora presenta un gráfico de proyección de crecimiento que permite visualizar de forma intuitiva cómo el patrimonio se acelera con el paso de los años, un concepto que resulta mucho más impactante cuando se ve en forma de curva ascendente que cuando se describe solo con palabras.

### Por qué es importante

El interés compuesto suele llamarse la "octava maravilla del mundo" por su efecto dramático en el patrimonio a largo plazo. Entender cómo las aportaciones pequeñas y constantes crecen a lo largo de décadas es la base de la planificación de la jubilación, el ahorro universitario y de cualquier meta financiera a largo plazo. Esta calculadora hace visible y práctico ese crecimiento, permitiendo comparar escenarios con diferentes aportaciones, tasas de retorno y horizontes temporales. Muchas personas subestiman cuánto pueden acumular empezando temprano con cantidades modestas, y sobreestiman lo que pueden lograr empezando tarde con cantidades grandes. Visualizar la diferencia es el primer paso para tomar decisiones financieras informadas y realistas que se alineen con sus metas de vida.

### La fórmula matemática

El valor futuro de una inversión con aportaciones mensuales se calcula como:

**VF = P(1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) − 1) ÷ (r/n)]**

Donde:
- VF = Valor futuro
- P = Inversión inicial (capital)
- r = Tasa de interés anual (en decimal)
- n = Periodos de capitalización por año (12 para mensual)
- t = Número de años
- PMT = Aportación mensual

**Ejemplo resuelto:** Inversión inicial = $10.000, aportación mensual = $500, tasa = 7%, años = 20:
- P = 10.000, PMT = 500, r = 0,07, n = 12, t = 20
- VF = 10.000 × (1 + 0,07/12)^(12×20) + 500 × [((1 + 0,07/12)^(12×20) − 1) ÷ (0,07/12)]
- VF ≈ 10.000 × 3,970 + 500 × 254,33
- VF ≈ 39.700 + 127.165 = **$166.865**
- Aportaciones totales = 10.000 + (500 × 240) = $130.000
- Intereses totales ganados = $36.865

### Consejos prácticos

- Empiece temprano — cuanto antes comience, más tiempo tendrá el interés compuesto para actuar; diez años de diferencia pueden duplicar su resultado final.
- Incluso las aportaciones mensuales pequeñas se acumulan de forma espectacular a lo largo de 20 años o más, así que no espere a tener "suficiente" para empezar.
- Reinvierta los dividendos e intereses automáticamente para maximizar la capitalización y no caer en la tentación de retirar las ganancias.
- Use esta calculadora para comparar diferentes escenarios antes de comprometerse con un plan de inversión, variando la tasa de retorno y el plazo.
- Recuerde que la inflación reduce el poder adquisitivo del valor futuro, así que considere usar una tasa de retorno realista después de inflación para sus proyecciones.`,
    loan: `## Calculadora de Préstamos — Guía Completa

### ¿Qué es la Calculadora de Préstamos?

La Calculadora de Préstamos es una calculadora versátil de cuotas mensuales (EMI, por sus siglas en inglés Equated Monthly Installment) que calcula el pago mensual para cualquier tipo de préstamo — personal, de automóvil, estudiantil o empresarial — basándose en el monto del préstamo, la tasa de interés anual y el plazo del préstamo. Proporciona un desglose completo del pago total, los intereses totales y la proporción de cada pago que se destina al capital frente a los intereses. Esta información es fundamental para entender el costo real del préstamo más allá del monto nominal que se solicita, ya que los intereses pueden representar una porción sustancial del total pagado durante todo el plazo.

### Por qué es importante

Antes de solicitar cualquier préstamo, es esencial entender exactamente cuál será su obligación mensual y cuánto costará realmente el préstamo durante todo su plazo. Muchos prestatarios se centran únicamente en el monto que reciben y en la cuota mensual, sin calcular el costo total incluidos los intereses, y se sorprenden al descubrir que un préstamo de $20.000 puede costar $24.000 o más al final del plazo. Esta calculadora le ayuda a comparar ofertas de préstamos de diferentes entidades, decidir el plazo adecuado según su capacidad de pago y presupuestar el reembolso sin sorpresas. Le permite tomar decisiones de endeudamiento informadas y evitar comprometerse con cuotas que podrían volverse insostenibles si sus circunstancias financieras cambian.

### La fórmula matemática

La fórmula de la cuota mensual es la misma que la de la hipoteca:

**EMI = P × [r(1+r)^n] ÷ [(1+r)^n − 1]**

Donde:
- EMI = Cuota Mensual Equivalente
- P = Monto del préstamo (capital)
- r = Tasa de interés mensual (tasa anual ÷ 12 ÷ 100)
- n = Número total de cuotas mensuales

**Ejemplo resuelto:** Préstamo = $20.000, tasa = 8% anual, plazo = 5 años (60 meses):
- P = 20.000
- r = 0,08 ÷ 12 = 0,006667
- n = 60
- EMI = 20.000 × [0,006667 × (1,006667)^60] ÷ [(1,006667)^60 − 1]
- EMI ≈ **$405,53** por mes
- Pago total = $405,53 × 60 = $24.332
- Intereses totales = $24.332 − $20.000 = **$4.332**

### Consejos prácticos

- Los plazos de préstamo más cortos implican pagos mensuales más altos pero significativamente menos intereses totales; evalúe qué equilibrio le conviene.
- Compare las tasas de varios prestamistas — incluso una diferencia del 1% puede ahorrarle cientos de dólares a lo largo del préstamo.
- Tenga en cuenta cualquier comisión por apertura, seguro o comisión por cancelación anticipada que pueda no estar reflejado en la tasa de interés anunciada.
- Use esta calculadora para probar diferentes escenarios antes de visitar a un prestamista, de modo que llegue con una idea clara de lo que puede permitirse.
- Considere la posibilidad de realizar pagos anticipados cuando su situación financiera lo permita, ya que reducirán el capital y los intereses totales del préstamo.`,
    calories: `## Calculadora de Calorías y Macronutrientes — Guía Completa

### ¿Qué es la Calculadora de Calorías y Macronutrientes?

La Calculadora de Calorías y Macronutrientes determina sus necesidades calóricas diarias utilizando la ecuación de Mifflin-St Jeor para la Tasa Metabólica Basal (TMB) y aplica un multiplicador de actividad para estimar su Gasto Energético Diario Total (TDEE). Luego ajusta las calorías según su meta de peso — bajar, mantener o subir — y proporciona un desglose de macronutrientes para proteínas, carbohidratos y grasas. Esta herramienta es ideal tanto para deportistas que buscan optimizar su composición corporal como para personas que comienzan su camino hacia una alimentación más consciente y necesitan un punto de partida cuantitativo basado en su fisionomía y estilo de vida.

### Por qué es importante

Ya sea que su objetivo sea perder peso, mantenerlo o ganar masa muscular, entender sus necesidades calóricas diarias es la base de cualquier plan de nutrición eficaz. Consumir demasiadas o muy pocas calorías puede descarrilar su progreso y, en algunos casos, afectar su salud metabólica. El desglose de macronutrientes garantiza que obtenga el equilibrio adecuado de nutrientes para respaldar sus metas — proteínas para el mantenimiento y crecimiento muscular, carbohidratos para la energía y grasas para la salud hormonal y la absorción de vitaminas liposolubles. Sin estos cálculos, es fácil comer de forma intuitiva pero ineficaz, subestimando o sobreestimando la ingesta real y frustrándose al no ver resultados.

### La fórmula matemática

**TMB (Mifflin-St Jeor):**
- Hombres: TMB = 10 × peso(kg) + 6,25 × altura(cm) − 5 × edad + 5
- Mujeres: TMB = 10 × peso(kg) + 6,25 × altura(cm) − 5 × edad − 161

**TDEE = TMB × Multiplicador de Actividad:**
- Sedentario: 1,2
- Ligeramente activo: 1,375
- Moderadamente activo: 1,55
- Muy activo: 1,725
- Extra activo: 1,9

**Ajustes según la meta:** Bajar = TDEE − 500, Mantener = TDEE, Subir = TDEE + 500

**Ejemplo resuelto:** Un hombre de 30 años, 80 kg, 180 cm, moderadamente activo:
- TMB = 10 × 80 + 6,25 × 180 − 5 × 30 + 5 = 800 + 1125 − 150 + 5 = 1.780 kcal
- TDEE = 1.780 × 1,55 = **2.759 kcal**
- Para bajar de peso: 2.759 − 500 = 2.259 kcal/día
- Macronutrientes (40% carbohidratos, 30% proteínas, 30% grasas):
  - Proteínas: 2.259 × 0,30 ÷ 4 = 169 g
  - Carbohidratos: 2.259 × 0,40 ÷ 4 = 226 g
  - Grasas: 2.259 × 0,30 ÷ 9 = 75 g

### Consejos prácticos

- Registre su ingesta de alimentos durante al menos una semana con una app de seguimiento para ver cómo se compara con sus necesidades calculadas.
- Ajuste las calorías de forma gradual, en incrementos de 100 a 200 kcal — los cambios grandes y repentinos pueden ser insostenibles y provocar efecto rebote.
- La proteína es el macronutriente más saciante — priorícela si su objetivo es perder peso, ya que le ayudará a sentirse satisfecho con menos calorías.
- Recalcule sus necesidades cada pocos meses a medida que cambie su peso y nivel de actividad, ya que un cuerpo más ligero requiere menos energía.
- Las fórmulas son estimaciones; use los resultados como punto de partida y ajústelos según su progreso real durante varias semanas.`,
    geometry: `## Calculadora de Área y Geometría — Guía Completa

### ¿Qué es la Calculadora de Área y Geometría?

La Calculadora de Área y Geometría es una herramienta práctica que calcula rápidamente el área y el perímetro de seis figuras geométricas comunes: rectángulos, triángulos, círculos, trapecios, paralelogramos y cuadrados. Simplemente seleccione una figura, ingrese las dimensiones requeridas y obtenga resultados instantáneos y precisos. Es una utilidad versátil pensada para estudiantes, profesionales y aficionados al bricolaje que necesitan resultados fiables sin tener que recordar fórmulas de memoria o buscarlas cada vez que se enfrentan a un cálculo de superficie en su día a día.

### Por qué es importante

Los cálculos geométricos son esenciales en la construcción, el diseño de interiores, el paisajismo, la pintura, la instalación de suelos y innumerables proyectos de bricolaje y reforma. Ya sea que esté calculando cuánta pintura necesita para una pared, cuánto suelo comprar para una habitación, cuántos azulejos cubrirán una superficie circular o el área de un jardín triangular, esta calculadora ahorra tiempo y reduce los errores que podrían provocar desperdicio de materiales o excesos en el presupuesto. En proyectos profesionales, un error de cálculo de área puede traducirse en pedidos insuficientes de material que retrasan la obra, o en excedentes que inflan los costos sin necesidad. Tener una herramienta de cálculo a mano elimina ese riesgo y aporta confianza en cada estimación.

### Las fórmulas matemáticas

**Rectángulo:** Área = largo × ancho, Perímetro = 2 × (largo + ancho)
**Triángulo:** Área = ½ × base × altura, Perímetro = a + b + c
**Círculo:** Área = π × r², Perímetro (circunferencia) = 2 × π × r
**Trapecio:** Área = ½ × (a + b) × h
**Paralelogramo:** Área = base × altura
**Cuadrado:** Área = lado², Perímetro = 4 × lado

**Ejemplo resuelto (Rectángulo):** Una habitación mide 4,5 m × 3,2 m:
- Área = 4,5 × 3,2 = **14,4 m²**
- Perímetro = 2 × (4,5 + 3,2) = **15,4 m**
- Si el suelo cuesta $15/m², total = 14,4 × 15 = **$216**

**Ejemplo resuelto (Círculo):** Un jardín circular con radio de 3 m:
- Área = π × 3² = 3,14159 × 9 = **28,27 m²**
- Circunferencia = 2 × π × 3 = **18,85 m**

### Consejos prácticos

- Siempre mida dos veces antes de calcular — los pequeños errores de medición se acumulan y pueden causar grandes desviaciones en el resultado final.
- Añada un 10% extra de material para desperdicio al usar cálculos de área para compras de pintura, suelo o tela, ya que siempre hay recortes y mermas.
- Para figuras irregulares, divídalas en figuras más simples (rectángulos y triángulos) y calcule cada una por separado, luego sume los resultados.
- Recuerde que π ≈ 3,14159 para la verificación manual de los cálculos circulares, y que el diámetro es el doble del radio si solo dispone de esa medida.
- Conserve las unidades consistentes: si mide en metros, el área resultante estará en metros cuadrados; mezclar unidades es la causa más común de errores.`,
  },
};

export default es;
