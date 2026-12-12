import type { Translation } from './types';

const de: Translation = {
  nav: {
    brand: 'Calculator Pro',
    tagline: 'Erweiterte mehrsprachige Taschenrechner',
  },
  hero: {
    title: 'Professionelle Taschenrechner für jeden Bedarf',
    subtitle: 'Acht leistungsstarke, präzise Taschenrechner mit vollständiger Mehrsprachenunterstützung. Berechnen Sie Alter, GPA, BMI, Hypothek, Zinseszins, Kredite, Kalorien und Geometrie — alles an einem Ort.',
    cta: 'Taschenrechner erkunden',
  },
  languageSwitcher: {
    label: 'Sprache',
  },
  cookie: {
    message: 'Wir verwenden Cookies, um Ihre Erfahrung zu verbessern und personalisierte Google AdSense-Anzeigen zu schalten. Mit dem Klick auf „Alle akzeptieren" stimmen Sie unserer Verwendung von Cookies zu.',
    acceptAll: 'Alle Akzeptieren',
    decline: 'Nur Essentials',
    privacyLink: 'Lesen Sie unsere Datenschutzrichtlinie',
  },
  footer: {
    rights: 'Alle Rechte vorbehalten.',
    description: 'Calculator Pro bietet kostenlose, professionelle Berechnungswerkzeuge mit vollständiger Mehrsprachenunterstützung für Nutzer weltweit.',
    columns: { calculators: 'Rechner', pages: 'Seiten', legal: 'Rechtliches' },
    links: {
      home: 'Startseite',
      about: 'Über uns',
      privacy: 'Datenschutz',
      contact: 'Kontakt',
      terms: 'Nutzungsbedingungen',
      disclaimer: 'Haftungsausschluss',
      blog: 'Blog',
    },
  },
  pages: {
    blogTitle: 'Bildungsblog',
    blogSubtitle: 'Ausführliche Artikel über Mathematik, Finanzen, Gesundheit und Rechenwerkzeuge.',
    backToBlog: 'Zurück zum Blog',
    readMore: 'Mehr lesen',
    faqTitle: 'Häufig gestellte Fragen',
    contactTitle: 'Kontakt',
    contactSubtitle: 'Wir begrüßen Ihre Fragen, Vorschläge und Kommentare. Füllen Sie das Formular aus und wir antworten schnellstmöglich.',
    lastUpdated: 'Zuletzt aktualisiert',
  },
  calculators: {
    age: {
      name: 'Alter- & Datumsrechner',
      shortDesc: 'Genaues Alter berechnen, Hidschri-Gregorianisch konvertieren, Sternzeichen finden.',
      description: 'Berechnen Sie Ihr genaues Alter in Jahren, Monaten und Tagen. Konvertieren Sie zwischen Hidschri- und Gregorianischen Kalendern, entdecken Sie Ihren Geburtstag der Woche, Tage bis zum nächsten Geburtstag und Ihr Sternzeichen.',
    },
    gpa: {
      name: 'GPA-Rechner',
      shortDesc: 'Kurse, Credits und Noten verfolgen, um Semester- und Gesamt-GPA zu berechnen.',
      description: 'Ein dynamisches akademisches Werkzeug. Geben Sie mehrere Kurse, Credits und Buchstabennoten ein, um Ihren Semester- und Gesamt-GPA in Echtzeit zu berechnen.',
    },
    bmi: {
      name: 'BMI- & Idealgewichtrechner',
      shortDesc: 'BMI mit metrischen oder imperialen Einheiten und farbcodierter Skala berechnen.',
      description: 'Unterstützt metrische (cm/kg) und imperiale (ft/lbs) Einheiten mit einer visuellen farbcodierten Skala. Zeigt BMI-Klassifizierung und einen Idealgewichtsbereich an.',
    },
    mortgage: {
      name: 'Hypothekenrechner',
      shortDesc: 'Monatliche Raten, Gesamtzinsen und Tilgungspläne berechnen.',
      description: 'Geben Sie Immobilienpreis, Anzahlung, Zinssatz und Laufzeit ein. Erhalten Sie monatliche Rate, Gesamtzinsen und einen vollständigen Tilgungsplan.',
    },
    compound: {
      name: 'Zinseszinsrechner',
      shortDesc: 'Vermögenswachstum mit Anfangsinvestition und monatlichen Beiträgen projizieren.',
      description: 'Geben Sie Anfangsinvestition, monatliche Beiträge, jährlichen Zinssatz und Jahre ein, um Ihren zukünftigen Vermögenswachstum zu projizieren.',
    },
    loan: {
      name: 'Kreditrechner',
      shortDesc: 'Universeller Ratenrechner mit vollständiger Zahlungsaufschlüsselung.',
      description: 'Ein vielseitiger Ratenrechner. Geben Sie Kreditsumme, Zinssatz und Laufzeit ein, um Ihre monatliche Rate und eine vollständige Aufschlüsselung zu erhalten.',
    },
    calories: {
      name: 'Kalorien- & Makrorechner',
      shortDesc: 'Täglichen Kalorienbedarf basierend auf Aktivität und Zielen berechnen.',
      description: 'Bestimmen Sie Ihren täglichen Kalorienbedarf basierend auf Aktivitätsniveau und Gewichtszielen, mit einer Makro-Aufschlüsselung für Protein, Kohlenhydrate und Fette.',
    },
    geometry: {
      name: 'Flächen- & Geometrierechner',
      shortDesc: 'Schneller Flächenrechner für wichtige geometrische Formen.',
      description: 'Berechnen Sie Fläche und Umfang wichtiger geometrischer Formen, einschließlich Rechtecke, Dreiecke, Kreise, Trapeze, Parallelogramme und Quadrate.',
    },
  },
  age: {
    title: 'Alter- & Datumsrechner',
    birthDate: 'Geburtsdatum',
    targetDate: 'Zieldatum',
    calculate: 'Alter berechnen',
    results: {
      age: 'Ihr Alter',
      years: 'Jahre',
      months: 'Monate',
      days: 'Tage',
      totalDays: 'Gesamttage',
      totalWeeks: 'Gesamtwochen',
      totalMonths: 'Gesamtmonate',
      birthWeekday: 'Geburtstag',
      daysToBirthday: 'Tage bis zum nächsten Geburtstag',
      zodiacSign: 'Sternzeichen',
      zodiacSymbol: 'Symbol',
    },
    hijriConverter: {
      title: 'Hidschri ↔ Gregorianisch Konverter',
      fromGregorian: 'Gregorianisch → Hidschri',
      fromHijri: 'Hidschri → Gregorianisch',
      gregorianDate: 'Gregorianisches Datum',
      hijriDate: 'Hidschri-Datum',
      result: 'Ergebnis',
      convert: 'Konvertieren',
    },
    zodiacs: ['Steinbock', 'Wassermann', 'Fische', 'Widder', 'Stier', 'Zwillinge', 'Krebs', 'Löwe', 'Jungfrau', 'Waage', 'Skorpion', 'Schütze'],
    weekdays: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
  },
  gpa: {
    title: 'GPA-Rechner',
    courseName: 'Kursname',
    credits: 'Credits',
    grade: 'Note',
    addCourse: 'Kurs hinzufügen',
    removeCourse: 'Entfernen',
    semesterGPA: 'Semester-GPA',
    cumulativeGPA: 'Gesamt-GPA',
    totalCredits: 'Gesamtcredits',
    emptyState: 'Fügen Sie Ihren ersten Kurs hinzu, um die GPA-Berechnung zu starten.',
    gradeScale: 'Notenskala',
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
    title: 'BMI- & Idealgewichtrechner',
    unitSystem: 'Einheitensystem',
    metric: 'Metrisch (cm/kg)',
    imperial: 'Imperial (ft/lbs)',
    height: 'Größe',
    weight: 'Gewicht',
    feet: 'Fuß',
    inches: 'Zoll',
    lbs: 'Pfund',
    cm: 'cm',
    kg: 'kg',
    calculate: 'BMI berechnen',
    yourBMI: 'Ihr BMI',
    classification: 'Klassifizierung',
    idealWeight: 'Idealgewichtsbereich',
    classifications: {
      underweight: 'Untergewicht',
      normal: 'Normalgewicht',
      overweight: 'Übergewicht',
      obese: 'Adipositas',
    },
  },
  mortgage: {
    title: 'Hypothekenrechner',
    propertyPrice: 'Immobilienpreis',
    downPayment: 'Anzahlung',
    interestRate: 'Jährlicher Zinssatz (%)',
    loanTerm: 'Kreditlaufzeit',
    years: 'Jahre',
    calculate: 'Hypothek berechnen',
    monthlyPayment: 'Monatliche Rate',
    totalInterest: 'Gesamtzinsen gezahlt',
    totalPaid: 'Gesamtbetrag gezahlt',
    loanAmount: 'Kreditsumme',
    amortization: 'Tilgungsplan',
    month: 'Monat',
    principal: 'Tilgung',
    interest: 'Zinsen',
    balance: 'Restschuld',
    payment: 'Zahlung',
  },
  compound: {
    title: 'Zinseszinsrechner',
    initialInvestment: 'Anfangsinvestition',
    monthlyContribution: 'Monatlicher Beitrag',
    annualRate: 'Jährlicher Zinssatz (%)',
    years: 'Anlagedauer (Jahre)',
    calculate: 'Wachstum berechnen',
    futureValue: 'Zukunftswert',
    totalContributions: 'Gesamtbeiträge',
    totalInterest: 'Gesamtzinsen verdient',
    growthChart: 'Wachstumsprojektion',
    year: 'Jahr',
    balance: 'Guthaben',
  },
  loan: {
    title: 'Kreditrechner',
    loanAmount: 'Kreditsumme',
    interestRate: 'Jährlicher Zinssatz (%)',
    loanTerm: 'Kreditlaufzeit',
    months: 'Monate',
    years: 'Jahre',
    calculate: 'Kredit berechnen',
    monthlyPayment: 'Monatliche Rate (EMI)',
    totalPayment: 'Gesamtzahlung',
    totalInterest: 'Gesamtzinsen',
    breakdown: 'Zahlungsaufschlüsselung',
  },
  calories: {
    title: 'Kalorien- & Makrorechner',
    gender: 'Geschlecht',
    male: 'Männlich',
    female: 'Weiblich',
    age: 'Alter',
    weight: 'Gewicht (kg)',
    height: 'Größe (cm)',
    activityLevel: 'Aktivitätsniveau',
    goal: 'Gewichtsziel',
    calculate: 'Kalorien berechnen',
    dailyCalories: 'Täglicher Kalorienbedarf',
    bmr: 'Grundumsatz (BMR)',
    tdee: 'Gesamtenergiebedarf (TDEE)',
    protein: 'Protein',
    carbs: 'Kohlenhydrate',
    fats: 'Fette',
    activityLevels: {
      sedentary: 'Sitzend (keine oder wenig Bewegung)',
      light: 'Leicht aktiv (1-3 Tage/Woche)',
      moderate: 'Mäßig aktiv (3-5 Tage/Woche)',
      active: 'Sehr aktiv (6-7 Tage/Woche)',
      veryActive: 'Extra aktiv (körperliche Arbeit + Sport)',
    },
    goals: {
      lose: 'Abnehmen',
      maintain: 'Gewicht halten',
      gain: 'Zunehmen',
    },
  },
  geometry: {
    title: 'Flächen- & Geometrierechner',
    selectShape: 'Form auswählen',
    rectangle: 'Rechteck',
    triangle: 'Dreieck',
    circle: 'Kreis',
    trapezoid: 'Trapez',
    parallelogram: 'Parallelogramm',
    square: 'Quadrat',
    calculate: 'Berechnen',
    area: 'Fläche',
    perimeter: 'Umfang',
    length: 'Länge',
    width: 'Breite',
    base: 'Basis',
    height: 'Höhe',
    radius: 'Radius',
    side: 'Seite',
    sideA: 'Seite A',
    sideB: 'Seite B',
  },
  seoGuides: {
    age: `## Alter- & Datumsrechner — Vollständiger Leitfaden

### Was ist der Alter- & Datumsrechner?

Der Alter- & Datumsrechner ist ein Präzisionswerkzeug, das Ihr genaues Alter in Jahren, Monaten und Tagen vom Geburtsdatum bis zu einem beliebigen Zieldatum berechnet. Über die einfache Altersberechnung hinaus konvertiert dieses Tool auch Daten zwischen dem Hidschri- (islamischer Mondkalender) und dem Gregorianischen (Sonnenkalender) Kalender, ermittelt den Wochentag Ihrer Geburt, zählt die verbleibenden Tage bis zu Ihrem nächsten Geburtstag und bestimmt Ihr Sternzeichen basierend auf Ihrem Geburtsdatum.

### Warum es wichtig ist

Ihr genaues Alter zu kennen, ist für weit mehr nützlich als Geburtstagsfeiern. Es ist unerlässlich für rechtliche Dokumente, Visaanträge, Versicherungsrechnungen, Rentenplanung und Berechtigungsprüfungen für verschiedene Programme. Der Hidschri-Gregorianisch-Konverter ist besonders wertvoll für Nutzer in islamischen Ländern oder für diejenigen, die mit beiden Kalendersystemen arbeiten. Das Verständnis Ihres Sternzeichens ist ein beliebtes kulturelles Interesse, während der Wochentag Ihrer Geburt ein lustiges persönliches Detail ist.

### Die mathematische Formel

Die Altersberechnung funktioniert durch Vergleich des Geburtsdatums mit dem Zieldatum:

1. **Jahre** = Zieljahr − Geburtsjahr (1 abziehen, wenn der Geburtstag in diesem Jahr noch nicht stattgefunden hat)
2. **Monate** = Verbleibende Monate nach Abzug voller Jahre
3. **Tage** = Verbleibende Tage nach Abzug voller Monate

**Rechenbeispiel:** Wenn Ihr Geburtsdatum der 15. März 1995 ist und das Zieldatum der 10. September 2026:
- Jahre: 2026 − 1995 = 31, der 15. März ist bereits vergangen, also volle Jahre = 31
- Monate: Vom 15. März bis 10. September = 5 volle Monate (April, Mai, Juni, Juli, August)
- Tage: Rest vom 10. September − 15. März = 26 Tage (nach Abzug der Monate)
- Gesamttage = 31 × 365 + Schalttage ≈ 11.510 Tage

Für die Hidschri-Konvertierung: Der Hidschri-Kalender ist ein Mondkalender mit 354 oder 355 Tagen pro Jahr. Die ungefähre Konvertierung verwendet das Verhältnis: **1 gregorianisches Jahr ≈ 1,03069 Hidschri-Jahre**.

### Praktische Tipps

- Überprüfen Sie immer Ihre Geburtsdatumseingabe — ein einziger Tag Abweichung kann Wochentag- und Sternzeichenergebnisse verändern.
- Verwenden Sie den Hidschri-Konverter für islamische Feiertage, religiöse Anlässe und offizielle Dokumente in Ländern wie Saudi-Arabien.
- Die Funktion „Tage bis zum nächsten Geburtstag" ist großartig für die Planung von Feiern oder das Verfolgen von Meilensteinen.
- Ihr Sternzeichen wird durch Monat und Tag der Geburt bestimmt, nicht durch das Jahr — es bleibt Ihr ganzes Leben lang gleich.`,
    gpa: `## GPA-Rechner — Vollständiger Leitfaden

### Was ist der GPA-Rechner?

Der GPA-Rechner (Grade Point Average) ist ein dynamisches akademisches Werkzeug, das es Studenten ermöglicht, mehrere Kurse, deren Credit-Stunden und Buchstabennoten einzugeben, um sowohl den Semester-GPA als auch den Gesamt-GPA in Echtzeit zu berechnen. Er unterstützt die Standard-4.0-Notenskala, die von den meisten Universitäten und Hochschulen weltweit verwendet wird.

### Warum er wichtig ist

Ihr GPA ist eine der wichtigsten Kennzahlen in Ihrer akademischen Laufbahn. Er bestimmt Ihren akademischen Stand, Ihre Stipendienberechtigung, Zulassungen zu Graduiertenschulen und sogar Ihre Jobaussichten in wettbewerbsfähigen Bereichen. Die Verfolgung Ihres GPA während des Semesters hilft Ihnen zu verstehen, wie jede Note Ihre Gesamtleistung beeinflusst, und motiviert Sie, Ihren Stand zu halten oder zu verbessern.

### Die mathematische Formel

Der GPA wird als gewichteter Durchschnitt der Notenpunkte berechnet:

**GPA = Σ (Notenpunkte × Credits) ÷ Σ Credits**

**Rechenbeispiel:** Angenommen, Sie haben drei Kurse:
- Mathematik: 4 Credits, Note A (4.0) → 4.0 × 4 = 16,0
- Englisch: 3 Credits, Note B+ (3.3) → 3.3 × 3 = 9,9
- Geschichte: 3 Credits, Note A− (3.7) → 3.7 × 3 = 11,1

Gesamtnotenpunkte = 16,0 + 9,9 + 11,1 = 37,0
Gesamtcredits = 4 + 3 + 3 = 10
GPA = 37,0 ÷ 10 = **3,70**

### Praktische Tipps

- Geben Sie zu Semesterbeginn alle Ihre Kurse ein, um Ihren GPA vor den Prüfungen zu projizieren.
- Nutzen Sie die Gesamt-GPA-Funktion, indem Sie Kurse aus vorherigen Semestern einbeziehen.
- Denken Sie daran, dass Kurse mit höheren Credits einen größeren Einfluss auf Ihren GPA haben — priorisieren Sie diese.
- Überprüfen Sie die spezifische Notenskala Ihrer Institution, da einige Plus/Minus-Noten unterschiedlich verwenden.`,
    bmi: `## BMI- & Idealgewichtrechner — Vollständiger Leitfaden

### Was ist der BMI- & Idealgewichtrechner?

Der BMI- (Body-Mass-Index) & Idealgewichtrechner ist ein Gesundheitsbewertungstool, das Ihren Body-Mass-Index entweder mit metrischen (Zentimeter/Kilogramm) oder imperialen (Fuß/Pfund) Einheiten berechnet. Er bietet eine farbcodierte visuelle Skala, die Ihre BMI-Klassifizierung zeigt, und schlägt einen gesunden Idealgewichtsbereich basierend auf Ihrer Körpergröße vor.

### Warum er wichtig ist

Der BMI ist ein weit verbreitetes Screening-Tool, um festzustellen, ob eine Person untergewichtig, normalgewichtig, übergewichtig oder adipös ist. Obwohl es sich nicht um ein diagnostisches Werkzeug handelt, liefert es einen schnellen und nützlichen Überblick über Ihr Gewicht im Verhältnis zu Ihrer Größe. Ein gesunder BMI ist mit einem verringerten Risiko für chronische Erkrankungen wie Herzkrankheiten, Typ-2-Diabetes und Bluthochdruck verbunden.

### Die mathematische Formel

**Metrisch:** BMI = Gewicht (kg) ÷ Größe (m)²

**Imperial:** BMI = 703 × Gewicht (lbs) ÷ Größe (Zoll)²

**Rechenbeispiel (Metrisch):** Wenn Sie 70 kg wiegen und 175 cm (1,75 m) groß sind:
- BMI = 70 ÷ (1,75)² = 70 ÷ 3,0625 = **22,86**
- Klassifizierung: Normalgewicht (18,5–24,9)

**Idealgewichtsbereich** für 1,75 m:
- Untergrenze: 18,5 × 3,0625 = 56,7 kg
- Obergrenze: 24,9 × 3,0625 = 76,3 kg

### Praktische Tipps

- Der BMI unterscheidet nicht zwischen Muskel- und Fettmasse — Athleten können einen hohen BMI haben, aber völlig gesund sein.
- Verwenden Sie den Idealgewichtsbereich als Leitfaden, nicht als starres Ziel — die Körperzusammensetzung ist wichtiger als eine einzelne Zahl.
- Kombinieren Sie den BMI mit dem Bauchumfang für ein vollständigeres Gesundheitsbild.
- Wenn Ihr BMI außerhalb des Normalbereichs liegt, konsultieren Sie einen Arzt für personalisierte Beratung.`,
    mortgage: `## Hypothekenrechner — Vollständiger Leitfaden

### Was ist der Hypothekenrechner?

Der Hypothekenrechner ist ein Finanzwerkzeug, das Ihre monatliche Hypothekenrate basierend auf dem Immobilienpreis, der Anzahlung, dem jährlichen Zinssatz und der Kreditlaufzeit berechnet. Er berechnet auch die über die Laufzeit des Kredits gezahlten Gesamtzinsen und erstellt einen vollständigen Tilgungsplan, der zeigt, wie jede Zahlung zwischen Tilgung und Zinsen aufgeteilt wird.

### Warum er wichtig ist

Der Kauf eines Hauses ist eine der größten finanziellen Entscheidungen, die die meisten Menschen jemals treffen werden. Das Verständnis Ihrer monatlichen Rate hilft Ihnen, effektiv zu budgetieren, Kreditangebote zu vergleichen und zu bestimmen, wie viel Haus Sie sich leisten können. Der Tilgungsplan zeigt, wie viel Zinsen Sie im Laufe der Zeit zahlen und wie zusätzliche Zahlungen Tausende sparen können.

### Die mathematische Formel

Die monatliche Rate wird mit der Standard-Tilgungsformel berechnet:

**M = P × [r(1+r)^n] ÷ [(1+r)^n − 1]**

Dabei ist:
- M = Monatliche Rate
- P = Kreditsumme (Immobilienpreis − Anzahlung)
- r = Monatlicher Zinssatz (jährlicher Satz ÷ 12 ÷ 100)
- n = Gesamtzahl der Zahlungen (Jahre × 12)

**Rechenbeispiel:** Immobilienpreis = 300.000 €, Anzahlung = 60.000 € (20 %), Satz = 5 %, Laufzeit = 30 Jahre:
- P = 240.000 €
- r = 0,05 ÷ 12 = 0,004167
- n = 360
- M = 240.000 × [0,004167 × (1,004167)^360] ÷ [(1,004167)^360 − 1]
- M ≈ **1.288,37 €** pro Monat
- Gesamt gezahlt = 1.288,37 × 360 = 463.813 €
- Gesamtzinsen = 463.813 − 240.000 = **223.813 €**

### Praktische Tipps

- Eine höhere Anzahlung reduziert Ihre Kreditsumme und kann eine private Hypothekenversicherung (PMI) überflüssig machen.
- Selbst kleine Zinssatzunterschiede summieren sich über 30 Jahre erheblich — vergleichen Sie Angebote.
- Eine zusätzliche Zahlung pro Jahr kann Jahre von Ihrer Hypothek abziehen.
- Verwenden Sie den Tilgungsplan, um genau zu sehen, wann Ihr Eigenkapital nennenswert wächst.`,
    compound: `## Zinseszinsrechner — Vollständiger Leitfaden

### Was ist der Zinseszinsrechner?

Der Zinseszinsrechner projiziert den Zukunftswert einer Investition basierend auf einer Ersteinlage, regelmäßigen monatlichen Beiträgen, einem jährlichen Zinssatz und der Anlagedauer. Er zeigt, wie Ihr Vermögen im Laufe der Zeit durch die Kraft des Zinseszinses wächst — Sie verdienen Renditen nicht nur auf Ihr Kapital, sondern auch auf die angesammelten Zinsen.

### Warum er wichtig ist

Der Zinseszins wird oft als „das achte Weltwunder" bezeichnet, wegen seiner dramatischen Wirkung auf langfristiges Vermögen. Zu verstehen, wie kleine, konsistente Beiträge über Jahrzehnte wachsen, ist die Grundlage der Rentenplanung, des College-Sparens und jedes langfristigen Finanzziels. Dieser Rechner macht dieses Wachstum sichtbar und handlungsorientiert.

### Die mathematische Formel

Der Zukunftswert einer Investition mit monatlichen Beiträgen wird berechnet als:

**ZW = P(1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) − 1) ÷ (r/n)]**

Dabei ist:
- ZW = Zukunftswert
- P = Anfangsinvestition (Kapital)
- r = Jährlicher Zinssatz (als Dezimalzahl)
- n = Zinsperioden pro Jahr (12 für monatlich)
- t = Anzahl der Jahre
- PMT = Monatlicher Beitrag

**Rechenbeispiel:** Anfangsinvestition = 10.000 €, monatlicher Beitrag = 500 €, Satz = 7 %, Jahre = 20:
- P = 10.000, PMT = 500, r = 0,07, n = 12, t = 20
- ZW = 10.000 × (1 + 0,07/12)^(12×20) + 500 × [((1 + 0,07/12)^(12×20) − 1) ÷ (0,07/12)]
- ZW ≈ 10.000 × 3,970 + 500 × 254,33
- ZW ≈ 39.700 + 127.165 = **166.865 €**
- Gesamtbeiträge = 10.000 + (500 × 240) = 130.000 €
- Gesamtzinsen verdient = 36.865 €

### Praktische Tipps

- Beginnen Sie früh — je früher Sie anfangen, desto mehr Zeit hat der Zinseszins zu wirken.
- Selbst kleine monatliche Beiträge summieren sich über 20+ Jahre dramatisch.
- Reinvestieren Sie Dividenden und Zinsen, um den Zinseszinseffekt zu maximieren.
- Verwenden Sie diesen Rechner, um verschiedene Szenarien zu vergleichen, bevor Sie sich für einen Investitionsplan entscheiden.`,
    loan: `## Kreditrechner — Vollständiger Leitfaden

### Was ist der Kreditrechner?

Der Kreditrechner ist ein vielseitiger EMI-Rechner (Equated Monthly Installment), der die monatliche Rate für jede Art von Kredit — privat, auto, studentisch oder geschäftlich — basierend auf der Kreditsumme, dem jährlichen Zinssatz und der Kreditlaufzeit berechnet. Er bietet eine vollständige Aufschlüsselung der Gesamtzahlung, der Gesamtzinsen und des Anteils jeder Zahlung, der auf Tilgung bzw. Zinsen entfällt.

### Warum er wichtig ist

Bevor Sie einen Kredit aufnehmen, ist es wichtig zu verstehen, wie hoch Ihre monatliche Verpflichtung sein wird und wie viel der Kredit über seine gesamte Laufzeit wirklich kostet. Dieser Rechner hilft Ihnen, Kreditangebote zu vergleichen, die richtige Laufzeit zu wählen und für die Rückzahlung zu budgetieren, ohne Überraschungen. Er ermöglicht Ihnen, fundierte Kreditentscheidungen zu treffen.

### Die mathematische Formel

Die EMI-Formel ist dieselbe wie die Hypothekenformel:

**EMI = P × [r(1+r)^n] ÷ [(1+r)^n − 1]**

Dabei ist:
- EMI = Gleichbleibende monatliche Rate
- P = Kreditsumme (Kapital)
- r = Monatlicher Zinssatz (jährlicher Satz ÷ 12 ÷ 100)
- n = Gesamtzahl der monatlichen Raten

**Rechenbeispiel:** Kredit = 20.000 €, Satz = 8 % pro Jahr, Laufzeit = 5 Jahre (60 Monate):
- P = 20.000
- r = 0,08 ÷ 12 = 0,006667
- n = 60
- EMI = 20.000 × [0,006667 × (1,006667)^60] ÷ [(1,006667)^60 − 1]
- EMI ≈ **405,53 €** pro Monat
- Gesamtzahlung = 405,53 × 60 = 24.332 €
- Gesamtzinsen = 24.332 − 20.000 = **4.332 €**

### Praktische Tipps

- Kürzere Kreditlaufzeiten bedeuten höhere monatliche Raten, aber deutlich weniger Gesamtzinsen.
- Vergleichen Sie Zinssätze von mehreren Kreditgebern — selbst 1 % Unterschied kann Hunderte sparen.
- Berücksichtigen Sie eventuelle Gebühren oder Versicherungen, die im Zinssatz möglicherweise nicht enthalten sind.
- Verwenden Sie diesen Rechner, um verschiedene Szenarien zu testen, bevor Sie einen Kreditgeber aufsuchen.`,
    calories: `## Kalorien- & Makrorechner — Vollständiger Leitfaden

### Was ist der Kalorien- & Makrorechner?

Der Kalorien- & Makrorechner bestimmt Ihren täglichen Kalorienbedarf mit der Mifflin-St-Jeor-Gleichung für den Grundumsatz (BMR) und wendet einen Aktivitätsmultiplikator an, um Ihren Gesamtenergiebedarf (TDEE) zu schätzen. Er passt die Kalorien dann an Ihr Gewichtsziel an (abnehmen, halten oder zunehmen) und bietet eine Makronährstoff-Aufschlüsselung für Protein, Kohlenhydrate und Fette.

### Warum er wichtig ist

Egal ob Ihr Ziel Gewichtsverlust, Erhaltung oder Muskelaufbau ist — das Verständnis Ihres täglichen Kalorienbedarfs ist die Grundlage jedes wirksamen Ernährungsplans. Zu viele oder zu wenige Kalorien können Ihren Fortschritt behindern. Die Makro-Aufschlüsselung stellt sicher, dass Sie die richtige Nährstoffbalance für Ihre Ziele erhalten — Protein für Muskeln, Kohlenhydrate für Energie und Fette für die Hormongesundheit.

### Die mathematische Formel

**Mifflin-St-Jeor BMR:**
- Männer: BMR = 10 × Gewicht(kg) + 6,25 × Größe(cm) − 5 × Alter + 5
- Frauen: BMR = 10 × Gewicht(kg) + 6,25 × Größe(cm) − 5 × Alter − 161

**TDEE = BMR × Aktivitätsmultiplikator:**
- Sitzend: 1,2
- Leicht aktiv: 1,375
- Mäßig aktiv: 1,55
- Sehr aktiv: 1,725
- Extra aktiv: 1,9

**Zielanpassungen:** Abnehmen = TDEE − 500, Halten = TDEE, Zunehmen = TDEE + 500

**Rechenbeispiel:** Ein 30-jähriger Mann, 80 kg, 180 cm, mäßig aktiv:
- BMR = 10 × 80 + 6,25 × 180 − 5 × 30 + 5 = 800 + 1125 − 150 + 5 = 1.780 kcal
- TDEE = 1.780 × 1,55 = **2.759 kcal**
- Für Gewichtsverlust: 2.759 − 500 = 2.259 kcal/Tag
- Makros (40 % Kohlenhydrate, 30 % Protein, 30 % Fett):
  - Protein: 2.259 × 0,30 ÷ 4 = 169 g
  - Kohlenhydrate: 2.259 × 0,40 ÷ 4 = 226 g
  - Fette: 2.259 × 0,30 ÷ 9 = 75 g

### Praktische Tipps

- Verfolgen Sie Ihre Nahrungsaufnahme mindestens eine Woche lang, um zu sehen, wie sie mit Ihrem berechneten Bedarf verglichen wird.
- Passen Sie Kalorien schrittweise an — plötzliche große Änderungen können nicht nachhaltig sein.
- Protein ist der sättigendste Makronährstoff — priorisieren Sie ihn beim Abnehmen.
- Berechnen Sie alle paar Monate neu, da sich Ihr Gewicht und Ihre Aktivität ändern.`,
    geometry: `## Flächen- & Geometrierechner — Vollständiger Leitfaden

### Was ist der Flächen- & Geometrierechner?

Der Flächen- & Geometrierechner ist ein praktisches Werkzeug, das schnell die Fläche und den Umfang von sechs gängigen geometrischen Formen berechnet: Rechtecke, Dreiecke, Kreise, Trapeze, Parallelogramme und Quadrate. Wählen Sie einfach eine Form aus, geben Sie die erforderlichen Abmessungen ein und erhalten Sie sofortige, genaue Ergebnisse.

### Warum er wichtig ist

Geometrische Berechnungen sind unerlässlich im Bauwesen, in der Inneneinrichtung, in der Landschaftsgestaltung, beim Malen, Bodenlegen und unzähligen Heimwerkerprojekten. Egal ob Sie berechnen, wie viel Farbe Sie für eine Wand benötigen, wie viel Bodenbelag Sie für einen Raum kaufen müssen, oder die Fläche eines dreieckigen Gartenbeets — dieser Rechner spart Zeit und reduziert Fehler, die zu Materialverschwendung oder Budgetüberschreitungen führen könnten.

### Die mathematischen Formeln

**Rechteck:** Fläche = Länge × Breite, Umfang = 2 × (Länge + Breite)
**Dreieck:** Fläche = ½ × Basis × Höhe, Umfang = a + b + c
**Kreis:** Fläche = π × r², Umfang = 2 × π × r
**Trapez:** Fläche = ½ × (a + b) × h
**Parallelogramm:** Fläche = Basis × Höhe
**Quadrat:** Fläche = Seite², Umfang = 4 × Seite

**Rechenbeispiel (Rechteck):** Ein Raum misst 4,5 m × 3,2 m:
- Fläche = 4,5 × 3,2 = **14,4 m²**
- Umfang = 2 × (4,5 + 3,2) = **15,4 m**
- Wenn der Bodenbelag 15 €/m² kostet, gesamt = 14,4 × 15 = **216 €**

**Rechenbeispiel (Kreis):** Ein kreisförmiger Garten mit Radius 3 m:
- Fläche = π × 3² = 3,14159 × 9 = **28,27 m²**
- Umfang = 2 × π × 3 = **18,85 m**

### Praktische Tipps

- Messen Sie immer zweimal, bevor Sie berechnen — kleine Messfehler summieren sich.
- Addieren Sie 10 % zusätzliches Material für Verschnitt, wenn Sie Flächenberechnungen für Einkäufe verwenden.
- Für unregelmäßige Formen, zerlegen Sie diese in einfachere Formen und berechnen Sie jede einzeln.
- Denken Sie daran, dass π ≈ 3,14159 für manuelle Überprüfung von Kreisberechnungen gilt.`,
  },
};

export default de;
