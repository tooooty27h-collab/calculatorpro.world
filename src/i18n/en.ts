import type { Translation } from './types';

const en: Translation = {
  nav: {
    brand: 'Calculator Pro',
    tagline: 'Professional Calculators in English & Arabic',
  },
  hero: {
    title: 'Professional Calculators for Every Need',
    subtitle: 'Eight powerful, precision-built calculators, fully available in English and Arabic. Calculate age, GPA, BMI, mortgage payments, compound interest, loans, calories, and geometry — all in one place.',
    cta: 'Explore Calculators',
  },
  languageSwitcher: {
    label: 'Language',
  },
  cookie: {
    message: 'We use cookies to improve your experience and serve personalized Google AdSense ads. By clicking "Accept All", you consent to our use of cookies.',
    acceptAll: 'Accept All',
    decline: 'Essential Only',
    privacyLink: 'Read our Privacy Policy',
  },
  footer: {
    rights: 'All rights reserved.',
    description: 'Calculator Pro provides free, professional-grade calculation tools, fully available in English and Arabic.',
    columns: { calculators: 'Calculators', pages: 'Pages', legal: 'Legal' },
    links: {
      home: 'Home',
      about: 'About',
      privacy: 'Privacy Policy',
      contact: 'Contact',
      terms: 'Terms of Service',
      disclaimer: 'Disclaimer',
      blog: 'Blog',
      privacySettings: 'Privacy settings',
    },
  },
  pages: {
    blogTitle: 'Educational Blog',
    blogSubtitle: 'In-depth articles on math, finance, health, and calculation tools to enhance your knowledge.',
    backToBlog: 'Back to Blog',
    readMore: 'Read More',
    faqTitle: 'Frequently Asked Questions',
    contactTitle: 'Contact Us',
    contactSubtitle: 'We welcome your questions, suggestions, and feedback. Fill out the form below and we will get back to you as soon as possible.',
    lastUpdated: 'Last updated',
  },
  calculators: {
    age: {
      name: 'Age & Date Calculator',
      shortDesc: 'Calculate exact age, convert Hijri-Gregorian dates, find your zodiac sign.',
      description: 'Calculate exact age in years, months, and days. Convert between Hijri and Gregorian calendars, discover your birth weekday, days until your next birthday, and zodiac sign.',
    },
    gpa: {
      name: 'GPA Calculator',
      shortDesc: 'Track courses, credits, and grades to compute semester and cumulative GPA.',
      description: 'A dynamic academic tracker. Input multiple courses, credits, and letter grades to compute your semester and cumulative GPA in real-time.',
    },
    bmi: {
      name: 'BMI & Ideal Weight Calculator',
      shortDesc: 'Calculate BMI with metric or imperial units and a color-coded gauge.',
      description: 'Supports metric (cm/kg) and imperial (lbs/inches) units with a visual color-coded gauge. Displays BMI classification and suggests an ideal weight range.',
    },
    mortgage: {
      name: 'Mortgage Calculator',
      shortDesc: 'Calculate monthly payments, total interest, and view amortization schedules.',
      description: 'Enter property price, down payment, interest rate, and loan term. Get monthly payment, total interest, and a full amortization schedule.',
    },
    compound: {
      name: 'Compound Interest Calculator',
      shortDesc: 'Project future wealth growth with initial investment and monthly contributions.',
      description: 'Input initial investment, monthly contributions, annual interest rate, and years to project your future wealth growth over time.',
    },
    loan: {
      name: 'Loan Calculator',
      shortDesc: 'Generic EMI calculator with total payment breakdown.',
      description: 'A versatile EMI calculator. Enter loan amount, interest rate, and term to get your monthly payment and a complete breakdown.',
    },
    calories: {
      name: 'Calories & Macro Calculator',
      shortDesc: 'Calculate daily caloric needs based on activity level and weight goals.',
      description: 'Determine your daily caloric needs based on activity level and weight goals, with a macro breakdown for protein, carbs, and fats.',
    },
    geometry: {
      name: 'Area & Geometry Calculator',
      shortDesc: 'Quick area calculator for major geometric shapes.',
      description: 'Calculate the area and perimeter of major geometric shapes including rectangles, triangles, circles, trapezoids, parallelograms, and squares.',
    },
  },
  age: {
    title: 'Age & Date Calculator',
    birthDate: 'Birth Date',
    targetDate: 'Target Date',
    calculate: 'Calculate Age',
    results: {
      age: 'Your Age',
      years: 'Years',
      months: 'Months',
      days: 'Days',
      totalDays: 'Total Days',
      totalWeeks: 'Total Weeks',
      totalMonths: 'Total Months',
      birthWeekday: 'Day of Birth',
      daysToBirthday: 'Days to Next Birthday',
      zodiacSign: 'Zodiac Sign',
      zodiacSymbol: 'Symbol',
    },
    hijriConverter: {
      title: 'Hijri ↔ Gregorian Converter',
      fromGregorian: 'Gregorian → Hijri',
      fromHijri: 'Hijri → Gregorian',
      gregorianDate: 'Gregorian Date',
      hijriDate: 'Hijri Date',
      result: 'Result',
      convert: 'Convert',
    },
    zodiacs: ['Capricorn', 'Aquarius', 'Pisces', 'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius'],
    weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  },
  gpa: {
    title: 'GPA Calculator',
    courseName: 'Course Name',
    credits: 'Credits',
    grade: 'Grade',
    addCourse: 'Add Course',
    removeCourse: 'Remove',
    semesterGPA: 'Semester GPA',
    cumulativeGPA: 'Cumulative GPA',
    totalCredits: 'Total Credits',
    emptyState: 'Add your first course to start calculating your GPA.',
    gradeScale: 'Grade Scale',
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
    title: 'BMI & Ideal Weight Calculator',
    unitSystem: 'Unit System',
    metric: 'Metric (cm/kg)',
    imperial: 'Imperial (ft/lbs)',
    height: 'Height',
    weight: 'Weight',
    feet: 'Feet',
    inches: 'Inches',
    lbs: 'Pounds',
    cm: 'cm',
    kg: 'kg',
    calculate: 'Calculate BMI',
    yourBMI: 'Your BMI',
    classification: 'Classification',
    idealWeight: 'Ideal Weight Range',
    classifications: {
      underweight: 'Underweight',
      normal: 'Normal Weight',
      overweight: 'Overweight',
      obese: 'Obese',
    },
  },
  mortgage: {
    title: 'Mortgage Calculator',
    propertyPrice: 'Property Price',
    downPayment: 'Down Payment',
    interestRate: 'Annual Interest Rate (%)',
    loanTerm: 'Loan Term',
    years: 'Years',
    calculate: 'Calculate Mortgage',
    monthlyPayment: 'Monthly Payment',
    totalInterest: 'Total Interest Paid',
    totalPaid: 'Total Amount Paid',
    loanAmount: 'Loan Amount',
    amortization: 'Amortization Schedule',
    month: 'Month',
    principal: 'Principal',
    interest: 'Interest',
    balance: 'Remaining Balance',
    payment: 'Payment',
  },
  compound: {
    title: 'Compound Interest Calculator',
    initialInvestment: 'Initial Investment',
    monthlyContribution: 'Monthly Contribution',
    annualRate: 'Annual Interest Rate (%)',
    years: 'Investment Period (Years)',
    calculate: 'Calculate Growth',
    futureValue: 'Future Value',
    totalContributions: 'Total Contributions',
    totalInterest: 'Total Interest Earned',
    growthChart: 'Growth Projection',
    year: 'Year',
    balance: 'Balance',
  },
  loan: {
    title: 'Loan Calculator',
    loanAmount: 'Loan Amount',
    interestRate: 'Annual Interest Rate (%)',
    loanTerm: 'Loan Term',
    months: 'Months',
    years: 'Years',
    calculate: 'Calculate Loan',
    monthlyPayment: 'Monthly Payment (EMI)',
    totalPayment: 'Total Payment',
    totalInterest: 'Total Interest',
    breakdown: 'Payment Breakdown',
  },
  calories: {
    title: 'Calories & Macro Calculator',
    gender: 'Gender',
    male: 'Male',
    female: 'Female',
    age: 'Age',
    weight: 'Weight (kg)',
    height: 'Height (cm)',
    activityLevel: 'Activity Level',
    goal: 'Weight Goal',
    calculate: 'Calculate Calories',
    dailyCalories: 'Daily Caloric Needs',
    bmr: 'Basal Metabolic Rate (BMR)',
    tdee: 'Total Daily Energy Expenditure (TDEE)',
    protein: 'Protein',
    carbs: 'Carbohydrates',
    fats: 'Fats',
    activityLevels: {
      sedentary: 'Sedentary (little or no exercise)',
      light: 'Lightly Active (1-3 days/week)',
      moderate: 'Moderately Active (3-5 days/week)',
      active: 'Very Active (6-7 days/week)',
      veryActive: 'Extra Active (physical job + exercise)',
    },
    goals: {
      lose: 'Lose Weight',
      maintain: 'Maintain Weight',
      gain: 'Gain Weight',
    },
  },
  geometry: {
    title: 'Area & Geometry Calculator',
    selectShape: 'Select a Shape',
    rectangle: 'Rectangle',
    triangle: 'Triangle',
    circle: 'Circle',
    trapezoid: 'Trapezoid',
    parallelogram: 'Parallelogram',
    square: 'Square',
    calculate: 'Calculate',
    area: 'Area',
    perimeter: 'Perimeter',
    length: 'Length',
    width: 'Width',
    base: 'Base',
    height: 'Height',
    radius: 'Radius',
    side: 'Side',
    sideA: 'Side A',
    sideB: 'Side B',
  },
  seoGuides: {
    age: `## Age & Date Calculator — Complete Guide

### Detailed Guide

The Age & Date Calculator is a precision tool designed to calculate your exact age in years, months, and days from your date of birth to any target date. Beyond simple age calculation, this tool also converts dates between the Hijri (Islamic lunar) and Gregorian (solar) calendars, identifies the day of the week you were born, counts the days remaining until your next birthday, and determines your zodiac sign based on your birth date. To use it, simply enter your birth date in the "Birth Date" field, set the target date you want to calculate age at, then click "Calculate Age". The result instantly displays your age in years, months, and days, along with total days lived, total weeks, total months, the weekday you were born, days until your next birthday, and your zodiac sign. Below the main calculator, a Hijri-Gregorian converter lets you switch between the two calendar systems by entering a date and clicking "Convert".

### Formula & Mechanism

Age calculation works by comparing the birth date to the target date step by step:

1. **Years** = Target Year − Birth Year (subtract 1 if the birthday has not yet occurred this year)
2. **Months** = Remaining months after accounting for full years
3. **Days** = Remaining days after accounting for full months

For totals, every day between the two dates is counted, including leap years when applicable.

**Worked Example:** If your birth date is March 15, 1995, and the target date is September 10, 2026:
- Years: 2026 − 1995 = 31, but March 15 has passed, so full years = 31
- Months: From March 15 to September 10 = 5 full months (April, May, June, July, August)
- Days: September 10 − March 15 remainder = 26 days (after accounting for months)
- Total days = 31 × 365 + leap days ≈ 11,510 days

For the Hijri conversion, the Hijri calendar is a lunar calendar with 354 or 355 days per year, approximately eleven days fewer than the Gregorian solar calendar. The approximate conversion uses the ratio: **1 Gregorian year ≈ 1.03069 Hijri years**. This cumulative difference means Hijri dates shift earlier each Gregorian year, making a precise conversion tool essential for religious observances and official documents.

### Practical Examples

- **Visa and Immigration Applications:** Many visa forms require your exact age in years, months, and days. A single day of error can delay an entire application. Use this calculator to get the precise figure before filling out official paperwork.
- **Islamic Holiday Planning:** If you live in or work with Islamic countries, the Hijri-Gregorian converter helps you determine when religious holidays like Ramadan or Eid fall in the Gregorian calendar each year, so you can plan ahead for business meetings, travel, or family gatherings.
- **Birthday Countdown:** The "days to next birthday" feature lets you plan celebrations well in advance — book a restaurant, order a cake, or organize a surprise party without being caught off guard by the date.
- **Astrology Enthusiasts:** Your zodiac sign is determined by the month and day of birth, not the year. The calculator identifies it instantly, which is useful for horoscope readings or casual conversations about personality traits.`,
    gpa: `## GPA Calculator — Complete Guide

### Detailed Guide

The GPA (Grade Point Average) Calculator is a dynamic academic tool that allows students to input multiple courses, their credit hours, and letter grades to compute both semester GPA and cumulative GPA in real time. It supports the standard 4.0 grading scale used by most universities and colleges worldwide, including plus and minus grade variations. To use it, click "Add Course" to enter each course's name, credit hours, and letter grade. The calculator instantly computes your semester GPA and cumulative GPA as you add or modify courses. You can remove courses at any time, and the grade scale table is displayed so you can see exactly what numeric value each letter grade carries.

### Formula & Mechanism

GPA is calculated as a weighted average of grade points, where each course's weight is its number of credit hours:

**GPA = Σ (Grade Points × Credits) ÷ Σ Credits**

This means a 4-credit course has twice the weight of a 2-credit course, so its grade affects your final GPA proportionally more.

**Worked Example:** Suppose you have three courses:
- Mathematics: 4 credits, grade A (4.0) → 4.0 × 4 = 16.0
- English: 3 credits, grade B+ (3.3) → 3.3 × 3 = 9.9
- History: 3 credits, grade A− (3.7) → 3.7 × 3 = 11.1

Total grade points = 16.0 + 9.9 + 11.1 = 37.0
Total credits = 4 + 3 + 3 = 10
GPA = 37.0 ÷ 10 = **3.70**

### Practical Examples

- **Scholarship Eligibility Tracking:** Many scholarships require maintaining a minimum GPA (often 3.0 or 3.5). Enter your current and projected courses to see if you are on track to keep your scholarship before finals arrive.
- **Graduate School Planning:** Graduate programs often have minimum GPA thresholds. Use the cumulative GPA feature by adding courses from previous semesters to see where you stand and which courses to prioritize for improvement.
- **What-If Scenario Testing:** Wondering what grade you need in your hardest class to reach a target GPA? Add all your courses with expected grades, then adjust the grade for that one course until your GPA hits the target.
- **Transfer Credit Planning:** If you are transferring to a new institution, enter your courses with their credit hours to estimate how your GPA will carry over under the new school's grading scale.`,
    bmi: `## BMI & Ideal Weight Calculator — Complete Guide

### Detailed Guide

The BMI (Body Mass Index) & Ideal Weight Calculator is a health assessment tool that calculates your body mass index using either metric (centimeters/kilograms) or imperial (feet/pounds) units. It provides a color-coded visual gauge showing your BMI classification — underweight, normal weight, overweight, or obese — and suggests a healthy ideal weight range based on your height. To use it, select your preferred unit system, enter your height and weight, then click "Calculate BMI". The result instantly shows your BMI value, classification, and the ideal weight range for someone of your height.

### Formula & Mechanism

**Metric:** BMI = Weight (kg) ÷ Height (m)²

**Imperial:** BMI = 703 × Weight (lbs) ÷ Height (inches)²

The classification thresholds are defined by the World Health Organization:
- Underweight: BMI < 18.5
- Normal weight: 18.5 ≤ BMI < 25
- Overweight: 25 ≤ BMI < 30
- Obese: BMI ≥ 30

**Worked Example (Metric):** If you weigh 70 kg and are 175 cm (1.75 m) tall:
- BMI = 70 ÷ (1.75)² = 70 ÷ 3.0625 = **22.86**
- Classification: Normal Weight (18.5–24.9)

**Ideal Weight Range** for 1.75 m:
- Lower bound: 18.5 × 3.0625 = 56.7 kg
- Upper bound: 24.9 × 3.0625 = 76.3 kg

### Practical Examples

- **Annual Health Check-Up:** Use this calculator before your annual physical to get a quick snapshot of where you stand. If your BMI has shifted into the overweight or underweight range, you can discuss it with your doctor and make lifestyle adjustments.
- **Fitness Journey Tracking:** If you have started a new diet or exercise program, check your BMI every few months to track your progress. Seeing the number move toward the normal range is motivating and confirms your efforts are working.
- **Insurance and Employment Requirements:** Some life insurance policies and certain occupations use BMI as a health indicator. Knowing your BMI before applying helps you understand where you stand and whether you need to make changes before a medical exam.
- **Family Health Monitoring:** Calculate BMI for family members to get a quick overview of everyone's weight health. It is a useful conversation starter for encouraging healthy habits in your household.`,
    mortgage: `## Mortgage Calculator — Complete Guide

### Detailed Guide

The Mortgage Calculator is a financial tool that computes your monthly mortgage payment based on the property price, down payment, annual interest rate, and loan term. It also calculates the total interest paid over the life of the loan and generates a full amortization schedule showing how each payment is split between principal and interest. To use it, enter the property price, your down payment amount, the annual interest rate, and the loan term in years, then click "Calculate Mortgage". The result shows your monthly payment, total interest, total amount paid, loan amount, and a detailed amortization table for every month of the loan.

### Formula & Mechanism

The monthly payment is calculated using the standard loan amortization formula:

**M = P × [r(1+r)^n] ÷ [(1+r)^n − 1]**

Where:
- M = Monthly payment
- P = Loan amount (property price − down payment)
- r = Monthly interest rate (annual rate ÷ 12 ÷ 100)
- n = Total number of payments (years × 12)

The amortization schedule then distributes each monthly payment: interest is calculated on the remaining balance, and the rest goes toward principal. As the balance shrinks, more of each payment goes to principal and less to interest.

**Worked Example:** Property price = $300,000, down payment = $60,000 (20%), rate = 5%, term = 30 years:
- P = $240,000
- r = 0.05 ÷ 12 = 0.004167
- n = 360
- M = 240,000 × [0.004167 × (1.004167)^360] ÷ [(1.004167)^360 − 1]
- M ≈ **$1,288.37** per month
- Total paid = $1,288.37 × 360 = $463,813
- Total interest = $463,813 − $240,000 = **$223,813**

### Practical Examples

- **Home Affordability Check:** Before house hunting, use this calculator to see what monthly payment you can afford. Try different property prices and down payments to find your comfort zone before talking to a real estate agent.
- **Comparing Loan Offers:** Two lenders offer different rates — one at 4.8% and one at 5.2%. Enter both scenarios to see the difference in monthly payment and total interest over 30 years. Even a 0.4% difference can mean tens of thousands of dollars over the life of the loan.
- **Down Payment Decision:** Should you put down 10% or 20%? Calculate both scenarios to see how the larger down payment reduces your monthly payment and eliminates private mortgage insurance (PMI), which is typically required below 20%.
- **Extra Payment Strategy:** Making one extra payment per year can cut years off your mortgage and save thousands in interest. Use the amortization schedule to see exactly how early payments accelerate your equity buildup.`,
    compound: `## Compound Interest Calculator — Complete Guide

### Detailed Guide

The Compound Interest Calculator projects the future value of an investment based on an initial deposit, regular monthly contributions, an annual interest rate, and the investment duration. It shows how your wealth grows over time through the power of compound interest — earning returns not just on your principal, but on accumulated interest as well. To use it, enter your initial investment amount, monthly contribution, annual interest rate, and the number of years, then click "Calculate Growth". The result displays the future value, total contributions, total interest earned, and a year-by-year growth projection chart.

### Formula & Mechanism

The future value of an investment with monthly contributions is calculated as:

**FV = P(1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) − 1) ÷ (r/n)]**

Where:
- FV = Future value
- P = Initial investment (principal)
- r = Annual interest rate (as decimal)
- n = Compounding periods per year (12 for monthly)
- t = Number of years
- PMT = Monthly contribution

The first term calculates the growth of the initial principal, and the second term calculates the growth of the stream of monthly contributions. Together they show the total accumulated value.

**Worked Example:** Initial investment = $10,000, monthly contribution = $500, rate = 7%, years = 20:
- P = 10,000, PMT = 500, r = 0.07, n = 12, t = 20
- FV = 10,000 × (1 + 0.07/12)^(12×20) + 500 × [((1 + 0.07/12)^(12×20) − 1) ÷ (0.07/12)]
- FV ≈ 10,000 × 3.970 + 500 × 254.33
- FV ≈ 39,700 + 127,165 = **$166,865**
- Total contributions = 10,000 + (500 × 240) = $130,000
- Total interest earned = $36,865

### Practical Examples

- **Retirement Planning:** Start with $5,000 and contribute $300/month at 7% for 35 years. The calculator shows how a modest, consistent habit grows into a substantial retirement nest egg — often surprising people who underestimated the power of starting early.
- **College Savings:** If you have a newborn and want to save for college in 18 years, enter your initial deposit, monthly contribution, and expected return rate to see if your plan will reach your target. Adjust the monthly amount until the future value meets your goal.
- **Comparing Investment Options:** Should you invest in a fund returning 6% vs. one returning 8%? Enter both scenarios to see the dramatic difference over 20 or 30 years — a 2% gap can mean tens of thousands of dollars.
- **Motivation to Start Now:** Calculate the difference between starting today vs. starting in 5 years with the same contributions. Seeing the cost of delay in dollars is one of the most powerful motivators to begin investing immediately.`,
    loan: `## Loan Calculator — Complete Guide

### Strategic Debt Evaluation: Making Informed Borrowing Decisions

Taking out a loan is a massive commitment that fundamentally alters your monthly disposable cash flow. Many individuals lock into multi-year credit agreements without visualizing how amortization curves work behind the scenes. This calculated model breaks down your exact repayment trajectory, splitting up tracking variations between principal chunks and pure interest weights. By accurately understanding these core parameters, you can strategically forecast refinancing options and target shorter repayment timelines to minimize your total lifetime debt overhead.

A common scenario: you are offered a $25,000 auto loan at 6.5% over 60 months. The dealership quotes you a monthly figure, but how do you verify it is correct? Plugging those numbers into the calculator reveals a payment of roughly $489 per month and total interest of approximately $4,340. Now try the same amount at 5.9% — the payment drops to about $483, and total interest falls to $3,970. That 0.6% rate difference saves you nearly $370 over the life of the loan. Without running the numbers yourself, you would never know the lower option existed.

The amortization breakdown also exposes a frustrating reality: during the first year of most loans, the majority of each payment goes toward interest, not principal. On a 5-year loan at 8%, roughly 70% of your first payment is interest. This means early extra payments have an outsized impact — paying an additional $100 toward principal in month one can reduce your total interest by more than $100 over the life of the loan. The calculator lets you model these scenarios so you can decide whether accelerating repayment makes sense for your budget.

### Detailed Guide

The Loan Calculator is a versatile EMI (Equated Monthly Installment) calculator that computes the monthly payment for any type of loan — personal, auto, student, or business — based on the loan amount, annual interest rate, and loan term. It provides a complete breakdown of the total payment, total interest, and the proportion of each payment that goes toward principal versus interest. To use it, enter the loan amount, annual interest rate, and loan term in months or years, then click "Calculate Loan". The result shows your monthly payment, total payment amount, total interest, and a payment breakdown.

### Formula & Mechanism

The EMI formula is the same standard amortization formula used for mortgages:

**EMI = P × [r(1+r)^n] ÷ [(1+r)^n − 1]**

Where:
- EMI = Equated Monthly Installment
- P = Loan amount (principal)
- r = Monthly interest rate (annual rate ÷ 12 ÷ 100)
- n = Total number of monthly installments

Each monthly installment is split between interest (calculated on the remaining balance) and principal (the remainder). As the balance decreases, the interest portion shrinks and the principal portion grows, even though the total payment stays constant.

**Worked Example:** Loan = $20,000, rate = 8% per year, term = 5 years (60 months):
- P = 20,000
- r = 0.08 ÷ 12 = 0.006667
- n = 60
- EMI = 20,000 × [0.006667 × (1.006667)^60] ÷ [(1.006667)^60 − 1]
- EMI ≈ **$405.53** per month
- Total payment = $405.53 × 60 = $24,332
- Total interest = $24,332 − $20,000 = **$4,332**

### Practical Examples

- **Auto Loan Comparison:** A dealer offers you a $25,000 car loan at 6.5% for 60 months, while your bank offers 5.9% for the same term. Enter both scenarios to see the monthly payment difference and total interest savings — the lower rate could save you hundreds over the life of the loan.
- **Personal Loan Affordability:** Considering a $10,000 personal loan for home improvements? Enter different loan terms (24, 36, 48 months) to find the monthly payment that fits your budget, and see how the total interest changes with each term.
- **Student Loan Planning:** Enter your student loan amount, interest rate, and standard 10-year repayment term to see your monthly obligation after graduation. Then try a 20-year term to see how extending the loan lowers your payment but increases total interest.
- **Early Repayment Decision:** If you have extra cash, use the calculator to see how much interest you save by shortening your loan term. The difference between a 5-year and a 3-year loan on the same amount can be eye-opening.`,
    calories: `## Calories & Macro Calculator — Complete Guide

### Energy Expenditure Dynamics: A Scientific Approach to Diet Control

Mastering personal fitness requires looking past trendy health myths and focusing squarely on the fundamental principles of energy balance. Your body demands a highly distinct baseline of energy just to execute automated biological functions. Every physical gesture, cognitive focus sprint, or exercise session builds cleanly on top of this physical infrastructure. Using this diagnostic asset to model your total daily energy output provides the clear statistical baseline required to set safe caloric intake thresholds tailored entirely to your active lifecycle.

Consider a 32-year-old woman who weighs 68 kg, stands 165 cm tall, and works a desk job with three gym sessions per week. Her BMR — the calories her body burns at complete rest — clocks in around 1,420 kcal. Multiply that by her activity factor of 1.375 and her TDEE lands near 1,950 kcal. If she wants to lose fat steadily, subtracting 500 brings her daily target to about 1,450 kcal. The macro split then translates that into roughly 109 g of protein, 145 g of carbs, and 48 g of fat. Those are concrete, trackable numbers — not vague guesses.

The activity multiplier is where most people miscalculate. Someone who lifts weights four times a week but sits the rest of the day is not "very active" — they are moderately active at best. Overestimating your activity level inflates your TDEE, which means your "deficit" is actually maintenance or surplus. Recalculating with a lower multiplier often reveals why progress has stalled despite "eating clean." The tool removes that guesswork entirely.

### Detailed Guide

The Calories & Macro Calculator determines your daily caloric needs using the Mifflin-St Jeor equation for Basal Metabolic Rate (BMR) and applies an activity multiplier to estimate your Total Daily Energy Expenditure (TDEE). It then adjusts calories based on your weight goal (lose, maintain, or gain) and provides a macronutrient breakdown for protein, carbohydrates, and fats. To use it, select your gender, enter your age, weight, and height, choose your activity level, select your weight goal, then click "Calculate Calories". The result shows your daily calorie needs, BMR, TDEE, and a macro breakdown in grams for protein, carbs, and fats.

### Formula & Mechanism

**Mifflin-St Jeor BMR:**
- Men: BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age + 5
- Women: BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age − 161

**TDEE = BMR × Activity Multiplier:**
- Sedentary (little or no exercise): 1.2
- Lightly active (1-3 days/week): 1.375
- Moderately active (3-5 days/week): 1.55
- Very active (6-7 days/week): 1.725
- Extra active (physical job + exercise): 1.9

**Goal adjustments:** Lose = TDEE − 500, Maintain = TDEE, Gain = TDEE + 500

**Worked Example:** A 30-year-old male, 80 kg, 180 cm, moderately active:
- BMR = 10 × 80 + 6.25 × 180 − 5 × 30 + 5 = 800 + 1125 − 150 + 5 = 1,780 kcal
- TDEE = 1,780 × 1.55 = **2,759 kcal**
- For weight loss: 2,759 − 500 = 2,259 kcal/day
- Macros (40% carbs, 30% protein, 30% fat):
  - Protein: 2,259 × 0.30 ÷ 4 = 169 g
  - Carbs: 2,259 × 0.40 ÷ 4 = 226 g
  - Fats: 2,259 × 0.30 ÷ 9 = 75 g

### Practical Examples

- **Weight Loss Journey:** A 35-year-old woman who weighs 85 kg, is 165 cm tall, and is lightly active wants to lose weight. The calculator shows her TDEE is approximately 1,920 kcal, so her weight-loss target is about 1,420 kcal/day. She can plan her meals around this number and track her intake.
- **Muscle Building Plan:** A 25-year-old male athlete who is 75 kg, 178 cm, and very active wants to gain muscle. His TDEE is about 3,000 kcal, so his surplus target is 3,500 kcal. The macro breakdown tells him exactly how much protein, carbs, and fat to eat each day to fuel muscle growth.
- **Marathon Training Nutrition:** As training volume increases, so do calorie needs. Recalculate your TDEE with a higher activity level during peak training weeks to make sure you are fueling adequately and not under-eating, which can hurt performance and recovery.
- **Maintaining After Weight Loss:** After reaching your goal weight, switch the goal from "lose" to "maintain" and recalculate. This gives you your maintenance calories so you do not accidentally continue losing or start regaining.`,
    geometry: `## Area & Geometry Calculator — Complete Guide

### Spatial Precision: The Mathematics of Geometric Layouts

Accurate geometric calculations form the structural backbone of real-world layout designs, home renovation blueprints, and landscape engineering. Trying to manually isolate surface dimensions across irregular configurations easily introduces operational margins of error. This computational engine provides seamless spatial mapping parameters, instantly delivering clear metrics required for material sourcing and layout planning. Relying on verified geometric algorithms ensures you maintain tight resource efficiency budgets on all physical projects.

Say you are tiling a kitchen floor that measures 3.8 m by 2.9 m. A quick rectangle calculation gives you 11.02 m². But tile packs cover 1.2 m² each, and you need 10% extra for cuts and breakage. So: 11.02 × 1.10 = 12.12 m², divided by 1.2 = 10.1 packs. You buy 11. Without the calculator, you might have rounded to 12 m², bought 11 packs, and run short on the last row — costing you a second delivery charge and a delay. Precision at the planning stage saves money and frustration at the execution stage.

Circular shapes trip people up more than any other. A round patio with a 4-meter diameter has a radius of 2 m, giving an area of about 12.57 m². But the circumference — what you need for buying edging stones — is roughly 12.57 m as well, a coincidence that often confuses. Mix up the two and you will order either far too much or far too little material. The tool keeps them clearly separated so you order exactly what each part of the project requires.

### Detailed Guide

The Area & Geometry Calculator is a practical tool that quickly computes the area and perimeter of six common geometric shapes: rectangles, triangles, circles, trapezoids, parallelograms, and squares. Simply select a shape from the dropdown, enter the required dimensions (such as length, width, base, height, radius, or side), and get instant, accurate results for both area and perimeter. The interface adapts to show only the input fields relevant to the selected shape, making it intuitive for users of all levels.

### Formula & Mechanism

**Rectangle:** Area = length × width, Perimeter = 2 × (length + width)
**Triangle:** Area = ½ × base × height, Perimeter = a + b + c
**Circle:** Area = π × r², Perimeter (circumference) = 2 × π × r
**Trapezoid:** Area = ½ × (a + b) × h
**Parallelogram:** Area = base × height
**Square:** Area = side², Perimeter = 4 × side

The calculator uses π ≈ 3.14159 for all circle calculations, which is accurate enough for all practical applications including construction and engineering.

**Worked Example (Rectangle):** A room measures 4.5 m × 3.2 m:
- Area = 4.5 × 3.2 = **14.4 m²**
- Perimeter = 2 × (4.5 + 3.2) = **15.4 m**
- If flooring costs $15/m², total = 14.4 × 15 = **$216**

**Worked Example (Circle):** A circular garden with radius 3 m:
- Area = π × 3² = 3.14159 × 9 = **28.27 m²**
- Circumference = 2 × π × 3 = **18.85 m**

### Practical Examples

- **Flooring Estimation:** You are installing hardwood flooring in a living room that is 5.5 m × 4.2 m. Select "Rectangle", enter the dimensions, and multiply the area by the price per square meter to get your material cost. Add 10% for waste and you have your total budget.
- **Paint Calculation:** To estimate how much paint you need for a rectangular wall, calculate the wall area (height × width), then divide by the paint coverage rate (typically 10 m² per liter). This prevents overbuying or running short mid-project.
- **Garden Landscaping:** Planning a circular flower bed with a 2-meter radius? Select "Circle" to find the area so you know how much soil and mulch to buy. The circumference tells you how much edging material you need for the border.
- **DIY Triangular Shelves:** Building a triangular shelf? Select "Triangle", enter the base and height to get the area, and use the perimeter to estimate the trim length needed for the edges.`,
  },
};

export default en;
