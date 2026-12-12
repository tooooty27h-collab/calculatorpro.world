import type { Translation } from './types';

const fr: Translation = {
  nav: {
    brand: 'Calculator Pro',
    tagline: 'Calculatrices Avancées Multilingues',
  },
  hero: {
    title: 'Calculatrices Professionnelles pour Tous les Besoins',
    subtitle: 'Huit calculatrices puissantes et précises avec une prise en charge multilingue complète. Calculez l\'âge, le GPA, l\'IMC, les mensualités hypothécaires, les intérêts composés, les prêts, les calories et la géométrie — le tout au même endroit.',
    cta: 'Explorer les Calculatrices',
  },
  languageSwitcher: {
    label: 'Langue',
  },
  cookie: {
    message: 'Nous utilisons des cookies pour améliorer votre expérience et diffuser des annonces personnalisées Google AdSense. En cliquant sur « Tout accepter », vous consentez à notre utilisation des cookies.',
    acceptAll: 'Tout Accepter',
    decline: 'Essentiels Uniquement',
    privacyLink: 'Lire notre Politique de Confidentialité',
  },
  footer: {
    rights: 'Tous droits réservés.',
    description: 'Calculator Pro propose des outils de calcul gratuits de qualité professionnelle avec une prise en charge multilingue complète pour les utilisateurs du monde entier.',
    columns: { calculators: 'Calculatrices', pages: 'Pages', legal: 'Mentions légales' },
    links: {
      home: 'Accueil',
      about: 'À propos',
      privacy: 'Politique de Confidentialité',
      contact: 'Contact',
      terms: 'Conditions d\'Utilisation',
      disclaimer: 'Avertissement',
      blog: 'Blog',
    },
  },
  pages: {
    blogTitle: 'Blog Éducatif',
    blogSubtitle: 'Articles détaillés sur les mathématiques, les finances, la santé et les outils de calcul.',
    backToBlog: 'Retour au Blog',
    readMore: 'Lire Plus',
    faqTitle: 'Questions Fréquentes',
    contactTitle: 'Contactez-nous',
    contactSubtitle: 'Nous accueillons vos questions, suggestions et commentaires. Remplissez le formulaire et nous vous répondrons rapidement.',
    lastUpdated: 'Dernière mise à jour',
  },
  calculators: {
    age: {
      name: 'Calculatrice d\'Âge et de Date',
      shortDesc: 'Calculez l\'âge exact, convertissez les dates hégiriennes-grégoriennes, découvrez votre signe du zodiaque.',
      description: 'Calculez votre âge exact en années, mois et jours. Convertissez entre les calendriers hégirien et grégorien, découvrez le jour de votre naissance, les jours avant votre prochain anniversaire et votre signe du zodiaque.',
    },
    gpa: {
      name: 'Calculatrice de GPA',
      shortDesc: 'Suivez les cours, les crédits et les notes pour calculer le GPA semestriel et cumulatif.',
      description: 'Un outil académique dynamique. Saisissez plusieurs cours, crédits et notes alphabétiques pour calculer votre GPA semestriel et cumulatif en temps réel.',
    },
    bmi: {
      name: 'Calculatrice d\'IMC et de Poids Idéal',
      shortDesc: 'Calculez l\'IMC avec des unités métriques ou impériales et une jauge visuelle codée par couleurs.',
      description: 'Prend en charge les unités métriques (cm/kg) et impériales (lbs/pouces) avec une jauge visuelle codée par couleurs. Affiche la classification de l\'IMC et suggère une plage de poids idéal.',
    },
    mortgage: {
      name: 'Calculatrice Hypothécaire',
      shortDesc: 'Calculez les mensualités, les intérêts totaux et consultez le tableau d\'amortissement.',
      description: 'Saisissez le prix du bien, la mise de fonds, le taux d\'intérêt et la durée du prêt. Obtenez la mensualité, les intérêts totaux et un tableau d\'amortissement complet.',
    },
    compound: {
      name: 'Calculatrice d\'Intérêts Composés',
      shortDesc: 'Projetez la croissance de votre patrimoine avec un investissement initial et des versements mensuels.',
      description: 'Saisissez l\'investissement initial, les versements mensuels, le taux d\'intérêt annuel et le nombre d\'années pour projeter la croissance de votre patrimoine dans le temps.',
    },
    loan: {
      name: 'Calculatrice de Prêt',
      shortDesc: 'Calculatrice de mensualité (EMI) générique avec détail complet du remboursement.',
      description: 'Une calculatrice de mensualité polyvalente. Saisissez le montant du prêt, le taux d\'intérêt et la durée pour obtenir votre mensualité et un détail complet.',
    },
    calories: {
      name: 'Calculatrice de Calories et de Macros',
      shortDesc: 'Calculez vos besoins caloriques quotidiens selon votre niveau d\'activité et vos objectifs de poids.',
      description: 'Déterminez vos besoins caloriques quotidiens selon votre niveau d\'activité et vos objectifs de poids, avec une répartition des macronutriments pour les protéines, les glucides et les lipides.',
    },
    geometry: {
      name: 'Calculatrice d\'Aire et de Géométrie',
      shortDesc: 'Calculatrice d\'aire rapide pour les principales formes géométriques.',
      description: 'Calculez l\'aire et le périmètre des principales formes géométriques, notamment les rectangles, les triangles, les cercles, les trapèzes, les parallélogrammes et les carrés.',
    },
  },
  age: {
    title: 'Calculatrice d\'Âge et de Date',
    birthDate: 'Date de Naissance',
    targetDate: 'Date Cible',
    calculate: 'Calculer l\'Âge',
    results: {
      age: 'Votre Âge',
      years: 'Années',
      months: 'Mois',
      days: 'Jours',
      totalDays: 'Jours Totals',
      totalWeeks: 'Semaines Totales',
      totalMonths: 'Mois Totaux',
      birthWeekday: 'Jour de Naissance',
      daysToBirthday: 'Jours avant le Prochain Anniversaire',
      zodiacSign: 'Signe du Zodiaque',
      zodiacSymbol: 'Symbole',
    },
    hijriConverter: {
      title: 'Convertisseur Hégirien ↔ Grégorien',
      fromGregorian: 'Grégorien → Hégirien',
      fromHijri: 'Hégirien → Grégorien',
      gregorianDate: 'Date Grégorienne',
      hijriDate: 'Date Hégirienne',
      result: 'Résultat',
      convert: 'Convertir',
    },
    zodiacs: ['Capricorne', 'Verseau', 'Poissons', 'Bélier', 'Taureau', 'Gémeaux', 'Cancer', 'Lion', 'Vierge', 'Balance', 'Scorpion', 'Sagittaire'],
    weekdays: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
  },
  gpa: {
    title: 'Calculatrice de GPA',
    courseName: 'Nom du Cours',
    credits: 'Crédits',
    grade: 'Note',
    addCourse: 'Ajouter un Cours',
    removeCourse: 'Supprimer',
    semesterGPA: 'GPA Semestriel',
    cumulativeGPA: 'GPA Cumulatif',
    totalCredits: 'Crédits Totaux',
    emptyState: 'Ajoutez votre premier cours pour commencer à calculer votre GPA.',
    gradeScale: 'Échelle de Notes',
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
    title: 'Calculatrice d\'IMC et de Poids Idéal',
    unitSystem: 'Système d\'Unités',
    metric: 'Métrique (cm/kg)',
    imperial: 'Impérial (pi/lbs)',
    height: 'Taille',
    weight: 'Poids',
    feet: 'Pieds',
    inches: 'Pouces',
    lbs: 'Livres',
    cm: 'cm',
    kg: 'kg',
    calculate: 'Calculer l\'IMC',
    yourBMI: 'Votre IMC',
    classification: 'Classification',
    idealWeight: 'Plage de Poids Idéal',
    classifications: {
      underweight: 'Insuffisant',
      normal: 'Poids Normal',
      overweight: 'Surpoids',
      obese: 'Obésité',
    },
  },
  mortgage: {
    title: 'Calculatrice Hypothécaire',
    propertyPrice: 'Prix du Bien',
    downPayment: 'Mise de Fonds',
    interestRate: 'Taux d\'Intérêt Annuel (%)',
    loanTerm: 'Durée du Prêt',
    years: 'Années',
    calculate: 'Calculer l\'Hypothèque',
    monthlyPayment: 'Mensualité',
    totalInterest: 'Intérêts Totaux Payés',
    totalPaid: 'Montant Total Payé',
    loanAmount: 'Montant du Prêt',
    amortization: 'Tableau d\'Amortissement',
    month: 'Mois',
    principal: 'Capital',
    interest: 'Intérêts',
    balance: 'Solde Restant',
    payment: 'Paiement',
  },
  compound: {
    title: 'Calculatrice d\'Intérêts Composés',
    initialInvestment: 'Investissement Initial',
    monthlyContribution: 'Versement Mensuel',
    annualRate: 'Taux d\'Intérêt Annuel (%)',
    years: 'Durée d\'Investissement (Années)',
    calculate: 'Calculer la Croissance',
    futureValue: 'Valeur Future',
    totalContributions: 'Versements Totaux',
    totalInterest: 'Intérêts Totaux Gagnés',
    growthChart: 'Projection de Croissance',
    year: 'Année',
    balance: 'Solde',
  },
  loan: {
    title: 'Calculatrice de Prêt',
    loanAmount: 'Montant du Prêt',
    interestRate: 'Taux d\'Intérêt Annuel (%)',
    loanTerm: 'Durée du Prêt',
    months: 'Mois',
    years: 'Années',
    calculate: 'Calculer le Prêt',
    monthlyPayment: 'Mensualité (EMI)',
    totalPayment: 'Paiement Total',
    totalInterest: 'Intérêts Totaux',
    breakdown: 'Détail du Paiement',
  },
  calories: {
    title: 'Calculatrice de Calories et de Macros',
    gender: 'Genre',
    male: 'Homme',
    female: 'Femme',
    age: 'Âge',
    weight: 'Poids (kg)',
    height: 'Taille (cm)',
    activityLevel: 'Niveau d\'Activité',
    goal: 'Objectif de Poids',
    calculate: 'Calculer les Calories',
    dailyCalories: 'Besoins Caloriques Quotidiens',
    bmr: 'Métabolisme de Base (BMR)',
    tdee: 'Dépense Énergétique Quotidienne Totale (TDEE)',
    protein: 'Protéines',
    carbs: 'Glucides',
    fats: 'Lipides',
    activityLevels: {
      sedentary: 'Sédentaire (peu ou pas d\'exercice)',
      light: 'Légèrement Actif (1-3 jours/semaine)',
      moderate: 'Modérément Actif (3-5 jours/semaine)',
      active: 'Très Actif (6-7 jours/semaine)',
      veryActive: 'Extrêmement Actif (métier physique + exercice)',
    },
    goals: {
      lose: 'Perdre du Poids',
      maintain: 'Maintenir le Poids',
      gain: 'Prendre du Poids',
    },
  },
  geometry: {
    title: 'Calculatrice d\'Aire et de Géométrie',
    selectShape: 'Sélectionner une Forme',
    rectangle: 'Rectangle',
    triangle: 'Triangle',
    circle: 'Cercle',
    trapezoid: 'Trapèze',
    parallelogram: 'Parallélogramme',
    square: 'Carré',
    calculate: 'Calculer',
    area: 'Aire',
    perimeter: 'Périmètre',
    length: 'Longueur',
    width: 'Largeur',
    base: 'Base',
    height: 'Hauteur',
    radius: 'Rayon',
    side: 'Côté',
    sideA: 'Côté A',
    sideB: 'Côté B',
  },
  seoGuides: {
    age: `## Calculatrice d'Âge et de Date — Guide Complet

### Qu'est-ce que la Calculatrice d'Âge et de Date ?

La Calculatrice d'Âge et de Date est un outil de précision conçu pour calculer votre âge exact en années, mois et jours, de votre date de naissance jusqu'à n'importe quelle date cible. Au-delà du simple calcul de l'âge, cet outil convertit également les dates entre les calendriers hégirien (lunaire islamique) et grégorien (solaire), identifie le jour de la semaine où vous êtes né, compte les jours restants avant votre prochain anniversaire et détermine votre signe du zodiaque en fonction de votre date de naissance.

### Pourquoi c'est important

Connaître votre âge exact est utile pour bien plus que la célébration des anniversaires. C'est essentiel pour les documents juridiques, les demandes de visa, les calculs d'assurance, la planification de la retraite et les vérifications d'éligibilité à divers programmes. Le convertisseur hégirien-grégorien est particulièrement précieux pour les utilisateurs des pays islamiques ou ceux qui travaillent avec les deux systèmes de calendrier. Comprendre votre signe du zodiaque relève d'un intérêt culturel populaire, tandis que connaître le jour de la semaine de votre naissance ajoute une touche personnelle amusante.

### La Formule Mathématique

Le calcul de l'âge fonctionne en comparant la date de naissance à la date cible :

1. **Années** = Année cible − Année de naissance (soustrayez 1 si l'anniversaire n'est pas encore passé cette année)
2. **Mois** = Mois restants après prise en compte des années complètes
3. **Jours** = Jours restants après prise en compte des mois complets

**Exemple Concret :** Si votre date de naissance est le 15 mars 1995 et que la date cible est le 10 septembre 2026 :
- Années : 2026 − 1995 = 31, mais le 15 mars est passé, donc années complètes = 31
- Mois : Du 15 mars au 10 septembre = 5 mois complets (avril, mai, juin, juillet, août)
- Jours : 10 septembre − 15 mars restant = 26 jours (après prise en compte des mois)
- Jours totaux = 31 × 365 + jours bissextiles ≈ 11 510 jours

Pour la conversion hégirienne, le calendrier hégirien est un calendrier lunaire avec 354 ou 355 jours par an. La conversion approximative utilise le ratio : **1 année grégorienne ≈ 1,03069 année hégirienne**.

### Conseils Pratiques

- Vérifiez toujours la saisie de votre date de naissance — un jour d'écart peut modifier les résultats du jour de la semaine et du zodiaque.
- Utilisez le convertisseur hégirien pour les fêtes islamiques, les observances religieuses et les documents officiels dans des pays comme l'Arabie Saoudite.
- La fonction « jours avant le prochain anniversaire » est idéale pour planifier des célébrations ou suivre des étapes importantes.
- Votre signe du zodiaque est déterminé par le mois et le jour de naissance, non par l'année — il reste le même tout au long de votre vie.`,
    gpa: `## Calculatrice de GPA — Guide Complet

### Qu'est-ce que la Calculatrice de GPA ?

La Calculatrice de GPA (Moyenne Pondérée Cumulative) est un outil académique dynamique qui permet aux étudiants de saisir plusieurs cours, leurs heures de crédit et leurs notes alphabétiques pour calculer à la fois le GPA semestriel et le GPA cumulatif en temps réel. Elle prend en charge l'échelle de notation standard sur 4.0 utilisée par la plupart des universités et collèges dans le monde entier.

### Pourquoi c'est important

Votre GPA est l'une des métriques les plus importantes de votre parcours académique. Il détermine votre statut académique, votre éligibilité aux bourses, votre admission aux études supérieures et même vos perspectives d'emploi dans des domaines compétitifs. Suivre votre GPA tout au long du semestre vous aide à comprendre comment chaque note impacte votre performance globale et vous motive à maintenir ou améliorer votre niveau.

### La Formule Mathématique

Le GPA est calculé comme une moyenne pondérée des points de note :

**GPA = Σ (Points de Note × Crédits) ÷ Σ Crédits**

**Exemple Concret :** Supposons que vous ayez trois cours :
- Mathématiques : 4 crédits, note A (4.0) → 4.0 × 4 = 16.0
- Anglais : 3 crédits, note B+ (3.3) → 3.3 × 3 = 9.9
- Histoire : 3 crédits, note A− (3.7) → 3.7 × 3 = 11.1

Total des points de note = 16.0 + 9.9 + 11.1 = 37.0
Total des crédits = 4 + 3 + 3 = 10
GPA = 37.0 ÷ 10 = **3.70**

### Conseils Pratiques

- Saisissez tous vos cours au début du semestre pour projeter votre GPA avant les examens finaux.
- Utilisez la fonction GPA cumulatif en incluant les cours des semestres précédents.
- N'oubliez pas que les cours à crédits plus élevés ont un impact plus important sur votre GPA — donnez-leur la priorité.
- Vérifiez l'échelle de notation spécifique de votre établissement, car certains utilisent les notes plus/moins différemment.`,
    bmi: `## Calculatrice d'IMC et de Poids Idéal — Guide Complet

### Qu'est-ce que la Calculatrice d'IMC et de Poids Idéal ?

La Calculatrice d'IMC (Indice de Masse Corporelle) et de Poids Idéal est un outil d'évaluation de santé qui calcule votre indice de masse corporelle en utilisant soit des unités métriques (centimètres/kilogrammes) soit des unités impériales (pieds/livres). Elle fournit une jauge visuelle codée par couleurs affichant votre classification d'IMC et suggère une plage de poids idéal saine basée sur votre taille.

### Pourquoi c'est important

L'IMC est un outil de dépistage largement utilisé pour identifier si une personne est en insuffisance pondérale, à un poids sain, en surpoids ou en obésité. Bien qu'il ne s'agisse pas d'un outil de diagnostic, il offre un aperçu rapide et utile de votre poids par rapport à votre taille. Maintenir un IMC sain est associé à un risque réduit de maladies chroniques telles que les maladies cardiaques, le diabète de type 2 et l'hypertension artérielle.

### La Formule Mathématique

**Métrique :** IMC = Poids (kg) ÷ Taille (m)²

**Impérial :** IMC = 703 × Poids (lbs) ÷ Taille (pouces)²

**Exemple Concret (Métrique) :** Si vous pesez 70 kg et mesurez 175 cm (1,75 m) :
- IMC = 70 ÷ (1,75)² = 70 ÷ 3,0625 = **22,86**
- Classification : Poids Normal (18,5–24,9)

**Plage de Poids Idéal** pour 1,75 m :
- Limite inférieure : 18,5 × 3,0625 = 56,7 kg
- Limite supérieure : 24,9 × 3,0625 = 76,3 kg

### Conseils Pratiques

- L'IMC ne distingue pas les muscles des graisses — les sportifs peuvent avoir un IMC élevé tout en étant parfaitement en bonne santé.
- Utilisez la plage de poids idéal comme guide, pas comme un objectif strict — la composition corporelle compte plus qu'un seul chiffre.
- Combinez l'IMC avec le tour de taille pour une image plus complète de votre santé.
- Si votre IMC sort de la plage normale, consultez un professionnel de la santé pour des conseils personnalisés.`,
    mortgage: `## Calculatrice Hypothécaire — Guide Complet

### Qu'est-ce que la Calculatrice Hypothécaire ?

La Calculatrice Hypothécaire est un outil financier qui calcule votre mensualité hypothécaire en fonction du prix du bien, de la mise de fonds, du taux d'intérêt annuel et de la durée du prêt. Elle calcule également les intérêts totaux payés sur la durée du prêt et génère un tableau d'amortissement complet montrant comment chaque paiement est réparti entre le capital et les intérêts.

### Pourquoi c'est important

Acheter une maison est l'une des plus importantes décisions financières que la plupart des gens prendront jamais. Comprendre votre mensualité vous aide à budgétiser efficacement, à comparer les offres de prêt et à déterminer combien de maison vous pouvez vraiment vous permettre. Le tableau d'amortissement révèle combien d'intérêts vous payez au fil du temps et comment des paiements supplémentaires peuvent vous faire économiser des milliers.

### La Formule Mathématique

La mensualité est calculée en utilisant la formule standard d'amortissement de prêt :

**M = P × [r(1+r)^n] ÷ [(1+r)^n − 1]**

Où :
- M = Mensualité
- P = Montant du prêt (prix du bien − mise de fonds)
- r = Taux d'intérêt mensuel (taux annuel ÷ 12 ÷ 100)
- n = Nombre total de paiements (années × 12)

**Exemple Concret :** Prix du bien = 300 000 $, mise de fonds = 60 000 $ (20 %), taux = 5 %, durée = 30 ans :
- P = 240 000 $
- r = 0,05 ÷ 12 = 0,004167
- n = 360
- M = 240 000 × [0,004167 × (1,004167)^360] ÷ [(1,004167)^360 − 1]
- M ≈ **1 288,37 $** par mois
- Total payé = 1 288,37 × 360 = 463 813 $
- Intérêts totaux = 463 813 − 240 000 = **223 813 $**

### Conseils Pratiques

- Une mise de fonds plus importante réduit votre montant de prêt et peut éliminer l'assurance hypothécaire privée (PMI).
- Même de petites différences de taux d'intérêt se composent de manière significative sur 30 ans — comparez plusieurs offres.
- Effectuer un paiement supplémentaire par an peut réduire votre hypothèque de plusieurs années.
- Utilisez le tableau d'amortissement pour voir exactement quand votre capital s'accumule de manière significative.`,
    compound: `## Calculatrice d'Intérêts Composés — Guide Complet

### Qu'est-ce que la Calculatrice d'Intérêts Composés ?

La Calculatrice d'Intérêts Composés projette la valeur future d'un investissement basé sur un dépôt initial, des versements mensuels réguliers, un taux d'intérêt annuel et la durée de l'investissement. Elle montre comment votre patrimoine croît au fil du temps grâce à la puissance des intérêts composés — gagner des rendements non seulement sur votre capital, mais aussi sur les intérêts accumulés.

### Pourquoi c'est important

Les intérêts composés sont souvent appelés la « huitième merveille du monde » en raison de leur effet dramatique sur la richesse à long terme. Comprendre comment de petites contributions régulières croissent sur des décennies est le fondement de la planification de la retraite, de l'épargne pour les études et de tout objectif financier à long terme. Cette calculatrice rend cette croissance visible et exploitable.

### La Formule Mathématique

La valeur future d'un investissement avec des versements mensuels est calculée comme suit :

**FV = P(1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) − 1) ÷ (r/n)]**

Où :
- FV = Valeur future
- P = Investissement initial (capital)
- r = Taux d'intérêt annuel (en décimales)
- n = Périodes de composition par an (12 pour mensuel)
- t = Nombre d'années
- PMT = Versement mensuel

**Exemple Concret :** Investissement initial = 10 000 $, versement mensuel = 500 $, taux = 7 %, années = 20 :
- P = 10 000, PMT = 500, r = 0,07, n = 12, t = 20
- FV = 10 000 × (1 + 0,07/12)^(12×20) + 500 × [((1 + 0,07/12)^(12×20) − 1) ÷ (0,07/12)]
- FV ≈ 10 000 × 3,970 + 500 × 254,33
- FV ≈ 39 700 + 127 165 = **166 865 $**
- Versements totaux = 10 000 + (500 × 240) = 130 000 $
- Intérêts totaux gagnés = 36 865 $

### Conseils Pratiques

- Commencez tôt — plus tôt vous commencez, plus le temps permet aux intérêts composés d'agir.
- Même de petits versements mensuels s'accumulent de manière spectaculaire sur 20 ans ou plus.
- Réinvestissez les dividendes et les intérêts pour maximiser la composition.
- Utilisez cette calculatrice pour comparer différents scénarios avant de vous engager dans un plan d'investissement.`,
    loan: `## Calculatrice de Prêt — Guide Complet

### Qu'est-ce que la Calculatrice de Prêt ?

La Calculatrice de Prêt est une calculatrice de mensualité (EMI — Versement Mensuel Égal) polyvalente qui calcule le paiement mensuel pour tout type de prêt — personnel, automobile, étudiant ou professionnel — basé sur le montant du prêt, le taux d'intérêt annuel et la durée du prêt. Elle fournit un détail complet du paiement total, des intérêts totaux et de la proportion de chaque paiement qui va au capital par rapport aux intérêts.

### Pourquoi c'est important

Avant de contracter un prêt, il est essentiel de comprendre exactement quelle sera votre obligation mensuelle et combien le prêt coûte réellement sur toute sa durée. Cette calculatrice vous aide à comparer les offres de prêt, à décider de la bonne durée de prêt et à budgétiser le remboursement sans surprises. Elle vous permet de prendre des décisions d'emprunt éclairées.

### La Formule Mathématique

La formule EMI est la même que la formule hypothécaire :

**EMI = P × [r(1+r)^n] ÷ [(1+r)^n − 1]**

Où :
- EMI = Versement Mensuel Égal
- P = Montant du prêt (capital)
- r = Taux d'intérêt mensuel (taux annuel ÷ 12 ÷ 100)
- n = Nombre total de versements mensuels

**Exemple Concret :** Prêt = 20 000 $, taux = 8 % par an, durée = 5 ans (60 mois) :
- P = 20 000
- r = 0,08 ÷ 12 = 0,006667
- n = 60
- EMI = 20 000 × [0,006667 × (1,006667)^60] ÷ [(1,006667)^60 − 1]
- EMI ≈ **405,53 $** par mois
- Paiement total = 405,53 × 60 = 24 332 $
- Intérêts totaux = 24 332 − 20 000 = **4 332 $**

### Conseils Pratiques

- Des durées de prêt plus courtes signifient des mensualités plus élevées mais considérablement moins d'intérêts totaux.
- Comparez les taux de plusieurs prêteurs — même une différence de 1 % peut vous faire économiser des centaines.
- Prenez en compte les frais ou assurances qui pourraient ne pas être reflétés dans le taux d'intérêt.
- Utilisez cette calculatrice pour tester différents scénarios avant de visiter un prêteur.`,
    calories: `## Calculatrice de Calories et de Macros — Guide Complet

### Qu'est-ce que la Calculatrice de Calories et de Macros ?

La Calculatrice de Calories et de Macros détermine vos besoins caloriques quotidiens en utilisant l'équation de Mifflin-St Jeor pour le Métabolisme de Base (BMR) et applique un multiplicateur d'activité pour estimer votre Dépense Énergétique Quotidienne Totale (TDEE). Elle ajuste ensuite les calories en fonction de votre objectif de poids (perdre, maintenir ou prendre) et fournit une répartition des macronutriments pour les protéines, les glucides et les lipides.

### Pourquoi c'est important

Que votre objectif soit la perte de poids, le maintien ou la prise de masse musculaire, comprendre vos besoins caloriques quotidiens est le fondement de tout plan nutritionnel efficace. Manger trop ou trop peu de calories peut compromettre vos progrès. La répartition des macros garantit que vous obtenez le bon équilibre de nutriments pour soutenir vos objectifs — des protéines pour les muscles, des glucides pour l'énergie et des lipides pour la santé hormonale.

### La Formule Mathématique

**BMR Mifflin-St Jeor :**
- Hommes : BMR = 10 × poids(kg) + 6,25 × taille(cm) − 5 × âge + 5
- Femmes : BMR = 10 × poids(kg) + 6,25 × taille(cm) − 5 × âge − 161

**TDEE = BMR × Multiplicateur d'Activité :**
- Sédentaire : 1,2
- Légèrement actif : 1,375
- Modérément actif : 1,55
- Très actif : 1,725
- Extrêmement actif : 1,9

**Ajustements d'objectif :** Perdre = TDEE − 500, Maintenir = TDEE, Prendre = TDEE + 500

**Exemple Concret :** Un homme de 30 ans, 80 kg, 180 cm, modérément actif :
- BMR = 10 × 80 + 6,25 × 180 − 5 × 30 + 5 = 800 + 1125 − 150 + 5 = 1 780 kcal
- TDEE = 1 780 × 1,55 = **2 759 kcal**
- Pour perdre du poids : 2 759 − 500 = 2 259 kcal/jour
- Macros (40 % glucides, 30 % protéines, 30 % lipides) :
  - Protéines : 2 259 × 0,30 ÷ 4 = 169 g
  - Glucides : 2 259 × 0,40 ÷ 4 = 226 g
  - Lipides : 2 259 × 0,30 ÷ 9 = 75 g

### Conseils Pratiques

- Suivez votre apport alimentaire pendant au moins une semaine pour le comparer à vos besoins calculés.
- Ajustez les calories progressivement — des changements soudains importants peuvent être insoutenables.
- Les protéines sont le macro le plus rassasiant — donnez-leur la priorité pour la perte de poids.
- Recalculez tous les quelques mois à mesure que votre poids et votre activité changent.`,
    geometry: `## Calculatrice d'Aire et de Géométrie — Guide Complet

### Qu'est-ce que la Calculatrice d'Aire et de Géométrie ?

La Calculatrice d'Aire et de Géométrie est un outil pratique qui calcule rapidement l'aire et le périmètre de six formes géométriques courantes : les rectangles, les triangles, les cercles, les trapèzes, les parallélogrammes et les carrés. Sélectionnez simplement une forme, saisissez les dimensions requises et obtenez des résultats instantanés et précis.

### Pourquoi c'est important

Les calculs géométriques sont essentiels dans la construction, la décoration intérieure, l'aménagement paysager, la peinture, la pose de sols et d'innombrables projets de bricolage. Que vous calculiez la quantité de peinture nécessaire pour un mur, la quantité de revêtement de sol à acheter pour une pièce ou l'aire d'un parterre de jardin triangulaire, cette calculatrice fait gagner du temps et réduit les erreurs qui pourraient entraîner du gaspillage de matériaux ou des dépassements de budget.

### Les Formules Mathématiques

**Rectangle :** Aire = longueur × largeur, Périmètre = 2 × (longueur + largeur)
**Triangle :** Aire = ½ × base × hauteur, Périmètre = a + b + c
**Cercle :** Aire = π × r², Périmètre (circonférence) = 2 × π × r
**Trapèze :** Aire = ½ × (a + b) × h
**Parallélogramme :** Aire = base × hauteur
**Carré :** Aire = côté², Périmètre = 4 × côté

**Exemple Concret (Rectangle) :** Une pièce mesure 4,5 m × 3,2 m :
- Aire = 4,5 × 3,2 = **14,4 m²**
- Périmètre = 2 × (4,5 + 3,2) = **15,4 m**
- Si le revêtement de sol coûte 15 $/m², total = 14,4 × 15 = **216 $**

**Exemple Concret (Cercle) :** Un jardin circulaire avec un rayon de 3 m :
- Aire = π × 3² = 3,14159 × 9 = **28,27 m²**
- Circonférence = 2 × π × 3 = **18,85 m**

### Conseils Pratiques

- Mesurez toujours deux fois avant de calculer — les petites erreurs de mesure se cumulent.
- Ajoutez 10 % de matériau supplémentaire pour le gaspillage lors de l'utilisation des calculs d'aire pour des achats.
- Pour les formes irrégulières, décomposez-les en formes plus simples et calculez chacune séparément.
- N'oubliez pas que π ≈ 3,14159 pour la vérification manuelle des calculs de cercle.`,
  },
};

export default fr;
