import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { renderToString } from "react-dom/server";
import { createContext, useState, useEffect, useContext, useRef } from "react";
const LANGUAGES = [
  { code: "en", label: "English", nativeLabel: "English", flag: "🇬🇧", dir: "ltr" },
  { code: "ar", label: "Arabic", nativeLabel: "العربية", flag: "🇸🇦", dir: "rtl" },
  { code: "es", label: "Spanish", nativeLabel: "Español", flag: "🇪🇸", dir: "ltr" },
  { code: "fr", label: "French", nativeLabel: "Français", flag: "🇫🇷", dir: "ltr" },
  { code: "de", label: "German", nativeLabel: "Deutsch", flag: "🇩🇪", dir: "ltr" }
];
const CALCULATORS = [
  { id: "age", icon: "📅" },
  { id: "gpa", icon: "🎓" },
  { id: "bmi", icon: "⚖️" },
  { id: "mortgage", icon: "🏠" },
  { id: "compound", icon: "📈" },
  { id: "loan", icon: "💰" },
  { id: "calories", icon: "🔥" },
  { id: "geometry", icon: "📐" }
];
const en = {
  nav: {
    brand: "Calculator Pro",
    tagline: "Advanced Multi-Language Calculators"
  },
  hero: {
    title: "Professional Calculators for Every Need",
    subtitle: "Eight powerful, precision-built calculators with full multi-language support. Calculate age, GPA, BMI, mortgage payments, compound interest, loans, calories, and geometry — all in one place.",
    cta: "Explore Calculators"
  },
  languageSwitcher: {
    label: "Language"
  },
  cookie: {
    message: 'We use cookies to improve your experience and serve personalized Google AdSense ads. By clicking "Accept All", you consent to our use of cookies.',
    acceptAll: "Accept All",
    decline: "Essential Only",
    privacyLink: "Read our Privacy Policy"
  },
  footer: {
    rights: "All rights reserved.",
    description: "Calculator Pro provides free, professional-grade calculation tools with full multi-language support for users worldwide.",
    columns: { calculators: "Calculators", pages: "Pages", legal: "Legal" },
    links: {
      home: "Home",
      about: "About",
      privacy: "Privacy Policy",
      contact: "Contact",
      terms: "Terms of Service",
      disclaimer: "Disclaimer",
      blog: "Blog"
    }
  },
  pages: {
    blogTitle: "Educational Blog",
    blogSubtitle: "In-depth articles on math, finance, health, and calculation tools to enhance your knowledge.",
    backToBlog: "Back to Blog",
    readMore: "Read More",
    faqTitle: "Frequently Asked Questions",
    contactTitle: "Contact Us",
    contactSubtitle: "We welcome your questions, suggestions, and feedback. Fill out the form below and we will get back to you as soon as possible.",
    lastUpdated: "Last updated"
  },
  calculators: {
    age: {
      name: "Age & Date Calculator",
      shortDesc: "Calculate exact age, convert Hijri-Gregorian dates, find your zodiac sign.",
      description: "Calculate exact age in years, months, and days. Convert between Hijri and Gregorian calendars, discover your birth weekday, days until your next birthday, and zodiac sign."
    },
    gpa: {
      name: "GPA Calculator",
      shortDesc: "Track courses, credits, and grades to compute semester and cumulative GPA.",
      description: "A dynamic academic tracker. Input multiple courses, credits, and letter grades to compute your semester and cumulative GPA in real-time."
    },
    bmi: {
      name: "BMI & Ideal Weight Calculator",
      shortDesc: "Calculate BMI with metric or imperial units and a color-coded gauge.",
      description: "Supports metric (cm/kg) and imperial (lbs/inches) units with a visual color-coded gauge. Displays BMI classification and suggests an ideal weight range."
    },
    mortgage: {
      name: "Mortgage Calculator",
      shortDesc: "Calculate monthly payments, total interest, and view amortization schedules.",
      description: "Enter property price, down payment, interest rate, and loan term. Get monthly payment, total interest, and a full amortization schedule."
    },
    compound: {
      name: "Compound Interest Calculator",
      shortDesc: "Project future wealth growth with initial investment and monthly contributions.",
      description: "Input initial investment, monthly contributions, annual interest rate, and years to project your future wealth growth over time."
    },
    loan: {
      name: "Loan Calculator",
      shortDesc: "Generic EMI calculator with total payment breakdown.",
      description: "A versatile EMI calculator. Enter loan amount, interest rate, and term to get your monthly payment and a complete breakdown."
    },
    calories: {
      name: "Calories & Macro Calculator",
      shortDesc: "Calculate daily caloric needs based on activity level and weight goals.",
      description: "Determine your daily caloric needs based on activity level and weight goals, with a macro breakdown for protein, carbs, and fats."
    },
    geometry: {
      name: "Area & Geometry Calculator",
      shortDesc: "Quick area calculator for major geometric shapes.",
      description: "Calculate the area and perimeter of major geometric shapes including rectangles, triangles, circles, trapezoids, parallelograms, and squares."
    }
  },
  age: {
    title: "Age & Date Calculator",
    birthDate: "Birth Date",
    targetDate: "Target Date",
    calculate: "Calculate Age",
    results: {
      age: "Your Age",
      years: "Years",
      months: "Months",
      days: "Days",
      totalDays: "Total Days",
      totalWeeks: "Total Weeks",
      totalMonths: "Total Months",
      birthWeekday: "Day of Birth",
      daysToBirthday: "Days to Next Birthday",
      zodiacSign: "Zodiac Sign",
      zodiacSymbol: "Symbol"
    },
    hijriConverter: {
      title: "Hijri ↔ Gregorian Converter",
      fromGregorian: "Gregorian → Hijri",
      fromHijri: "Hijri → Gregorian",
      gregorianDate: "Gregorian Date",
      hijriDate: "Hijri Date",
      result: "Result",
      convert: "Convert"
    },
    zodiacs: ["Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"],
    weekdays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  },
  gpa: {
    title: "GPA Calculator",
    courseName: "Course Name",
    credits: "Credits",
    grade: "Grade",
    addCourse: "Add Course",
    removeCourse: "Remove",
    semesterGPA: "Semester GPA",
    cumulativeGPA: "Cumulative GPA",
    totalCredits: "Total Credits",
    emptyState: "Add your first course to start calculating your GPA.",
    gradeScale: "Grade Scale",
    grades: {
      "A+": "A+ (4.0)",
      "A": "A (4.0)",
      "A-": "A- (3.7)",
      "B+": "B+ (3.3)",
      "B": "B (3.0)",
      "B-": "B- (2.7)",
      "C+": "C+ (2.3)",
      "C": "C (2.0)",
      "C-": "C- (1.7)",
      "D+": "D+ (1.3)",
      "D": "D (1.0)",
      "F": "F (0.0)"
    }
  },
  bmi: {
    title: "BMI & Ideal Weight Calculator",
    unitSystem: "Unit System",
    metric: "Metric (cm/kg)",
    imperial: "Imperial (ft/lbs)",
    height: "Height",
    weight: "Weight",
    feet: "Feet",
    inches: "Inches",
    lbs: "Pounds",
    cm: "cm",
    kg: "kg",
    calculate: "Calculate BMI",
    yourBMI: "Your BMI",
    classification: "Classification",
    idealWeight: "Ideal Weight Range",
    classifications: {
      underweight: "Underweight",
      normal: "Normal Weight",
      overweight: "Overweight",
      obese: "Obese"
    }
  },
  mortgage: {
    title: "Mortgage Calculator",
    propertyPrice: "Property Price",
    downPayment: "Down Payment",
    interestRate: "Annual Interest Rate (%)",
    loanTerm: "Loan Term",
    years: "Years",
    calculate: "Calculate Mortgage",
    monthlyPayment: "Monthly Payment",
    totalInterest: "Total Interest Paid",
    totalPaid: "Total Amount Paid",
    loanAmount: "Loan Amount",
    amortization: "Amortization Schedule",
    month: "Month",
    principal: "Principal",
    interest: "Interest",
    balance: "Remaining Balance",
    payment: "Payment"
  },
  compound: {
    title: "Compound Interest Calculator",
    initialInvestment: "Initial Investment",
    monthlyContribution: "Monthly Contribution",
    annualRate: "Annual Interest Rate (%)",
    years: "Investment Period (Years)",
    calculate: "Calculate Growth",
    futureValue: "Future Value",
    totalContributions: "Total Contributions",
    totalInterest: "Total Interest Earned",
    growthChart: "Growth Projection",
    year: "Year",
    balance: "Balance"
  },
  loan: {
    title: "Loan Calculator",
    loanAmount: "Loan Amount",
    interestRate: "Annual Interest Rate (%)",
    loanTerm: "Loan Term",
    months: "Months",
    years: "Years",
    calculate: "Calculate Loan",
    monthlyPayment: "Monthly Payment (EMI)",
    totalPayment: "Total Payment",
    totalInterest: "Total Interest",
    breakdown: "Payment Breakdown"
  },
  calories: {
    title: "Calories & Macro Calculator",
    gender: "Gender",
    male: "Male",
    female: "Female",
    age: "Age",
    weight: "Weight (kg)",
    height: "Height (cm)",
    activityLevel: "Activity Level",
    goal: "Weight Goal",
    calculate: "Calculate Calories",
    dailyCalories: "Daily Caloric Needs",
    bmr: "Basal Metabolic Rate (BMR)",
    tdee: "Total Daily Energy Expenditure (TDEE)",
    protein: "Protein",
    carbs: "Carbohydrates",
    fats: "Fats",
    activityLevels: {
      sedentary: "Sedentary (little or no exercise)",
      light: "Lightly Active (1-3 days/week)",
      moderate: "Moderately Active (3-5 days/week)",
      active: "Very Active (6-7 days/week)",
      veryActive: "Extra Active (physical job + exercise)"
    },
    goals: {
      lose: "Lose Weight",
      maintain: "Maintain Weight",
      gain: "Gain Weight"
    }
  },
  geometry: {
    title: "Area & Geometry Calculator",
    selectShape: "Select a Shape",
    rectangle: "Rectangle",
    triangle: "Triangle",
    circle: "Circle",
    trapezoid: "Trapezoid",
    parallelogram: "Parallelogram",
    square: "Square",
    calculate: "Calculate",
    area: "Area",
    perimeter: "Perimeter",
    length: "Length",
    width: "Width",
    base: "Base",
    height: "Height",
    radius: "Radius",
    side: "Side",
    sideA: "Side A",
    sideB: "Side B"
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
- **DIY Triangular Shelves:** Building a triangular shelf? Select "Triangle", enter the base and height to get the area, and use the perimeter to estimate the trim length needed for the edges.`
  }
};
const ar = {
  nav: {
    brand: "حاسبة برو",
    tagline: "حواسب متقدمة متعددة اللغات"
  },
  hero: {
    title: "حواسب احترافية لكل احتياجاتك",
    subtitle: "ثماني حواسب قوية ومبنية بدقة مع دعم كامل للغات متعددة. احسب العمر، المعدل التراكمي، مؤشر كتلة الجسم، أقساط الرهن العقاري، الفائدة المركبة، القروض، السعرات الحرارية، والأشكال الهندسية — كل ذلك في مكان واحد.",
    cta: "استكشف الحواسب"
  },
  languageSwitcher: {
    label: "اللغة"
  },
  cookie: {
    message: 'نستخدم ملفات تعريف الارتباط لتحسين تجربتك وعرض إعلانات مخصصة من Google AdSense. بالنقر على "قبول الكل"، فإنك توافق على استخدامنا لملفات تعريف الارتباط.',
    acceptAll: "قبول الكل",
    decline: "الأساسيات فقط",
    privacyLink: "اقرأ سياسة الخصوصية"
  },
  footer: {
    rights: "جميع الحقوق محفوظة.",
    description: "تقدم حاسبة برو أدوات حساب مجانية بمستوى احترافي مع دعم كامل للغات متعددة للمستخدمين حول العالم.",
    columns: { calculators: "الحاسبات", pages: "الصفحات", legal: "قانوني" },
    links: {
      home: "الرئيسية",
      about: "من نحن",
      privacy: "سياسة الخصوصية",
      contact: "اتصل بنا",
      terms: "شروط الاستخدام",
      disclaimer: "إخلاء مسؤولية",
      blog: "المدونة"
    }
  },
  pages: {
    blogTitle: "المدونة التعليمية",
    blogSubtitle: "مقالات تعليمية مفصلة عن الرياضيات والتمويل والصحة والأدوات الحسابية لتعزيز معرفتك وفهمك.",
    backToBlog: "العودة إلى المدونة",
    readMore: "اقرأ المزيد",
    faqTitle: "الأسئلة الشائعة",
    contactTitle: "اتصل بنا",
    contactSubtitle: "نرحب بأسئلتك واقتراحاتك وملاحظاتك. املأ النموذج أدناه وسنرد عليك في أقرب وقت ممكن.",
    lastUpdated: "آخر تحديث"
  },
  calculators: {
    age: {
      name: "حاسبة العمر والتاريخ",
      shortDesc: "احسب عمرك بدقة، حوّل بين التواريخ الهجرية والميلادية، واكتشف برجك.",
      description: "احسب عمرك بالسنوات والأشهر والأيام بدقة. حوّل بين التقويمين الهجري والميلادي، واكتشف يوم ولادتك في الأسبوع، والأيام المتبقية حتى عيد ميلادك القادم، وبرجك الفلكي."
    },
    gpa: {
      name: "حاسبة المعدل التراكمي",
      shortDesc: "تابع المواد والساعات المعتمدة والدرجات لحساب المعدل الفصلي والتراكمي.",
      description: "أداة أكاديمية ديناميكية. أدخل مواد متعددة وساعاتها المعتمدة ودرجاتها لحساب معدلك الفصلي والتراكمي في الوقت الفعلي."
    },
    bmi: {
      name: "حاسبة مؤشر كتلة الجسم والوزن المثالي",
      shortDesc: "احسب مؤشر كتلة الجسم بوحدات مترية أو إمبراطورية مع مقياس ملوّن.",
      description: "يدعم الوحدات المترية (سم/كجم) والإمبراطورية (رطل/إنش) مع مقياس بصري ملوّن. يعرض تصنيف مؤشر كتلة الجسم ويقترح نطاق الوزن المثالي."
    },
    mortgage: {
      name: "حاسبة الرهن العقاري",
      shortDesc: "احسب الدفعات الشهرية وإجمالي الفائدة واطلع على جدول الإطفاء.",
      description: "أدخل سعر العقار والدفع المقدم وسعر الفائدة ومدة القرض. احصل على الدفعة الشهرية وإجمالي الفائدة وجدول إطفاء كامل."
    },
    compound: {
      name: "حاسبة الفائدة المركبة",
      shortDesc: "توقع نمو ثروتك المستقبلية مع الاستثمار الأولي والمساهمات الشهرية.",
      description: "أدخل الاستثمار الأولي والمساهمة الشهرية وسعر الفائدة السنوي وعدد السنوات لتوقع نمو ثروتك المستقبلية مع مرور الوقت."
    },
    loan: {
      name: "حاسبة القروض",
      shortDesc: "حاسبة قسط شهري عامة مع تفصيل إجمالي الدفع.",
      description: "حاسبة أقساط شهرية متعددة الاستخدامات. أدخل مبلغ القرض وسعر الفائدة والمدة للحصول على دفعتك الشهرية وتفصيل كامل."
    },
    calories: {
      name: "حاسبة السعرات والعناصر الغذائية",
      shortDesc: "احسب احتياجك اليومي من السعرات بناءً على مستوى النشاط وأهداف الوزن.",
      description: "حدد احتياجك اليومي من السعرات بناءً على مستوى نشاطك وأهداف وزنك، مع تفصيل العناصر الغذائية الكبرى للبروتين والكربوهيدرات والدهون."
    },
    geometry: {
      name: "حاسبة المساحة والأشكال الهندسية",
      shortDesc: "حاسبة مساحة سريعة للأشكال الهندسية الرئيسية.",
      description: "احسب المساحة والمحيط للأشكال الهندسية الرئيسية بما في ذلك المستطيل والمثلث والدائرة وشبه المنحرف ومتوازي الأضلاع والمربع."
    }
  },
  age: {
    title: "حاسبة العمر والتاريخ",
    birthDate: "تاريخ الميلاد",
    targetDate: "التاريخ المستهدف",
    calculate: "احسب العمر",
    results: {
      age: "عمرك",
      years: "سنوات",
      months: "أشهر",
      days: "أيام",
      totalDays: "إجمالي الأيام",
      totalWeeks: "إجمالي الأسابيع",
      totalMonths: "إجمالي الأشهر",
      birthWeekday: "يوم الولادة",
      daysToBirthday: "الأيام حتى عيد الميلاد القادم",
      zodiacSign: "البرج الفلكي",
      zodiacSymbol: "الرمز"
    },
    hijriConverter: {
      title: "محول هجري ↔ ميلادي",
      fromGregorian: "ميلادي ← هجري",
      fromHijri: "هجري ← ميلادي",
      gregorianDate: "التاريخ الميلادي",
      hijriDate: "التاريخ الهجري",
      result: "النتيجة",
      convert: "تحويل"
    },
    zodiacs: ["الجدي", "الدلو", "الحوت", "الحمل", "الثور", "الجوزاء", "السرطان", "الأسد", "العذراء", "الميزان", "العقرب", "القوس"],
    weekdays: ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"]
  },
  gpa: {
    title: "حاسبة المعدل التراكمي",
    courseName: "اسم المادة",
    credits: "الساعات المعتمدة",
    grade: "الدرجة",
    addCourse: "إضافة مادة",
    removeCourse: "إزالة",
    semesterGPA: "المعدل الفصلي",
    cumulativeGPA: "المعدل التراكمي",
    totalCredits: "إجمالي الساعات المعتمدة",
    emptyState: "أضف مادتك الأولى لبدء حساب معدلك التراكمي.",
    gradeScale: "مقياس الدرجات",
    grades: {
      "A+": "A+ (4.0)",
      "A": "A (4.0)",
      "A-": "A- (3.7)",
      "B+": "B+ (3.3)",
      "B": "B (3.0)",
      "B-": "B- (2.7)",
      "C+": "C+ (2.3)",
      "C": "C (2.0)",
      "C-": "C- (1.7)",
      "D+": "D+ (1.3)",
      "D": "D (1.0)",
      "F": "F (0.0)"
    }
  },
  bmi: {
    title: "حاسبة مؤشر كتلة الجسم والوزن المثالي",
    unitSystem: "نظام الوحدات",
    metric: "متري (سم/كجم)",
    imperial: "إمبراطوري (قدم/رطل)",
    height: "الطول",
    weight: "الوزن",
    feet: "أقدام",
    inches: "إنش",
    lbs: "رطل",
    cm: "سم",
    kg: "كجم",
    calculate: "احسب مؤشر كتلة الجسم",
    yourBMI: "مؤشر كتلة جسمك",
    classification: "التصنيف",
    idealWeight: "نطاق الوزن المثالي",
    classifications: {
      underweight: "نقص الوزن",
      normal: "وزن طبيعي",
      overweight: "زيادة الوزن",
      obese: "سمنة"
    }
  },
  mortgage: {
    title: "حاسبة الرهن العقاري",
    propertyPrice: "سعر العقار",
    downPayment: "الدفع المقدم",
    interestRate: "سعر الفائدة السنوي (%)",
    loanTerm: "مدة القرض",
    years: "سنوات",
    calculate: "احسب الرهن العقاري",
    monthlyPayment: "الدفعة الشهرية",
    totalInterest: "إجمالي الفائدة المدفوعة",
    totalPaid: "إجمالي المبلغ المدفوع",
    loanAmount: "مبلغ القرض",
    amortization: "جدول الإطفاء",
    month: "الشهر",
    principal: "أصل القرض",
    interest: "الفائدة",
    balance: "الرصيد المتبقي",
    payment: "الدفعة"
  },
  compound: {
    title: "حاسبة الفائدة المركبة",
    initialInvestment: "الاستثمار الأولي",
    monthlyContribution: "المساهمة الشهرية",
    annualRate: "سعر الفائدة السنوي (%)",
    years: "فترة الاستثمار (سنوات)",
    calculate: "احسب النمو",
    futureValue: "القيمة المستقبلية",
    totalContributions: "إجمالي المساهمات",
    totalInterest: "إجمالي الفائدة المكتسبة",
    growthChart: "توقعات النمو",
    year: "السنة",
    balance: "الرصيد"
  },
  loan: {
    title: "حاسبة القروض",
    loanAmount: "مبلغ القرض",
    interestRate: "سعر الفائدة السنوي (%)",
    loanTerm: "مدة القرض",
    months: "أشهر",
    years: "سنوات",
    calculate: "احسب القرض",
    monthlyPayment: "القسط الشهري",
    totalPayment: "إجمالي الدفع",
    totalInterest: "إجمالي الفائدة",
    breakdown: "تفصيل الدفع"
  },
  calories: {
    title: "حاسبة السعرات والعناصر الغذائية",
    gender: "الجنس",
    male: "ذكر",
    female: "أنثى",
    age: "العمر",
    weight: "الوزن (كجم)",
    height: "الطول (سم)",
    activityLevel: "مستوى النشاط",
    goal: "هدف الوزن",
    calculate: "احسب السعرات",
    dailyCalories: "الاحتياج اليومي من السعرات",
    bmr: "معدل الأيض الأساسي (BMR)",
    tdee: "إجمالي إنفاق الطاقة اليومي (TDEE)",
    protein: "البروتين",
    carbs: "الكربوهيدرات",
    fats: "الدهون",
    activityLevels: {
      sedentary: "خامل (قليل أو لا تمرين)",
      light: "نشط قليلاً (1-3 أيام/أسبوع)",
      moderate: "نشط بشكل معتدل (3-5 أيام/أسبوع)",
      active: "نشط جداً (6-7 أيام/أسبوع)",
      veryActive: "نشط للغاية (عمل بدني + تمرين)"
    },
    goals: {
      lose: "فقدان الوزن",
      maintain: "الحفاظ على الوزن",
      gain: "زيادة الوزن"
    }
  },
  geometry: {
    title: "حاسبة المساحة والأشكال الهندسية",
    selectShape: "اختر شكلاً",
    rectangle: "مستطيل",
    triangle: "مثلث",
    circle: "دائرة",
    trapezoid: "شبه منحرف",
    parallelogram: "متوازي أضلاع",
    square: "مربع",
    calculate: "احسب",
    area: "المساحة",
    perimeter: "المحيط",
    length: "الطول",
    width: "العرض",
    base: "القاعدة",
    height: "الارتفاع",
    radius: "نصف القطر",
    side: "الضلع",
    sideA: "الضلع أ",
    sideB: "الضلع ب"
  },
  seoGuides: {
    age: `## حاسبة العمر والتاريخ — الدليل الكامل

### ما هي حاسبة العمر والتاريخ؟

حاسبة العمر والتاريخ هي أداة دقيقة مصممة لحساب عمرك بالسنوات والأشهر والأيام بدقة من تاريخ ميلادك إلى أي تاريخ مستهدف. إلى جانب حساب العمر البسيط، تقوم هذه الأداة أيضاً بتحويل التواريخ بين التقويم الهجري (الإسلامي القمري) والميلادي (الشمسي)، وتحديد يوم الأسبوع الذي وُلدت فيه، وعدّ الأيام المتبقية حتى عيد ميلادك القادم، وتحديد برجك الفلكي بناءً على تاريخ ميلادك. تعتبر هذه الأداة شاملة لأنها تجمع عدة وظائف متعلقة بالتاريخ في واجهة واحدة سهلة الاستخدام، مما يجعلها مفيدة للاستخدام الشخصي والرسمي على حد سواء.

### لماذا تهمك هذه الأداة؟

معرفة عمرك بالضبط مفيدة لأكثر من مجرد الاحتفال بعيد الميلاد. فهي ضرورية للوثائق القانونية وطلبات التأشيرات وحسابات التأمين وتخطيط التقاعد والتحقق من الأهلية لبرامج مختلفة. يُعد المحول الهجري-الميلادي ذا قيمة خاصة للمستخدمين في البلدان الإسلامية أو أولئك الذين يعملون عبر كلا النظامين الزمنيين، حيث تُستخدم التواريخ الهجرية في العديد من المعاملات الرسمية والدينية. إن فهم برجك الفلكي يمثل اهتماماً ثقافياً شائعاً، بينما تضيف معرفة يوم الأسبوع الذي وُلدت فيه تفصيلاً شخصياً ممتعاً. كما أن حساب الأيام المتبقية حتى عيد ميلادك القادم يساعدك في تخطيط المناسبات والاحتفالات مقدماً.

### الصيغة الرياضية

يعمل حساب العمر بمقارنة تاريخ الميلاد بالتاريخ المستهدف:

1. **السنوات** = السنة المستهدفة − سنة الميلاد (اطرح 1 إذا لم يكن عيد الميلاد قد حدث بعد هذا العام)
2. **الأشهر** = الأشهر المتبقية بعد احتساب السنوات الكاملة
3. **الأيام** = الأيام المتبقية بعد احتساب الأشهر الكاملة

**مثال عملي:** إذا كان تاريخ ميلادك هو 15 مارس 1995، والتاريخ المستهدف هو 10 سبتمبر 2026:
- السنوات: 2026 − 1995 = 31، وقد مرّ 15 مارس، فالسنوات الكاملة = 31
- الأشهر: من 15 مارس إلى 10 سبتمبر = 5 أشهر كاملة (أبريل، مايو، يونيو، يوليو، أغسطس)
- الأيام: 10 سبتمبر − باقي 15 مارس = 26 يوماً (بعد احتساب الأشهر)
- إجمالي الأيام = 31 × 365 + أيام الكبيسة ≈ 11,510 يوماً

بالنسبة للتحويل الهجري، فإن التقويم الهجري تقويم قمري يضم 354 أو 355 يوماً في السنة. يستخدم التحويل التقريبي النسبة: **1 سنة ميلادية ≈ 1.03069 سنة هجرية**. وهذا يعني أن السنة الهجرية أقصر من السنة الميلادية بحوالي 11 يوماً، ولذلك تتقدم التواريخ الهجرية بالنسبة للمواقع الثابتة في التقويم الميلادي كل عام.

### نصائح عملية

- تحقق دائماً من إدخال تاريخ ميلادك — فرق يوم واحد قد يغير نتائج يوم الأسبوع والبرج الفلكي.
- استخدم المحول الهجري للمناسبات الإسلامية والمناسبات الدينية والوثائق الرسمية في بلدان مثل السعودية والإمارات.
- ميزة "الأيام حتى عيد الميلاد القادم" رائعة لتخطيط الاحتفالات أو تتبع المناسبات المهمة.
- يُحدد برجك الفلكي بالشهر واليوم من الميلاد، وليس السنة — فهو يبقى ثابتاً طوال حياتك.
- عند استخدام المحول للوثائق الرسمية، تحقق من النتيجة مع تقويم معتمد لأن هناك اختلافاً بسيطاً بين طرق الحساب المختلفة.
- يمكنك استخدام حاسبة العمر لحساب الفترة بين أي تاريخين، وليس بالضرورة تاريخ ميلادك فقط، مما يجعلها مفيدة لحساب مدة العقود أو المشاريع.`,
    gpa: `## حاسبة المعدل التراكمي — الدليل الكامل

### ما هي حاسبة المعدل التراكمي؟

حاسبة المعدل التراكمي (GPA) هي أداة أكاديمية ديناميكية تتيح للطلاب إدخال مواد متعددة وساعاتها المعتمدة ودرجاتها الحروفية لحساب المعدل الفصلي والتراكمي في الوقت الفعلي. تدعم الحاسبة مقياس الدرجات القياسي 4.0 الذي تستخدمه معظم الجامعات والكليات حول العالم. تتميز هذه الأداة بقدرتها على تحديث المعدل تلقائياً كلما أضفت أو عدّلت مادة، مما يمنحك صورة فورية ومستمرة عن أدائك الأكاديمي دون الحاجة إلى حسابات يدوية معقدة.

### لماذا تهمك هذه الأداة؟

يُعد معدلك التراكمي أحد أهم المقاييس في مسيرتك الأكاديمية. فهو يحدد وضعك الأكاديمي وأهليتك للمنح الدراسية والقبول في الدراسات العليا وحتى فرص العمل في المجالات التنافسية. إن تتبع معدلك طوال الفصل الدراسي يساعدك على فهم كيف تؤثر كل درجة في أدائك العام ويحفزك على الحفاظ على مستواك أو تحسينه. كما أن العديد من أصحاب العمل يطلبون معرفة المعدل التراكمي عند التقدم للوظائف الأولى، خاصة في المجالات الهندسية والمالية والطبية، مما يجعل الحفاظ على معدل جيد استثماراً في مستقبلك المهني.

### الصيغة الرياضية

يُحسب المعدل التراكمي كمتوسط مرجح لنقاط الدرجات:

**المعدل = Σ (نقاط الدرجة × الساعات المعتمدة) ÷ Σ الساعات المعتمدة**

حيث تمثل نقاط الدرجة القيمة العددية لكل درجة حروفية على مقياس 4.0، وتمثل الساعات المعتمدة وزن المادة في حساب المعدل الإجمالي. كلما زادت الساعات المعتمدة لمادة ما، زاد تأثيرها على المعدل النهائي.

**مثال عملي:** لنفترض أن لديك ثلاث مواد:
- الرياضيات: 4 ساعات معتمدة، درجة A (4.0) ← 4.0 × 4 = 16.0
- الإنجليزية: 3 ساعات معتمدة، درجة B+ (3.3) ← 3.3 × 3 = 9.9
- التاريخ: 3 ساعات معتمدة، درجة A− (3.7) ← 3.7 × 3 = 11.1

إجمالي نقاط الدرجات = 16.0 + 9.9 + 11.1 = 37.0
إجمالي الساعات المعتمدة = 4 + 3 + 3 = 10
المعدل = 37.0 ÷ 10 = **3.70**

هذا يعني أن المعدل التراكمي 3.70 يُصنّف في فئة الامتياز في معظم الجامعات، وهو ما يفتح أبواباً للمنح الدراسية وفرص الدراسات العليا.

### نصائح عملية

- أدخل جميع موادك في بداية الفصل لتوقع معدلك قبل الامتحانات النهائية، وخطط للجهد المطلوب في كل مادة.
- استخدم ميزة المعدل التراكمي بإدراج مواد الفصول السابقة للحصول على صورة كاملة عن مسيرتك الأكاديمية.
- تذكر أن المواد ذات الساعات المعتمدة الأعلى لها تأثير أكبر على معدلك — أعطها الأولوية في وقت الدراسة والجهد.
- تحقق من مقياس الدرجات الخاص بمؤسستك، لأن بعضها يستخدم الدرجات الإضافية والناقصة بشكل مختلف، وبعضها يستخدم مقياس 5.0 بدلاً من 4.0.
- إذا كانت درجتك في مادة ما على الحدود بين فئتين، فإن التحسن البسيط في الامتحان النهائي قد يرفع درجتك الحرفية وبالتالي معدلك بشكل ملحوظ.
- احتفظ بسجل لدرجاتك في كل فصل حتى تتمكن من تتبع تطور معدلك التراكمي على مدار سنوات دراستك.`,
    bmi: `## حاسبة مؤشر كتلة الجسم والوزن المثالي — الدليل الكامل

### ما هي حاسبة مؤشر كتلة الجسم والوزن المثالي؟

حاسبة مؤشر كتلة الجسم (BMI) والوزن المثالي هي أداة لتقييم الصحة تحسب مؤشر كتلة جسمك باستخدام وحدات مترية (سنتيمتر/كيلوجرام) أو إمبراطورية (قدم/رطل). توفر مقياساً بصرياً ملوّناً يُظهر تصنيف مؤشر كتلة جسمك وتقترح نطاق وزن صحي مثالي بناءً على طولك. تعتبر هذه الأداة من أبسط وأسرع الطرق للحصول على تقييم أولي لوزنك بالنسبة لطولك، وهي مناسبة للاستخدام اليومي في المنزل دون الحاجة إلى زيارة العيادة أو استخدام معدات متخصصة.

### لماذا تهمك هذه الأداة؟

يُعد مؤشر كتلة الجسم أداة فحص شائعة لتحديد ما إذا كان الشخص يعاني من نقص الوزن أو في وزن صحي أو يعاني من زيادة الوزن أو السمنة. ورغم أنه ليس أداة تشخيصية، إلا أنه يقدم لمحة سريعة ومفيدة عن وزنك بالنسبة لطولك. إن الحفاظ على مؤشر كتلة جسم صحي يرتبط بانخفاض خطر الإصابة بأمراض مزمنة مثل أمراض القلب والسكري من النوع الثاني وارتفاع ضغط الدم وبعض أنواع السرطان. كما أن معرفة نطاق الوزن المثالي يساعدك على وضع أهداف واقعية لخطة التغذية واللياقة البدنية، ويتيح لك تتبع تقدمك نحو وزن أكثر صحة بطريقة منظمة ومدروسة.

### الصيغة الرياضية

**متري:** مؤشر كتلة الجسم = الوزن (كجم) ÷ الطول (م)²

**إمبراطوري:** مؤشر كتلة الجسم = 703 × الوزن (رطل) ÷ الطول (إنش)²

تستخدم الصيغة المترية الوحدات الدولية المعتمدة في معظم دول العالم، بينما تستخدم الصيغة الإمبراطورية الوحدات الشائعة في الولايات المتحدة وبعض الدول الأخرى. الثابت 703 في الصيغة الإمبراطورية يحول النتيجة إلى نفس المقياس المستخدم في الصيغة المترية.

**مثال عملي (متري):** إذا كان وزنك 70 كجم وطولك 175 سم (1.75 م):
- مؤشر كتلة الجسم = 70 ÷ (1.75)² = 70 ÷ 3.0625 = **22.86**
- التصنيف: وزن طبيعي (18.5–24.9)

**نطاق الوزن المثالي** لطول 1.75 م:
- الحد الأدنى: 18.5 × 3.0625 = 56.7 كجم
- الحد الأقصى: 24.9 × 3.0625 = 76.3 كجم

هذا يعني أن الشخص الذي طوله 1.75 متر يُعتبر في نطاق الوزن الصحي إذا كان وزنه بين 56.7 و 76.3 كجم.

### نصائح عملية

- لا يفرّق مؤشر كتلة الجسم بين العضلات والدهون — قد يكون لدى الرياضيين مؤشر مرتفع لكنهم بصحة تامة، لأن العضلات أكثر كثافة من الدهون.
- استخدم نطاق الوزن المثالي كدليل، وليس هدفاً صارماً — فتكوين الجسم ونسبة الدهون أهم من رقم واحد على الميزان.
- ادمج مؤشر كتلة الجسم مع قياس محيط الخصر للحصول على صورة صحية أكثر اكتمالاً، لأن الدهون حول الخصر أكثر خطورة على الصحة من الدهون في مناطق أخرى.
- إذا كان مؤشر كتلة جسمك خارج النطاق الطبيعي، استشر أخصائي رعاية صحية للحصول على نصائح شخصية قبل البدء في أي خطة لفقدان أو زيادة الوزن.
- تذكر أن مؤشر كتلة الجسم قد لا يكون دقيقاً للحوامل وكبار السن والأطفال، حيث توجد معايير خاصة لهذه الفئات.
- راجع مؤشر كتلة جسمك كل بضعة أشهر بدلاً من التركيز على التغيرات اليومية الطبيعية في الوزن.`,
    mortgage: `## حاسبة الرهن العقاري — الدليل الكامل

### ما هي حاسبة الرهن العقاري؟

حاسبة الرهن العقاري هي أداة مالية تحسب دفعتك الشهرية للرهن العقاري بناءً على سعر العقار والدفع المقدم وسعر الفائدة السنوي ومدة القرض. كما تحسب إجمالي الفائدة المدفوعة طوال عمر القرض وتُنشئ جدول إطفاء كاملاً يُظهر كيف تُقسم كل دفعة بين أصل القرض والفائدة. يُعد جدول الإطفاء من أهم ميزات هذه الحاسبة لأنه يكشف كيف يتغير توزيع كل دفعة بين أصل القرض والفائدة بمرور الوقت، حيث تكون معظم الدفعة الأولى فائدة، بينما يزداد نصيب أصل القرض تدريجياً في الدفعات اللاحقة.

### لماذا تهمك هذه الأداة؟

شراء منزل هو أحد أكبر القرارات المالية التي سيتخذها معظم الناس في حياتهم. إن فهم دفعتك الشهرية يساعدك على إعداد الميزانية بفعالية ومقارنة عروض القروض وتحديد مقدار المنزل الذي يمكنك تحمله حقاً. يكشف جدول الإطفاء مقدار الفائدة التي تدفعها بمرور الوقت وكيف يمكن للدفعات الإضافية أن توفر عليك آلاف الدولارات على مدى عمر القرض. كما أن هذه الحاسبة تساعدك على فهم العلاقة بين الدفع المقدم وسعر الفائدة ومدة القرض والتأثير المشترك لهذه المتغيرات على دفعتك الشهرية وإجمالي تكلفة القرض، مما يمنحك القدرة على اتخاذ قرار شراء مدروس بدلاً من الاعتماد على تقديرات البنك أو العقار فقط.

### الصيغة الرياضية

تُحسب الدفعة الشهرية باستخدام صيغة إطفاء القرض القياسية:

**م = ر × [ر(1+ر)^ن] ÷ [(1+ر)^ن − 1]**

حيث:
- م = الدفعة الشهرية
- ر = مبلغ القرض (سعر العقار − الدفع المقدم)
- ر = سعر الفائدة الشهري (السعر السنوي ÷ 12 ÷ 100)
- ن = إجمالي عدد الدفعات (السنوات × 12)

**مثال عملي:** سعر العقار = 300,000 دولار، الدفع المقدم = 60,000 دولار (20%)، السعر = 5%، المدة = 30 سنة:
- ر = 240,000 دولار
- ر = 0.05 ÷ 12 = 0.004167
- ن = 360
- م = 240,000 × [0.004167 × (1.004167)^360] ÷ [(1.004167)^360 − 1]
- م ≈ **1,288.37 دولار** شهرياً
- إجمالي المدفوع = 1,288.37 × 360 = 463,813 دولار
- إجمالي الفائدة = 463,813 − 240,000 = **223,813 دولار**

لاحظ أن إجمالي الفائدة المدفوعة على مدى 30 سنة يقارب مبلغ القرض نفسه تقريباً، مما يُظهر حجم التكلفة الحقيقية للتمويل العقاري طويل الأجل.

### نصائح عملية

- الدفع المقدم الأكبر يقلل مبلغ القرض وقد يُلغي تأمين الرهن العقاري الخاص (PMI)، مما يوفر مئات الدولارات شهرياً.
- حتى الفروق الصغيرة في سعر الفائدة تتراكم بشكل كبير على مدى 30 سنة — قارن بين عدة عروض من بنوك مختلفة قبل اتخاذ القرار.
- دفع دفعة إضافية واحدة سنوياً يمكن أن يختصر سنوات من رهنك العقاري ويوفر آلاف الدولارات في الفائدة.
- استخدم جدول الإطفاء لرؤية متى يرتفع رصيدك بشكل ملحوظ، ولتحديد ما إذا كان من المفيد إعادة التمويل عند انخفاض الأسعار.
- ضع في حسابك التكاليف الإضافية مثل الضرائب العقارية والتأمين ورسوم الجمعية السكنية عند تقدير التكلفة الإجمالية للملكية.
- قم بمحاكاة سيناريوهات مختلفة قبل التوقيع على القرض لفهم التزامك المالي الحقيقي على المدى الطويل.`,
    compound: `## حاسبة الفائدة المركبة — الدليل الكامل

### ما هي حاسبة الفائدة المركبة؟

تقوم حاسبة الفائدة المركبة بتوقع القيمة المستقبلية لاستثمار بناءً على وديعة أولية ومساهمات شهرية منتظمة وسعر فائدة سنوي ومدة استثمار. تُظهر كيف تنمو ثروتك بمرور الوقت من خلال قوة الفائدة المركبة — أي كسب عوائد ليس فقط على أصولك ولكن على الفائدة المتراكمة أيضاً. تعتبر هذه الحاسبة من أهم الأدوات المالية لأي شخص يخطط لمستقبله المالي، لأنها تجعل النمو الأسي للثروة مرئياً وقابلاً للفهم، وتساعدك على تحديد ما إذا كانت خطة الادخار أو الاستثمار الخاصة بك كافية لتحقيق أهدافك المالية على المدى الطويل.

### لماذا تهمك هذه الأداة؟

غالباً ما تُسمى الفائدة المركبة "بمعجزة العالم الثامن" بسبب تأثيرها الدراماتيكي على الثروة طويلة الأمد. إن فهم كيف تنمو المساهمات الصغيرة المنتظمة على مدى عقود هو أساس تخطيط التقاعد والادخار للكلية وأي هدف مالي طويل الأمد. تجعل هذه الحاسبة ذلك النمو مرئياً وقابلاً للتنفيذ، وتساعدك على تقدير قيمة استثماراتك المستقبلية بناءً على متغيرات قابلة للتعديل مثل مبلغ المساهمة الشهرية وسعر الفائدة المتوقع ومدة الاستثمار. كما أنها تُظهر بوضوح الفرق بين مجرد الادخار وبين الاستثمار المنتظم مع إعادة استثمار العوائد، مما يحفزك على الالتزام بخطة طويلة الأجل بدلاً من البحث عن مكاسب سريعة غير مضمونة.

### الصيغة الرياضية

تُحسب القيمة المستقبلية لاستثمار مع مساهمات شهرية كالتالي:

**القيمة المستقبلية = ر(1 + ر/ن)^(نت) + PMT × [((1 + ر/ن)^(نت) − 1) ÷ (ر/ن)]**

حيث:
- القيمة المستقبلية = القيمة المستقبلية
- ر = الاستثمار الأولي (الأصل)
- ر = سعر الفائدة السنوي (ككسر عشري)
- ن = فترات التركيب سنوياً (12 للتركيب الشهري)
- ت = عدد السنوات
- PMT = المساهمة الشهرية

الجزء الأول من الصيغة يحسب نمو الوديعة الأولية، بينما الجزء الثاني يحسب نمو المساهمات الشهرية المنتظمة مع الفائدة المركبة.

**مثال عملي:** الاستثمار الأولي = 10,000 دولار، المساهمة الشهرية = 500 دولار، السعر = 7%، السنوات = 20:
- ر = 10,000، PMT = 500، ر = 0.07، ن = 12، ت = 20
- القيمة المستقبلية = 10,000 × (1 + 0.07/12)^(12×20) + 500 × [((1 + 0.07/12)^(12×20) − 1) ÷ (0.07/12)]
- القيمة المستقبلية ≈ 10,000 × 3.970 + 500 × 254.33
- القيمة المستقبلية ≈ 39,700 + 127,165 = **166,865 دولار**
- إجمالي المساهمات = 10,000 + (500 × 240) = 130,000 دولار
- إجمالي الفائدة المكتسبة = 36,865 دولار

لاحظ أن الفائدة المكتسبة (36,865 دولار) تمثل ما يقارب 28% من إجمالي المساهمات، وهو ما يُظهر قوة التركيب على المدى الطويل.

### نصائح عملية

- ابدأ مبكراً — فكلما بدأت مبكراً، زاد الوقت المتاح للفائدة المركبة للعمل، وزاد النمو الأسي لثروتك.
- حتى المساهمات الشهرية الصغيرة تتراكم بشكل كبير على مدى 20 سنة أو أكثر، فلا تؤجل البدء بحجة قلة المبلغ المتاح.
- أعِد استثمار الأرباح والفائدة لتعظيم التركيب، بدلاً من سحبها كدخل.
- استخدم هذه الحاسبة لمقارنة سيناريوهات مختلفة قبل الالتزام بخطة استثمارية، مثل تغيير مبلغ المساهمة أو المدة أو العائد المتوقع.
- ضع في حسابك أن العائد الفعلي قد يختلف عن العائد المتوقع بسبب التقلبات السوقية والرسوم والضرائب.
- راجع خطتك الاستثمارية سنوياً وعدّل المساهمات صعوداً مع زيادة دخلك للحفاظ على وتيرة النمو نحو أهدافك.`,
    loan: `## حاسبة القروض — الدليل الكامل

### ما هي حاسبة القروض؟

حاسبة القروض هي حاسبة أقساط شهرية متعددة الاستخدامات تحسب الدفعة الشهرية لأي نوع من القروض — شخصية أو سيارات أو طلابية أو تجارية — بناءً على مبلغ القرض وسعر الفائدة السنوي ومدة القرض. تقدم تفصيلاً كاملاً لإجمالي الدفع وإجمالي الفائدة ونسبة كل دفعة التي تذهب إلى أصل القرض مقابل الفائدة. تعتبر هذه الأداة ضرورية لأي شخص يفكر في الحصول على قرض، لأنها تكشف التكلفة الحقيقية للقرض التي غالباً ما تكون أعلى بكثير من المبلغ المقترض بسبب الفائدة المتراكمة على مدى السنوات.

### لماذا تهمك هذه الأداة؟

قبل الحصول على أي قرض، من الضروري أن تفهم بالضبط ما سيكون التزامك الشهري وكم تكلفة القرض الحقيقية طوال مدته. تساعدك هذه الحاسبة على مقارنة عروض القروض واختيار المدة المناسبة وإعداد ميزانية للسداد دون مفاجآت. إنها تمكّنك من اتخاذ قرارات اقتراض مستنيرة، وتجنب القروض التي قد تثقل كاهلك بأقساط لا يمكنك تحملها. كما أن فهم تفصيل الدفع يساعدك على إدراك أن معظم الدفعات الأولى تذهب إلى الفائدة وليس إلى أصل القرض، وهو ما يُعرف بجدول الإطفاء، وهو معرفة مهمة لمن يفكرون في سداد قروضهم مبكراً أو إعادة جدولتها.

### الصيغة الرياضية

صيغة القسط الشهري هي نفسها صيغة الرهن العقاري:

**القسط الشهري = ر × [ر(1+ر)^ن] ÷ [(1+ر)^ن − 1]**

حيث:
- القسط الشهري = القسط الشهري المتساوي
- ر = مبلغ القرض (الأصل)
- ر = سعر الفائدة الشهري (السعر السنوي ÷ 12 ÷ 100)
- ن = إجمالي عدد الأقساط الشهرية

**مثال عملي:** القرض = 20,000 دولار، السعر = 8% سنوياً، المدة = 5 سنوات (60 شهراً):
- ر = 20,000
- ر = 0.08 ÷ 12 = 0.006667
- ن = 60
- القسط الشهري = 20,000 × [0.006667 × (1.006667)^60] ÷ [(1.006667)^60 − 1]
- القسط الشهري ≈ **405.53 دولار** شهرياً
- إجمالي الدفع = 405.53 × 60 = 24,332 دولار
- إجمالي الفائدة = 24,332 − 20,000 = **4,332 دولار**

هذا يعني أن القرض بقيمة 20,000 دولار سيكلفك في الواقع 24,332 دولار على مدى خمس سنوات، أي أن الفائدة تمثل أكثر من 21% من مبلغ القرض الأصلي.

### نصائح عملية

- مدة القرض الأقصر تعني دفعات شهرية أعلى لكن فائدة إجمالية أقل بكثير، لذلك اختر أقصر مدة يمكنك تحمل قسطها الشهري.
- قارن الأسعار من عدة مقرضين — حتى فرق 1% قد يوفر مئات الدولارات على مدى عمر القرض، خاصة للقروض الكبيرة.
- ضع في حسابك أي رسوم أو تأمين قد لا يظهر في سعر الفائدة المعلن، مثل رسوم الإصدار ورسوم المعالجة وتأمين القرض.
- استخدم هذه الحاسبة لاختبار سيناريوهات مختلفة قبل زيارة المقرض، لتكون على دراية بالعرض العادل.
- إذا كان لديك فائض مالي، فكر في سداد القرض مبكراً لتوفير الفائدة المتبقية، لكن تحقق أولاً من عدم وجود رسوم على السداد المبكر.
- تجنب القروض ذات الأقساط المنخفضة جداً والمدد الطويلة جداً، لأنها غالباً ما تعني فائدة إجمالية مرتفعة رغم انخفاض القسط الشهري.`,
    calories: `## حاسبة السعرات والعناصر الغذائية — الدليل الكامل

### ما هي حاسبة السعرات والعناصر الغذائية؟

تحدد حاسبة السعرات والعناصر الغذائية احتياجك اليومي من السعرات باستخدام معادلة ميفلين-سان جيور لمعدل الأيض الأساسي (BMR) وتطبق مضاعف نشاط لتقدير إجمالي إنفاق الطاقة اليومي (TDEE). ثم تُعدّل السعرات بناءً على هدف وزنك (فقدان أو حفاظ أو زيادة) وتقدم تفصيلاً للعناصر الغذائية الكبرى للبروتين والكربوهيدرات والدهون. تعتبر معادلة ميفلين-سان جيور من أدق المعادلات الحديثة لتقدير معدل الأيض الأساسي، وقد حلت محل معادلة هاريس-بينديكت القديمة في معظم التطبيقات الاحترافية لأنها أكثر دقة بالنسبة لمعظم الناس.

### لماذا تهمك هذه الأداة؟

سواء كان هدفك فقدان الوزن أو الحفاظ عليه أو زيادة الكتلة العضلية، فإن فهم احتياجك اليومي من السعرات هو أساس أي خطة تغذية فعالة. إن تناول سعرات أكثر أو أقل من اللازم قد يُفشل تقدمك ويؤدي إلى نتائج عكسية. يضمن تفصيل العناصر الغذائية حصولك على التوازن الصحيح من المغذيات لدعم أهدافك — بروتين للعضلات وكربوهيدرات للطاقة ودهون لصحة الهرمونات. كما أن فهم احتياجك الفعلي بدلاً من الاعتماد على أرقام عامة منشورة يساعدك على وضع خطة مخصصة لجسمك ونشاطك وأهدافك، مما يزيد من فرص نجاحك في الوصول إلى هدفك وتثبيت النتائج على المدى الطويل بدلاً من اتباع حميات قاسية غير مستدامة.

### الصيغة الرياضية

**معادلة ميفلين-سان جيور لمعدل الأيض الأساسي:**
- الرجال: معدل الأيض الأساسي = 10 × الوزن(كجم) + 6.25 × الطول(سم) − 5 × العمر + 5
- النساء: معدل الأيض الأساسي = 10 × الوزن(كجم) + 6.25 × الطول(سم) − 5 × العمر − 161

**إجمالي إنفاق الطاقة اليومي = معدل الأيض الأساسي × مضاعف النشاط:**
- خامل: 1.2
- نشط قليلاً: 1.375
- نشط معتدل: 1.55
- نشط جداً: 1.725
- نشط للغاية: 1.9

**تعديلات الهدف:** فقدان = إجمالي إنفاق الطاقة − 500، حفاظ = إجمالي إنفاق الطاقة، زيادة = إجمالي إنفاق الطاقة + 500

يعتمد تعديل الفقدان على القاعدة القائلة بأن 500 سعرة إضافية يومياً تعادل حوالي نصف كيلوجرام من فقدان الوزن أسبوعياً، وهو معدل صحي ومستدام.

**مثال عملي:** رجل عمره 30 سنة، 80 كجم، 180 سم، نشط معتدل:
- معدل الأيض الأساسي = 10 × 80 + 6.25 × 180 − 5 × 30 + 5 = 800 + 1125 − 150 + 5 = 1,780 سعرة
- إجمالي إنفاق الطاقة = 1,780 × 1.55 = **2,759 سعرة**
- لفقدان الوزن: 2,759 − 500 = 2,259 سعرة/يوم
- العناصر الغذائية (40% كربوهيدرات، 30% بروتين، 30% دهون):
  - البروتين: 2,259 × 0.30 ÷ 4 = 169 جم
  - الكربوهيدرات: 2,259 × 0.40 ÷ 4 = 226 جم
  - الدهون: 2,259 × 0.30 ÷ 9 = 75 جم

### نصائح عملية

- سجل تناولك للطعام لمدة أسبوع على الأقل لرؤية كيف يقارن باحتياجك المحسوب، واستخدم تطبيقات تتبع الطعام لتسهيل العملية.
- اضبط السعرات تدريجياً — فالتغييرات الكبيرة المفاجئة قد لا تكون مستدامة وتؤدي إلى تأثير الارتداد.
- البروتين هو أكثر العناصر الغذائية إشباعاً — أعطه الأولوية لفقدان الوزن لأنه يساعد على الحفاظ على الكتلة العضلية أثناء خسارة الدهون.
- أعِد الحساب كل بضعة أشهر مع تغير وزنك ومستوى نشاطك، لأن احتياجك ينخفض مع انخفاض وزنك.
- لا تقلل السعرات إلى أقل من معدل الأيض الأساسي دون إشراف طبي، لأن ذلك قد يؤثر على صحتك وتمثيلك الغذائي.
- ركز على جودة الطعام وليس فقط الكمية — فالسعرات من الخضروات والبروتينات الصحية أفضل بكثير من السعرات نفسها من السكريات والدهون المتحولة.`,
    geometry: `## حاسبة المساحة والأشكال الهندسية — الدليل الكامل

### ما هي حاسبة المساحة والأشكال الهندسية؟

حاسبة المساحة والأشكال الهندسية هي أداة عملية تحسب بسرعة مساحة ومحيط ستة أشكال هندسية شائعة: المستطيل والمثلث والدائرة وشبه المنحرف ومتوازي الأضلاع والمربع. ما عليك سوى اختيار شكل وإدخال الأبعاد المطلوبة للحصول على نتائج فورية ودقيقة. تعتبر هذه الحاسبة من الأدوات الأساسية لأي شخص يعمل في مجال يتطلب حسابات أبعاد بشكل متكرر، فهي تختصر الوقت وتقلل أخطاء الحساب اليدوي وتوفر دقة أعلى من الحاسبة العادية لأنها تطبق الصيغ الرياضية الصحيحة تلقائياً لكل شكل.

### لماذا تهمك هذه الأداة؟

تُعد حسابات الهندسة أساسية في البناء والتصميم الداخلي وتنسيق الحدائق والدهان والأرضيات ومشاريع الأعمال اليدوية التي لا حصر لها. سواء كنت تحسب مقدار الطلاء الذي تحتاجه لجدار أو مقدار الأرضية التي يجب شراؤها لغرفة أو مساحة حديقة مثلثة، فإن هذه الحاسبة توفر الوقت وتقلل الأخطاء التي قد تؤدي إلى هدر المواد أو تجاوز الميزانية. كما أنها مفيدة للطلاب الذين يتعلمون الهندسة في المدرسة أو الجامعة، لأنها تتيح لهم التحقق من إجاباتهم وفهم العلاقة بين الأبعاد والمساحة والمحيط بشكل تفاعلي. بالنسبة للمهنيين في مجال العقارات، تساعد حاسبة المساحة في حساب مساحات الوحدات العقارية بدقة، وهو أمر أساسي لتحديد الأسعار والرسوم.

### الصيغ الرياضية

**المستطيل:** المساحة = الطول × العرض، المحيط = 2 × (الطول + العرض)
**المثلث:** المساحة = ½ × القاعدة × الارتفاع، المحيط = أ + ب + ج
**الدائرة:** المساحة = π × نق²، المحيط = 2 × π × نق
**شبه المنحرف:** المساحة = ½ × (أ + ب) × ع
**متوازي الأضلاع:** المساحة = القاعدة × الارتفاع
**المربع:** المساحة = الضلع²، المحيط = 4 × الضلع

حيث يمثل نق نصف القطر في الدائرة، ويمثل أ و ب الضلعين المتوازيين في شبه المنحرف، ويمثل ع الارتفاع العمودي بينهما.

**مثال عملي (مستطيل):** غرفة بأبعاد 4.5 م × 3.2 م:
- المساحة = 4.5 × 3.2 = **14.4 م²**
- المحيط = 2 × (4.5 + 3.2) = **15.4 م**
- إذا كانت تكلفة الأرضية 15 دولار/م²، الإجمالي = 14.4 × 15 = **216 دولار**

**مثال عملي (دائرة):** حديقة دائرية بنصف قطر 3 م:
- المساحة = π × 3² = 3.14159 × 9 = **28.27 م²**
- المحيط = 2 × π × 3 = **18.85 م**

هذا يعني أنك ستحتاج إلى حوالي 28.27 متراً مربعاً من العشب أو التربة لتغطية الحديقة، وإلى سياج بطول 18.85 متر لإحاطتها.

### نصائح عملية

- قِس دائماً مرتين قبل الحساب — فأخطاء القياس الصغيرة تتراكم وتؤدي إلى نتائج غير دقيقة قد تكلفك مالاً إضافياً.
- أضف 10% مواد إضافية للهدر عند استخدام حسابات المساحة للشراء، لأن القطع المقطوعة والكسور لا يمكن استخدامها بالكامل.
- بالنسبة للأشكال غير المنتظمة، قسّمها إلى أشكال أبسط واحسب كل منها على حدة ثم اجمع النتائج للحصول على المساحة الإجمالية.
- تذكر أن π ≈ 3.14159 للتحقق اليدوي من حسابات الدائرة، وأن الدقة تكفي لمعظم التطبيقات العملية.
- عند حساب تكلفة المواد، اضرب المساحة في سعر الوحدة ثم أضف هامش الهدر لتقدير التكلفة الإجمالية بدقة.
- للغرف ذات الزوايا غير القائمة، استخدم صيغة المثلث أو شبه المنحرف بعد تقسيم المساحة إلى أقسام منتظمة.
- احتفظ بسجل بقياسات غرف منزلك لاستخدامها مستقبلاً عند التخطيط لأي تجديد أو شراء أثاث أو معدات.`
  }
};
const es = {
  nav: {
    brand: "Calculator Pro",
    tagline: "Calculadoras Avanzadas Multilingües"
  },
  hero: {
    title: "Calculadoras Profesionales para Cada Necesidad",
    subtitle: "Ocho calculadoras potentes y de precisión con soporte multilingüe completo. Calcule edad, promedio académico (GPA), IMC, pagos hipotecarios, interés compuesto, préstamos, calorías y geometría — todo en un solo lugar.",
    cta: "Explorar Calculadoras"
  },
  languageSwitcher: {
    label: "Idioma"
  },
  cookie: {
    message: 'Usamos cookies para mejorar su experiencia y servir anuncios personalizados de Google AdSense. Al hacer clic en "Aceptar todo", usted consiente el uso de cookies.',
    acceptAll: "Aceptar Todo",
    decline: "Solo Esenciales",
    privacyLink: "Lea nuestra Política de Privacidad"
  },
  footer: {
    rights: "Todos los derechos reservados.",
    description: "Calculator Pro ofrece herramientas de cálculo gratuitas de nivel profesional con soporte multilingüe completo para usuarios de todo el mundo.",
    columns: { calculators: "Calculadoras", pages: "Páginas", legal: "Legal" },
    links: {
      home: "Inicio",
      about: "Acerca de",
      privacy: "Política de Privacidad",
      contact: "Contacto",
      terms: "Términos de Servicio",
      disclaimer: "Aviso Legal",
      blog: "Blog"
    }
  },
  pages: {
    blogTitle: "Blog Educativo",
    blogSubtitle: "Artículos detallados sobre matemáticas, finanzas, salud y herramientas de cálculo para mejorar sus conocimientos.",
    backToBlog: "Volver al Blog",
    readMore: "Leer Más",
    faqTitle: "Preguntas Frecuentes",
    contactTitle: "Contáctenos",
    contactSubtitle: "Bienvenido a sus preguntas, sugerencias y comentarios. Complete el formulario y le responderemos lo antes posible.",
    lastUpdated: "Última actualización"
  },
  calculators: {
    age: {
      name: "Calculadora de Edad y Fechas",
      shortDesc: "Calcule su edad exacta, convierta fechas hijri-gregorianas y descubra su signo zodiacal.",
      description: "Calcule su edad exacta en años, meses y días. Convierta entre los calendarios hijri y gregoriano, descubra el día de la semana en que nació, los días hasta su próximo cumpleaños y su signo zodiacal."
    },
    gpa: {
      name: "Calculadora de Promedio Académico (GPA)",
      shortDesc: "Registre cursos, créditos y calificaciones para calcular su promedio semestral y acumulado.",
      description: "Un registro académico dinámico. Ingrese múltiples cursos, créditos y calificaciones en letras para calcular su promedio semestral y acumulado (GPA) en tiempo real."
    },
    bmi: {
      name: "Calculadora de IMC y Peso Ideal",
      shortDesc: "Calcule su IMC con unidades métricas o imperiales y un indicador codificado por colores.",
      description: "Admite unidades métricas (cm/kg) e imperiales (lbs/pulgadas) con un indicador visual codificado por colores. Muestra la clasificación del IMC y sugiere un rango de peso ideal."
    },
    mortgage: {
      name: "Calculadora de Hipoteca",
      shortDesc: "Calcule pagos mensuales, intereses totales y consulte tablas de amortización.",
      description: "Ingrese el precio de la propiedad, el pago inicial, la tasa de interés y el plazo del préstamo. Obtenga el pago mensual, los intereses totales y una tabla de amortización completa."
    },
    compound: {
      name: "Calculadora de Interés Compuesto",
      shortDesc: "Proyecte el crecimiento de su patrimonio con una inversión inicial y aportaciones mensuales.",
      description: "Ingrese la inversión inicial, las aportaciones mensuales, la tasa de interés anual y los años para proyectar el crecimiento de su patrimonio a lo largo del tiempo."
    },
    loan: {
      name: "Calculadora de Préstamos",
      shortDesc: "Calculadora genérica de cuotas mensuales (EMI) con desglose total de pagos.",
      description: "Una calculadora de cuotas mensuales versátil. Ingrese el monto del préstamo, la tasa de interés y el plazo para obtener su pago mensual y un desglose completo."
    },
    calories: {
      name: "Calculadora de Calorías y Macronutrientes",
      shortDesc: "Calcule sus necesidades calóricas diarias según su nivel de actividad y metas de peso.",
      description: "Determine sus necesidades calóricas diarias según su nivel de actividad y metas de peso, con un desglose de macronutrientes para proteínas, carbohidratos y grasas."
    },
    geometry: {
      name: "Calculadora de Área y Geometría",
      shortDesc: "Calculadora rápida de área para las principales figuras geométricas.",
      description: "Calcule el área y el perímetro de las principales figuras geométricas, incluidos rectángulos, triángulos, círculos, trapecios, paralelogramos y cuadrados."
    }
  },
  age: {
    title: "Calculadora de Edad y Fechas",
    birthDate: "Fecha de Nacimiento",
    targetDate: "Fecha Objetivo",
    calculate: "Calcular Edad",
    results: {
      age: "Su Edad",
      years: "Años",
      months: "Meses",
      days: "Días",
      totalDays: "Días Totales",
      totalWeeks: "Semanas Totales",
      totalMonths: "Meses Totales",
      birthWeekday: "Día de Nacimiento",
      daysToBirthday: "Días para el Próximo Cumpleaños",
      zodiacSign: "Signo Zodiacal",
      zodiacSymbol: "Símbolo"
    },
    hijriConverter: {
      title: "Conversor Hijri ↔ Gregoriano",
      fromGregorian: "Gregoriano → Hijri",
      fromHijri: "Hijri → Gregoriano",
      gregorianDate: "Fecha Gregoriana",
      hijriDate: "Fecha Hijri",
      result: "Resultado",
      convert: "Convertir"
    },
    zodiacs: ["Capricornio", "Acuario", "Piscis", "Aries", "Tauro", "Géminis", "Cáncer", "Leo", "Virgo", "Libra", "Escorpio", "Sagitario"],
    weekdays: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]
  },
  gpa: {
    title: "Calculadora de Promedio Académico (GPA)",
    courseName: "Nombre del Curso",
    credits: "Créditos",
    grade: "Calificación",
    addCourse: "Añadir Curso",
    removeCourse: "Eliminar",
    semesterGPA: "Promedio Semestral",
    cumulativeGPA: "Promedio Acumulado",
    totalCredits: "Créditos Totales",
    emptyState: "Añada su primer curso para comenzar a calcular su promedio.",
    gradeScale: "Escala de Calificaciones",
    grades: {
      "A+": "A+ (4.0)",
      "A": "A (4.0)",
      "A-": "A- (3.7)",
      "B+": "B+ (3.3)",
      "B": "B (3.0)",
      "B-": "B- (2.7)",
      "C+": "C+ (2.3)",
      "C": "C (2.0)",
      "C-": "C- (1.7)",
      "D+": "D+ (1.3)",
      "D": "D (1.0)",
      "F": "F (0.0)"
    }
  },
  bmi: {
    title: "Calculadora de IMC y Peso Ideal",
    unitSystem: "Sistema de Unidades",
    metric: "Métrico (cm/kg)",
    imperial: "Imperial (ft/lbs)",
    height: "Altura",
    weight: "Peso",
    feet: "Pies",
    inches: "Pulgadas",
    lbs: "Libras",
    cm: "cm",
    kg: "kg",
    calculate: "Calcular IMC",
    yourBMI: "Su IMC",
    classification: "Clasificación",
    idealWeight: "Rango de Peso Ideal",
    classifications: {
      underweight: "Bajo Peso",
      normal: "Peso Normal",
      overweight: "Sobrepeso",
      obese: "Obesidad"
    }
  },
  mortgage: {
    title: "Calculadora de Hipoteca",
    propertyPrice: "Precio de la Propiedad",
    downPayment: "Pago Inicial",
    interestRate: "Tasa de Interés Anual (%)",
    loanTerm: "Plazo del Préstamo",
    years: "Años",
    calculate: "Calcular Hipoteca",
    monthlyPayment: "Pago Mensual",
    totalInterest: "Intereses Totales Pagados",
    totalPaid: "Monto Total Pagado",
    loanAmount: "Monto del Préstamo",
    amortization: "Tabla de Amortización",
    month: "Mes",
    principal: "Capital",
    interest: "Interés",
    balance: "Saldo Restante",
    payment: "Pago"
  },
  compound: {
    title: "Calculadora de Interés Compuesto",
    initialInvestment: "Inversión Inicial",
    monthlyContribution: "Aportación Mensual",
    annualRate: "Tasa de Interés Anual (%)",
    years: "Periodo de Inversión (Años)",
    calculate: "Calcular Crecimiento",
    futureValue: "Valor Futuro",
    totalContributions: "Aportaciones Totales",
    totalInterest: "Intereses Totales Ganados",
    growthChart: "Proyección de Crecimiento",
    year: "Año",
    balance: "Saldo"
  },
  loan: {
    title: "Calculadora de Préstamos",
    loanAmount: "Monto del Préstamo",
    interestRate: "Tasa de Interés Anual (%)",
    loanTerm: "Plazo del Préstamo",
    months: "Meses",
    years: "Años",
    calculate: "Calcular Préstamo",
    monthlyPayment: "Pago Mensual (Cuota)",
    totalPayment: "Pago Total",
    totalInterest: "Intereses Totales",
    breakdown: "Desglose de Pagos"
  },
  calories: {
    title: "Calculadora de Calorías y Macronutrientes",
    gender: "Género",
    male: "Hombre",
    female: "Mujer",
    age: "Edad",
    weight: "Peso (kg)",
    height: "Altura (cm)",
    activityLevel: "Nivel de Actividad",
    goal: "Meta de Peso",
    calculate: "Calcular Calorías",
    dailyCalories: "Necesidades Calóricas Diarias",
    bmr: "Tasa Metabólica Basal (TMB)",
    tdee: "Gasto Energético Diario Total (TDEE)",
    protein: "Proteínas",
    carbs: "Carbohidratos",
    fats: "Grasas",
    activityLevels: {
      sedentary: "Sedentario (poco o ningún ejercicio)",
      light: "Ligeramente Activo (1-3 días/semana)",
      moderate: "Moderadamente Activo (3-5 días/semana)",
      active: "Muy Activo (6-7 días/semana)",
      veryActive: "Extra Activo (trabajo físico + ejercicio)"
    },
    goals: {
      lose: "Bajar de Peso",
      maintain: "Mantener Peso",
      gain: "Subir de Peso"
    }
  },
  geometry: {
    title: "Calculadora de Área y Geometría",
    selectShape: "Seleccione una Figura",
    rectangle: "Rectángulo",
    triangle: "Triángulo",
    circle: "Círculo",
    trapezoid: "Trapecio",
    parallelogram: "Paralelogramo",
    square: "Cuadrado",
    calculate: "Calcular",
    area: "Área",
    perimeter: "Perímetro",
    length: "Longitud",
    width: "Ancho",
    base: "Base",
    height: "Altura",
    radius: "Radio",
    side: "Lado",
    sideA: "Lado A",
    sideB: "Lado B"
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
- Conserve las unidades consistentes: si mide en metros, el área resultante estará en metros cuadrados; mezclar unidades es la causa más común de errores.`
  }
};
const fr = {
  nav: {
    brand: "Calculator Pro",
    tagline: "Calculatrices Avancées Multilingues"
  },
  hero: {
    title: "Calculatrices Professionnelles pour Tous les Besoins",
    subtitle: "Huit calculatrices puissantes et précises avec une prise en charge multilingue complète. Calculez l'âge, le GPA, l'IMC, les mensualités hypothécaires, les intérêts composés, les prêts, les calories et la géométrie — le tout au même endroit.",
    cta: "Explorer les Calculatrices"
  },
  languageSwitcher: {
    label: "Langue"
  },
  cookie: {
    message: "Nous utilisons des cookies pour améliorer votre expérience et diffuser des annonces personnalisées Google AdSense. En cliquant sur « Tout accepter », vous consentez à notre utilisation des cookies.",
    acceptAll: "Tout Accepter",
    decline: "Essentiels Uniquement",
    privacyLink: "Lire notre Politique de Confidentialité"
  },
  footer: {
    rights: "Tous droits réservés.",
    description: "Calculator Pro propose des outils de calcul gratuits de qualité professionnelle avec une prise en charge multilingue complète pour les utilisateurs du monde entier.",
    columns: { calculators: "Calculatrices", pages: "Pages", legal: "Mentions légales" },
    links: {
      home: "Accueil",
      about: "À propos",
      privacy: "Politique de Confidentialité",
      contact: "Contact",
      terms: "Conditions d'Utilisation",
      disclaimer: "Avertissement",
      blog: "Blog"
    }
  },
  pages: {
    blogTitle: "Blog Éducatif",
    blogSubtitle: "Articles détaillés sur les mathématiques, les finances, la santé et les outils de calcul.",
    backToBlog: "Retour au Blog",
    readMore: "Lire Plus",
    faqTitle: "Questions Fréquentes",
    contactTitle: "Contactez-nous",
    contactSubtitle: "Nous accueillons vos questions, suggestions et commentaires. Remplissez le formulaire et nous vous répondrons rapidement.",
    lastUpdated: "Dernière mise à jour"
  },
  calculators: {
    age: {
      name: "Calculatrice d'Âge et de Date",
      shortDesc: "Calculez l'âge exact, convertissez les dates hégiriennes-grégoriennes, découvrez votre signe du zodiaque.",
      description: "Calculez votre âge exact en années, mois et jours. Convertissez entre les calendriers hégirien et grégorien, découvrez le jour de votre naissance, les jours avant votre prochain anniversaire et votre signe du zodiaque."
    },
    gpa: {
      name: "Calculatrice de GPA",
      shortDesc: "Suivez les cours, les crédits et les notes pour calculer le GPA semestriel et cumulatif.",
      description: "Un outil académique dynamique. Saisissez plusieurs cours, crédits et notes alphabétiques pour calculer votre GPA semestriel et cumulatif en temps réel."
    },
    bmi: {
      name: "Calculatrice d'IMC et de Poids Idéal",
      shortDesc: "Calculez l'IMC avec des unités métriques ou impériales et une jauge visuelle codée par couleurs.",
      description: "Prend en charge les unités métriques (cm/kg) et impériales (lbs/pouces) avec une jauge visuelle codée par couleurs. Affiche la classification de l'IMC et suggère une plage de poids idéal."
    },
    mortgage: {
      name: "Calculatrice Hypothécaire",
      shortDesc: "Calculez les mensualités, les intérêts totaux et consultez le tableau d'amortissement.",
      description: "Saisissez le prix du bien, la mise de fonds, le taux d'intérêt et la durée du prêt. Obtenez la mensualité, les intérêts totaux et un tableau d'amortissement complet."
    },
    compound: {
      name: "Calculatrice d'Intérêts Composés",
      shortDesc: "Projetez la croissance de votre patrimoine avec un investissement initial et des versements mensuels.",
      description: "Saisissez l'investissement initial, les versements mensuels, le taux d'intérêt annuel et le nombre d'années pour projeter la croissance de votre patrimoine dans le temps."
    },
    loan: {
      name: "Calculatrice de Prêt",
      shortDesc: "Calculatrice de mensualité (EMI) générique avec détail complet du remboursement.",
      description: "Une calculatrice de mensualité polyvalente. Saisissez le montant du prêt, le taux d'intérêt et la durée pour obtenir votre mensualité et un détail complet."
    },
    calories: {
      name: "Calculatrice de Calories et de Macros",
      shortDesc: "Calculez vos besoins caloriques quotidiens selon votre niveau d'activité et vos objectifs de poids.",
      description: "Déterminez vos besoins caloriques quotidiens selon votre niveau d'activité et vos objectifs de poids, avec une répartition des macronutriments pour les protéines, les glucides et les lipides."
    },
    geometry: {
      name: "Calculatrice d'Aire et de Géométrie",
      shortDesc: "Calculatrice d'aire rapide pour les principales formes géométriques.",
      description: "Calculez l'aire et le périmètre des principales formes géométriques, notamment les rectangles, les triangles, les cercles, les trapèzes, les parallélogrammes et les carrés."
    }
  },
  age: {
    title: "Calculatrice d'Âge et de Date",
    birthDate: "Date de Naissance",
    targetDate: "Date Cible",
    calculate: "Calculer l'Âge",
    results: {
      age: "Votre Âge",
      years: "Années",
      months: "Mois",
      days: "Jours",
      totalDays: "Jours Totals",
      totalWeeks: "Semaines Totales",
      totalMonths: "Mois Totaux",
      birthWeekday: "Jour de Naissance",
      daysToBirthday: "Jours avant le Prochain Anniversaire",
      zodiacSign: "Signe du Zodiaque",
      zodiacSymbol: "Symbole"
    },
    hijriConverter: {
      title: "Convertisseur Hégirien ↔ Grégorien",
      fromGregorian: "Grégorien → Hégirien",
      fromHijri: "Hégirien → Grégorien",
      gregorianDate: "Date Grégorienne",
      hijriDate: "Date Hégirienne",
      result: "Résultat",
      convert: "Convertir"
    },
    zodiacs: ["Capricorne", "Verseau", "Poissons", "Bélier", "Taureau", "Gémeaux", "Cancer", "Lion", "Vierge", "Balance", "Scorpion", "Sagittaire"],
    weekdays: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"]
  },
  gpa: {
    title: "Calculatrice de GPA",
    courseName: "Nom du Cours",
    credits: "Crédits",
    grade: "Note",
    addCourse: "Ajouter un Cours",
    removeCourse: "Supprimer",
    semesterGPA: "GPA Semestriel",
    cumulativeGPA: "GPA Cumulatif",
    totalCredits: "Crédits Totaux",
    emptyState: "Ajoutez votre premier cours pour commencer à calculer votre GPA.",
    gradeScale: "Échelle de Notes",
    grades: {
      "A+": "A+ (4.0)",
      "A": "A (4.0)",
      "A-": "A- (3.7)",
      "B+": "B+ (3.3)",
      "B": "B (3.0)",
      "B-": "B- (2.7)",
      "C+": "C+ (2.3)",
      "C": "C (2.0)",
      "C-": "C- (1.7)",
      "D+": "D+ (1.3)",
      "D": "D (1.0)",
      "F": "F (0.0)"
    }
  },
  bmi: {
    title: "Calculatrice d'IMC et de Poids Idéal",
    unitSystem: "Système d'Unités",
    metric: "Métrique (cm/kg)",
    imperial: "Impérial (pi/lbs)",
    height: "Taille",
    weight: "Poids",
    feet: "Pieds",
    inches: "Pouces",
    lbs: "Livres",
    cm: "cm",
    kg: "kg",
    calculate: "Calculer l'IMC",
    yourBMI: "Votre IMC",
    classification: "Classification",
    idealWeight: "Plage de Poids Idéal",
    classifications: {
      underweight: "Insuffisant",
      normal: "Poids Normal",
      overweight: "Surpoids",
      obese: "Obésité"
    }
  },
  mortgage: {
    title: "Calculatrice Hypothécaire",
    propertyPrice: "Prix du Bien",
    downPayment: "Mise de Fonds",
    interestRate: "Taux d'Intérêt Annuel (%)",
    loanTerm: "Durée du Prêt",
    years: "Années",
    calculate: "Calculer l'Hypothèque",
    monthlyPayment: "Mensualité",
    totalInterest: "Intérêts Totaux Payés",
    totalPaid: "Montant Total Payé",
    loanAmount: "Montant du Prêt",
    amortization: "Tableau d'Amortissement",
    month: "Mois",
    principal: "Capital",
    interest: "Intérêts",
    balance: "Solde Restant",
    payment: "Paiement"
  },
  compound: {
    title: "Calculatrice d'Intérêts Composés",
    initialInvestment: "Investissement Initial",
    monthlyContribution: "Versement Mensuel",
    annualRate: "Taux d'Intérêt Annuel (%)",
    years: "Durée d'Investissement (Années)",
    calculate: "Calculer la Croissance",
    futureValue: "Valeur Future",
    totalContributions: "Versements Totaux",
    totalInterest: "Intérêts Totaux Gagnés",
    growthChart: "Projection de Croissance",
    year: "Année",
    balance: "Solde"
  },
  loan: {
    title: "Calculatrice de Prêt",
    loanAmount: "Montant du Prêt",
    interestRate: "Taux d'Intérêt Annuel (%)",
    loanTerm: "Durée du Prêt",
    months: "Mois",
    years: "Années",
    calculate: "Calculer le Prêt",
    monthlyPayment: "Mensualité (EMI)",
    totalPayment: "Paiement Total",
    totalInterest: "Intérêts Totaux",
    breakdown: "Détail du Paiement"
  },
  calories: {
    title: "Calculatrice de Calories et de Macros",
    gender: "Genre",
    male: "Homme",
    female: "Femme",
    age: "Âge",
    weight: "Poids (kg)",
    height: "Taille (cm)",
    activityLevel: "Niveau d'Activité",
    goal: "Objectif de Poids",
    calculate: "Calculer les Calories",
    dailyCalories: "Besoins Caloriques Quotidiens",
    bmr: "Métabolisme de Base (BMR)",
    tdee: "Dépense Énergétique Quotidienne Totale (TDEE)",
    protein: "Protéines",
    carbs: "Glucides",
    fats: "Lipides",
    activityLevels: {
      sedentary: "Sédentaire (peu ou pas d'exercice)",
      light: "Légèrement Actif (1-3 jours/semaine)",
      moderate: "Modérément Actif (3-5 jours/semaine)",
      active: "Très Actif (6-7 jours/semaine)",
      veryActive: "Extrêmement Actif (métier physique + exercice)"
    },
    goals: {
      lose: "Perdre du Poids",
      maintain: "Maintenir le Poids",
      gain: "Prendre du Poids"
    }
  },
  geometry: {
    title: "Calculatrice d'Aire et de Géométrie",
    selectShape: "Sélectionner une Forme",
    rectangle: "Rectangle",
    triangle: "Triangle",
    circle: "Cercle",
    trapezoid: "Trapèze",
    parallelogram: "Parallélogramme",
    square: "Carré",
    calculate: "Calculer",
    area: "Aire",
    perimeter: "Périmètre",
    length: "Longueur",
    width: "Largeur",
    base: "Base",
    height: "Hauteur",
    radius: "Rayon",
    side: "Côté",
    sideA: "Côté A",
    sideB: "Côté B"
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
- N'oubliez pas que π ≈ 3,14159 pour la vérification manuelle des calculs de cercle.`
  }
};
const de = {
  nav: {
    brand: "Calculator Pro",
    tagline: "Erweiterte mehrsprachige Taschenrechner"
  },
  hero: {
    title: "Professionelle Taschenrechner für jeden Bedarf",
    subtitle: "Acht leistungsstarke, präzise Taschenrechner mit vollständiger Mehrsprachenunterstützung. Berechnen Sie Alter, GPA, BMI, Hypothek, Zinseszins, Kredite, Kalorien und Geometrie — alles an einem Ort.",
    cta: "Taschenrechner erkunden"
  },
  languageSwitcher: {
    label: "Sprache"
  },
  cookie: {
    message: 'Wir verwenden Cookies, um Ihre Erfahrung zu verbessern und personalisierte Google AdSense-Anzeigen zu schalten. Mit dem Klick auf „Alle akzeptieren" stimmen Sie unserer Verwendung von Cookies zu.',
    acceptAll: "Alle Akzeptieren",
    decline: "Nur Essentials",
    privacyLink: "Lesen Sie unsere Datenschutzrichtlinie"
  },
  footer: {
    rights: "Alle Rechte vorbehalten.",
    description: "Calculator Pro bietet kostenlose, professionelle Berechnungswerkzeuge mit vollständiger Mehrsprachenunterstützung für Nutzer weltweit.",
    columns: { calculators: "Rechner", pages: "Seiten", legal: "Rechtliches" },
    links: {
      home: "Startseite",
      about: "Über uns",
      privacy: "Datenschutz",
      contact: "Kontakt",
      terms: "Nutzungsbedingungen",
      disclaimer: "Haftungsausschluss",
      blog: "Blog"
    }
  },
  pages: {
    blogTitle: "Bildungsblog",
    blogSubtitle: "Ausführliche Artikel über Mathematik, Finanzen, Gesundheit und Rechenwerkzeuge.",
    backToBlog: "Zurück zum Blog",
    readMore: "Mehr lesen",
    faqTitle: "Häufig gestellte Fragen",
    contactTitle: "Kontakt",
    contactSubtitle: "Wir begrüßen Ihre Fragen, Vorschläge und Kommentare. Füllen Sie das Formular aus und wir antworten schnellstmöglich.",
    lastUpdated: "Zuletzt aktualisiert"
  },
  calculators: {
    age: {
      name: "Alter- & Datumsrechner",
      shortDesc: "Genaues Alter berechnen, Hidschri-Gregorianisch konvertieren, Sternzeichen finden.",
      description: "Berechnen Sie Ihr genaues Alter in Jahren, Monaten und Tagen. Konvertieren Sie zwischen Hidschri- und Gregorianischen Kalendern, entdecken Sie Ihren Geburtstag der Woche, Tage bis zum nächsten Geburtstag und Ihr Sternzeichen."
    },
    gpa: {
      name: "GPA-Rechner",
      shortDesc: "Kurse, Credits und Noten verfolgen, um Semester- und Gesamt-GPA zu berechnen.",
      description: "Ein dynamisches akademisches Werkzeug. Geben Sie mehrere Kurse, Credits und Buchstabennoten ein, um Ihren Semester- und Gesamt-GPA in Echtzeit zu berechnen."
    },
    bmi: {
      name: "BMI- & Idealgewichtrechner",
      shortDesc: "BMI mit metrischen oder imperialen Einheiten und farbcodierter Skala berechnen.",
      description: "Unterstützt metrische (cm/kg) und imperiale (ft/lbs) Einheiten mit einer visuellen farbcodierten Skala. Zeigt BMI-Klassifizierung und einen Idealgewichtsbereich an."
    },
    mortgage: {
      name: "Hypothekenrechner",
      shortDesc: "Monatliche Raten, Gesamtzinsen und Tilgungspläne berechnen.",
      description: "Geben Sie Immobilienpreis, Anzahlung, Zinssatz und Laufzeit ein. Erhalten Sie monatliche Rate, Gesamtzinsen und einen vollständigen Tilgungsplan."
    },
    compound: {
      name: "Zinseszinsrechner",
      shortDesc: "Vermögenswachstum mit Anfangsinvestition und monatlichen Beiträgen projizieren.",
      description: "Geben Sie Anfangsinvestition, monatliche Beiträge, jährlichen Zinssatz und Jahre ein, um Ihren zukünftigen Vermögenswachstum zu projizieren."
    },
    loan: {
      name: "Kreditrechner",
      shortDesc: "Universeller Ratenrechner mit vollständiger Zahlungsaufschlüsselung.",
      description: "Ein vielseitiger Ratenrechner. Geben Sie Kreditsumme, Zinssatz und Laufzeit ein, um Ihre monatliche Rate und eine vollständige Aufschlüsselung zu erhalten."
    },
    calories: {
      name: "Kalorien- & Makrorechner",
      shortDesc: "Täglichen Kalorienbedarf basierend auf Aktivität und Zielen berechnen.",
      description: "Bestimmen Sie Ihren täglichen Kalorienbedarf basierend auf Aktivitätsniveau und Gewichtszielen, mit einer Makro-Aufschlüsselung für Protein, Kohlenhydrate und Fette."
    },
    geometry: {
      name: "Flächen- & Geometrierechner",
      shortDesc: "Schneller Flächenrechner für wichtige geometrische Formen.",
      description: "Berechnen Sie Fläche und Umfang wichtiger geometrischer Formen, einschließlich Rechtecke, Dreiecke, Kreise, Trapeze, Parallelogramme und Quadrate."
    }
  },
  age: {
    title: "Alter- & Datumsrechner",
    birthDate: "Geburtsdatum",
    targetDate: "Zieldatum",
    calculate: "Alter berechnen",
    results: {
      age: "Ihr Alter",
      years: "Jahre",
      months: "Monate",
      days: "Tage",
      totalDays: "Gesamttage",
      totalWeeks: "Gesamtwochen",
      totalMonths: "Gesamtmonate",
      birthWeekday: "Geburtstag",
      daysToBirthday: "Tage bis zum nächsten Geburtstag",
      zodiacSign: "Sternzeichen",
      zodiacSymbol: "Symbol"
    },
    hijriConverter: {
      title: "Hidschri ↔ Gregorianisch Konverter",
      fromGregorian: "Gregorianisch → Hidschri",
      fromHijri: "Hidschri → Gregorianisch",
      gregorianDate: "Gregorianisches Datum",
      hijriDate: "Hidschri-Datum",
      result: "Ergebnis",
      convert: "Konvertieren"
    },
    zodiacs: ["Steinbock", "Wassermann", "Fische", "Widder", "Stier", "Zwillinge", "Krebs", "Löwe", "Jungfrau", "Waage", "Skorpion", "Schütze"],
    weekdays: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"]
  },
  gpa: {
    title: "GPA-Rechner",
    courseName: "Kursname",
    credits: "Credits",
    grade: "Note",
    addCourse: "Kurs hinzufügen",
    removeCourse: "Entfernen",
    semesterGPA: "Semester-GPA",
    cumulativeGPA: "Gesamt-GPA",
    totalCredits: "Gesamtcredits",
    emptyState: "Fügen Sie Ihren ersten Kurs hinzu, um die GPA-Berechnung zu starten.",
    gradeScale: "Notenskala",
    grades: {
      "A+": "A+ (4.0)",
      "A": "A (4.0)",
      "A-": "A- (3.7)",
      "B+": "B+ (3.3)",
      "B": "B (3.0)",
      "B-": "B- (2.7)",
      "C+": "C+ (2.3)",
      "C": "C (2.0)",
      "C-": "C- (1.7)",
      "D+": "D+ (1.3)",
      "D": "D (1.0)",
      "F": "F (0.0)"
    }
  },
  bmi: {
    title: "BMI- & Idealgewichtrechner",
    unitSystem: "Einheitensystem",
    metric: "Metrisch (cm/kg)",
    imperial: "Imperial (ft/lbs)",
    height: "Größe",
    weight: "Gewicht",
    feet: "Fuß",
    inches: "Zoll",
    lbs: "Pfund",
    cm: "cm",
    kg: "kg",
    calculate: "BMI berechnen",
    yourBMI: "Ihr BMI",
    classification: "Klassifizierung",
    idealWeight: "Idealgewichtsbereich",
    classifications: {
      underweight: "Untergewicht",
      normal: "Normalgewicht",
      overweight: "Übergewicht",
      obese: "Adipositas"
    }
  },
  mortgage: {
    title: "Hypothekenrechner",
    propertyPrice: "Immobilienpreis",
    downPayment: "Anzahlung",
    interestRate: "Jährlicher Zinssatz (%)",
    loanTerm: "Kreditlaufzeit",
    years: "Jahre",
    calculate: "Hypothek berechnen",
    monthlyPayment: "Monatliche Rate",
    totalInterest: "Gesamtzinsen gezahlt",
    totalPaid: "Gesamtbetrag gezahlt",
    loanAmount: "Kreditsumme",
    amortization: "Tilgungsplan",
    month: "Monat",
    principal: "Tilgung",
    interest: "Zinsen",
    balance: "Restschuld",
    payment: "Zahlung"
  },
  compound: {
    title: "Zinseszinsrechner",
    initialInvestment: "Anfangsinvestition",
    monthlyContribution: "Monatlicher Beitrag",
    annualRate: "Jährlicher Zinssatz (%)",
    years: "Anlagedauer (Jahre)",
    calculate: "Wachstum berechnen",
    futureValue: "Zukunftswert",
    totalContributions: "Gesamtbeiträge",
    totalInterest: "Gesamtzinsen verdient",
    growthChart: "Wachstumsprojektion",
    year: "Jahr",
    balance: "Guthaben"
  },
  loan: {
    title: "Kreditrechner",
    loanAmount: "Kreditsumme",
    interestRate: "Jährlicher Zinssatz (%)",
    loanTerm: "Kreditlaufzeit",
    months: "Monate",
    years: "Jahre",
    calculate: "Kredit berechnen",
    monthlyPayment: "Monatliche Rate (EMI)",
    totalPayment: "Gesamtzahlung",
    totalInterest: "Gesamtzinsen",
    breakdown: "Zahlungsaufschlüsselung"
  },
  calories: {
    title: "Kalorien- & Makrorechner",
    gender: "Geschlecht",
    male: "Männlich",
    female: "Weiblich",
    age: "Alter",
    weight: "Gewicht (kg)",
    height: "Größe (cm)",
    activityLevel: "Aktivitätsniveau",
    goal: "Gewichtsziel",
    calculate: "Kalorien berechnen",
    dailyCalories: "Täglicher Kalorienbedarf",
    bmr: "Grundumsatz (BMR)",
    tdee: "Gesamtenergiebedarf (TDEE)",
    protein: "Protein",
    carbs: "Kohlenhydrate",
    fats: "Fette",
    activityLevels: {
      sedentary: "Sitzend (keine oder wenig Bewegung)",
      light: "Leicht aktiv (1-3 Tage/Woche)",
      moderate: "Mäßig aktiv (3-5 Tage/Woche)",
      active: "Sehr aktiv (6-7 Tage/Woche)",
      veryActive: "Extra aktiv (körperliche Arbeit + Sport)"
    },
    goals: {
      lose: "Abnehmen",
      maintain: "Gewicht halten",
      gain: "Zunehmen"
    }
  },
  geometry: {
    title: "Flächen- & Geometrierechner",
    selectShape: "Form auswählen",
    rectangle: "Rechteck",
    triangle: "Dreieck",
    circle: "Kreis",
    trapezoid: "Trapez",
    parallelogram: "Parallelogramm",
    square: "Quadrat",
    calculate: "Berechnen",
    area: "Fläche",
    perimeter: "Umfang",
    length: "Länge",
    width: "Breite",
    base: "Basis",
    height: "Höhe",
    radius: "Radius",
    side: "Seite",
    sideA: "Seite A",
    sideB: "Seite B"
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
- Denken Sie daran, dass π ≈ 3,14159 für manuelle Überprüfung von Kreisberechnungen gilt.`
  }
};
const translations = { en, ar, es, fr, de };
const AppContext = createContext(null);
function AppProvider({ children }) {
  var _a;
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved && ["en", "ar", "es", "fr", "de"].includes(saved)) {
        return saved;
      }
    } catch {
    }
    return "ar";
  });
  const [theme, setTheme] = useState("light");
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setTheme(mq.matches ? "dark" : "light");
    const handler = (e) => setTheme(e.matches ? "dark" : "light");
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  const dir = ((_a = LANGUAGES.find((l) => l.code === lang)) == null ? void 0 : _a.dir) ?? "ltr";
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem("lang", lang);
    } catch {
    }
  }, [lang, dir]);
  const value = {
    lang,
    setLang,
    t: translations[lang],
    dir,
    theme
  };
  return /* @__PURE__ */ jsx(AppContext.Provider, { value, children });
}
function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
function LanguageSwitcher() {
  const { lang, setLang, t } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
  const current = LANGUAGES.find((l) => l.code === lang);
  return /* @__PURE__ */ jsxs("div", { ref, className: "relative", children: [
    /* @__PURE__ */ jsxs(
      "button",
      {
        onClick: () => setOpen(!open),
        className: "flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-brand-400 hover:bg-brand-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-brand-500",
        "aria-label": t.languageSwitcher.label,
        children: [
          /* @__PURE__ */ jsx("span", { className: "text-lg", children: current.flag }),
          /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: current.nativeLabel }),
          /* @__PURE__ */ jsx("svg", { className: `h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`, fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M19 9l-7 7-7-7" }) })
        ]
      }
    ),
    open && /* @__PURE__ */ jsx("div", { className: "animate-slide-down absolute end-0 mt-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800", style: { zIndex: 50 }, children: LANGUAGES.map((l) => /* @__PURE__ */ jsxs(
      "button",
      {
        onClick: () => {
          setLang(l.code);
          setOpen(false);
        },
        className: `flex w-full items-center gap-3 px-4 py-2.5 text-sm transition ${lang === l.code ? "bg-brand-50 font-semibold text-brand-700 dark:bg-brand-900/30 dark:text-brand-300" : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700/50"}`,
        children: [
          /* @__PURE__ */ jsx("span", { className: "text-lg", children: l.flag }),
          /* @__PURE__ */ jsx("span", { children: l.nativeLabel })
        ]
      },
      l.code
    )) })
  ] });
}
const CALCULATOR_ROUTES = {
  "age-calculator": "age",
  "gpa-calculator": "gpa",
  "bmi-calculator": "bmi",
  "mortgage-calculator": "mortgage",
  "compound-interest-calculator": "compound",
  "loan-calculator": "loan",
  "calorie-calculator": "calories",
  "area-calculator": "geometry"
};
const CALCULATOR_PATHS = {
  age: "age-calculator",
  gpa: "gpa-calculator",
  bmi: "bmi-calculator",
  mortgage: "mortgage-calculator",
  compound: "compound-interest-calculator",
  loan: "loan-calculator",
  calories: "calorie-calculator",
  geometry: "area-calculator"
};
function calculatorPath(id) {
  return `/${CALCULATOR_PATHS[id]}`;
}
function parsePath(pathname) {
  const clean = pathname.replace(/^\//, "").replace(/\/$/, "");
  if (!clean) return { name: "home" };
  if (clean === "blog" || clean === "blog/") return { name: "blog" };
  if (clean === "privacy") return { name: "privacy" };
  if (clean === "terms") return { name: "terms" };
  if (clean === "about") return { name: "about" };
  if (clean === "disclaimer") return { name: "disclaimer" };
  if (clean === "contact") return { name: "contact" };
  if (clean.startsWith("blog/")) {
    const slug = clean.slice("blog/".length).replace(/\.html$/, "");
    if (slug) return { name: "blog-article", slug };
    return { name: "blog" };
  }
  if (CALCULATOR_ROUTES[clean]) {
    return { name: "calculator", id: CALCULATOR_ROUTES[clean] };
  }
  return { name: "home" };
}
function routeToPath(route) {
  switch (route.name) {
    case "home":
      return "/";
    case "blog":
      return "/blog";
    case "blog-article":
      return `/blog/${route.slug}`;
    case "privacy":
      return "/privacy";
    case "terms":
      return "/terms";
    case "about":
      return "/about";
    case "disclaimer":
      return "/disclaimer";
    case "contact":
      return "/contact";
    case "calculator":
      return `/${CALCULATOR_PATHS[route.id]}`;
  }
}
const PAGE_META = {
  home: {
    title: "Calculator Pro — Free Professional Online Calculators",
    description: "Eight free professional calculators: age, GPA, BMI, mortgage, compound interest, loan, calories, and geometry. Multi-language support, accurate results, no signup required."
  },
  blog: {
    title: "Educational Blog — Calculator Pro",
    description: "In-depth articles on mathematics, personal finance, health, nutrition, and calculation tools to enhance your knowledge and decision-making."
  },
  privacy: {
    title: "Privacy Policy — Calculator Pro",
    description: "How Calculator Pro collects, uses, and protects your data. Includes information about Google AdSense, third-party cookies, and your privacy rights."
  },
  terms: {
    title: "Terms of Service — Calculator Pro",
    description: "Terms and conditions for using Calculator Pro free online calculation tools. Usage guidelines, disclaimers, and limitations of liability."
  },
  about: {
    title: "About Us — Calculator Pro",
    description: "Learn about Calculator Pro, our mission to provide free professional calculation tools in multiple languages, and our commitment to quality."
  },
  disclaimer: {
    title: "Disclaimer — Calculator Pro",
    description: "Calculator Pro tools and content are for informational purposes only and are not medical, financial, or legal advice. Learn about the limitations of our calculators."
  },
  contact: {
    title: "Contact Us — Calculator Pro",
    description: "Get in touch with the Calculator Pro team for questions, suggestions, bug reports, or feedback about our free online calculators."
  }
};
const CALCULATOR_META = {
  age: {
    title: "Age Calculator — Calculate Exact Age & Hijri-Gregorian Conversion",
    description: "Free online age calculator. Calculate exact age in years, months, and days. Convert between Hijri and Gregorian calendars, find your zodiac sign, and count days to your next birthday."
  },
  gpa: {
    title: "GPA Calculator — Calculate Semester & Cumulative GPA",
    description: "Free online GPA calculator. Input courses, credit hours, and letter grades to compute your semester and cumulative GPA in real time on the 4.0 scale."
  },
  bmi: {
    title: "BMI Calculator — Calculate Body Mass Index & Ideal Weight",
    description: "Free online BMI calculator with metric and imperial units. Get your body mass index, weight classification, and ideal weight range with a visual color-coded gauge."
  },
  mortgage: {
    title: "Mortgage Calculator — Monthly Payment & Amortization Schedule",
    description: "Free online mortgage calculator. Enter property price, down payment, interest rate, and loan term to get monthly payments, total interest, and a full amortization schedule."
  },
  compound: {
    title: "Compound Interest Calculator — Project Future Investment Growth",
    description: "Free online compound interest calculator. Input initial investment, monthly contributions, interest rate, and time horizon to project your future wealth growth."
  },
  loan: {
    title: "Loan Calculator — EMI, Monthly Payment & Total Interest",
    description: "Free online loan calculator. Enter loan amount, interest rate, and term to calculate your monthly EMI, total payment, and total interest with a complete breakdown."
  },
  calories: {
    title: "Calorie & Macro Calculator — Daily Nutrition Needs",
    description: "Free online calorie calculator. Determine your daily caloric needs based on activity level and weight goals, with a macronutrient breakdown for protein, carbs, and fats."
  },
  geometry: {
    title: "Area & Geometry Calculator — Shapes, Perimeter & Area",
    description: "Free online geometry calculator. Calculate area and perimeter for rectangles, triangles, circles, trapezoids, parallelograms, and squares with step-by-step formulas."
  }
};
const CALCULATOR_ARTICLE_MAP = {
  age: "math-in-everyday-life",
  gpa: "gpa-tracking-strategies",
  bmi: "bmi-and-healthy-weight",
  mortgage: "mortgage-payments-explained",
  compound: "understanding-compound-interest",
  loan: "loan-payoff-strategies",
  calories: "macro-nutrition-guide",
  geometry: "home-renovation-math"
};
function getRouteMeta(route) {
  if (route.name === "calculator") return CALCULATOR_META[route.id];
  if (route.name === "blog-article") return { title: "Blog Article — Calculator Pro", description: "Educational article from Calculator Pro." };
  return PAGE_META[route.name] ?? PAGE_META.home;
}
function getCalculatorArticleSlug(id) {
  return CALCULATOR_ARTICLE_MAP[id];
}
function Navbar({ activeRoute }) {
  const { t } = useApp();
  const isActive = (path) => activeRoute === path;
  return /* @__PURE__ */ jsx("header", { className: "sticky top-0 z-40 border-b border-slate-700 bg-slate-950/95 backdrop-blur-md", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6", children: [
    /* @__PURE__ */ jsx(
      "a",
      {
        href: "/",
        className: "flex items-center gap-2 rounded-lg text-left transition-opacity hover:opacity-90",
        "aria-label": t.nav.brand,
        children: /* @__PURE__ */ jsx(
          "img",
          {
            src: `${"/"}logo.webp`,
            alt: t.nav.brand,
            width: 176,
            height: 88,
            className: "block h-auto max-h-[38px] w-auto max-w-[220px] object-contain"
          }
        )
      }
    ),
    /* @__PURE__ */ jsxs("nav", { className: "hidden items-center gap-1 lg:flex", children: [
      CALCULATORS.map((calc) => /* @__PURE__ */ jsxs(
        "a",
        {
          href: calculatorPath(calc.id),
          className: `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive(calculatorPath(calc.id)) ? "bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`,
          children: [
            /* @__PURE__ */ jsx("span", { className: "me-1.5", children: calc.icon }),
            t.calculators[calc.id].name
          ]
        },
        calc.id
      )),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/blog",
          className: `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive("/blog") ? "bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`,
          children: t.footer.links.blog
        }
      )
    ] }),
    /* @__PURE__ */ jsx(LanguageSwitcher, {})
  ] }) });
}
function Footer() {
  const { t } = useApp();
  const linkClass = "text-start text-sm text-slate-500 transition hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400";
  return /* @__PURE__ */ jsx("footer", { className: "border-t border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 py-10 sm:px-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid gap-8 md:grid-cols-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-1", children: [
        /* @__PURE__ */ jsx("div", { className: "mb-2 text-lg font-bold text-slate-800 dark:text-white", children: t.nav.brand }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-500 dark:text-slate-400", children: t.footer.description })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200", children: t.footer.columns.calculators }),
        /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-1", children: CALCULATORS.map((calc) => /* @__PURE__ */ jsx(
          "a",
          {
            href: calculatorPath(calc.id),
            className: linkClass,
            children: t.calculators[calc.id].name
          },
          calc.id
        )) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200", children: t.footer.columns.pages }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsx("a", { href: "/blog", className: linkClass, children: t.footer.links.blog }),
          /* @__PURE__ */ jsx("a", { href: "/about", className: linkClass, children: t.footer.links.about }),
          /* @__PURE__ */ jsx("a", { href: "/contact", className: linkClass, children: t.footer.links.contact })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200", children: t.footer.columns.legal }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsx("a", { href: "/privacy", className: linkClass, children: t.footer.links.privacy }),
          /* @__PURE__ */ jsx("a", { href: "/terms", className: linkClass, children: t.footer.links.terms }),
          /* @__PURE__ */ jsx("a", { href: "/disclaimer", className: linkClass, children: t.footer.links.disclaimer })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-8 border-t border-slate-200 pt-4 text-center text-sm text-slate-500 dark:text-slate-400 dark:border-slate-700", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " ",
      t.nav.brand,
      ". ",
      t.footer.rights
    ] })
  ] }) });
}
function FAQAccordion({ items, title }) {
  const [openIndex, setOpenIndex] = useState(null);
  return /* @__PURE__ */ jsxs("section", { className: "mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8", children: [
    /* @__PURE__ */ jsx("h2", { className: "mb-6 text-2xl font-bold text-slate-800 dark:text-white", children: title }),
    /* @__PURE__ */ jsx("div", { className: "space-y-3", children: items.map((item, i) => /* @__PURE__ */ jsxs(
      "div",
      {
        className: "overflow-hidden rounded-xl border border-slate-200 dark:border-slate-600",
        children: [
          /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setOpenIndex(openIndex === i ? null : i),
              className: "flex w-full items-center justify-between gap-4 bg-slate-50 px-5 py-4 text-start transition hover:bg-slate-100 dark:bg-slate-700/50 dark:hover:bg-slate-700",
              "aria-expanded": openIndex === i,
              children: [
                /* @__PURE__ */ jsx("span", { className: "text-sm font-semibold text-slate-700 dark:text-slate-200 sm:text-base", children: item.q }),
                /* @__PURE__ */ jsx(
                  "svg",
                  {
                    className: `h-5 w-5 flex-shrink-0 text-brand-500 transition-transform duration-200 ${openIndex === i ? "rotate-180" : ""}`,
                    fill: "none",
                    stroke: "currentColor",
                    viewBox: "0 0 24 24",
                    children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M19 9l-7 7-7-7" })
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsx(
            "div",
            {
              className: `grid transition-all duration-200 ${openIndex === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`,
              children: /* @__PURE__ */ jsx("div", { className: "overflow-hidden", children: /* @__PURE__ */ jsx("p", { className: "px-5 py-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base", children: item.a }) })
            }
          )
        ]
      },
      i
    )) })
  ] });
}
const faqs = {
  ar: {
    age: [
      { q: "كيف أحسب عمري بالضبط؟", a: 'أدخل تاريخ ميلادك في حقل "تاريخ الميلاد" ثم حدد التاريخ الذي تريد حساب العمر عنده في حقل "التاريخ المستهدف" واضغط على زر "احسب العمر". ستظهر النتيجة بالسنوات والأشهر والأيام بدقة.' },
      { q: "هل يمكنني تحويل التاريخ من الميلادي إلى الهجري؟", a: 'نعم، استخدم قسم "محول هجري ↔ ميلادي" أسفل الحاسبة. اختر اتجاه التحويل، أدخل التاريخ بصيغة YYYY-MM-DD، ثم اضغط "تحويل" للحصول على النتيجة فوراً.' },
      { q: "كيف يُحسب برجي الفلكي؟", a: "يُحدد البرج الفلكي تلقائياً بناءً على شهر ويوم تاريخ ميلادك، وليس السنة. يبقى برجك ثابتاً طوال حياتك." },
      { q: "هل تُحتسب السنوات الكبيسة في النتيجة؟", a: "نعم، تفسر الحاسبة السنوات الكبيسة تلقائياً عند حساب إجمالي الأيام، فكل سنة كبيسة تضيف يوماً إلى شهر فبراير وتُدخل في العد الإجمالي." },
      { q: "هل يمكن استخدام الحاسبة لحساب عمر حدث معين؟", a: 'نعم، ضع تاريخ الحدث في حقل "تاريخ الميلاد" وتاريخ اليوم في حقل "التاريخ المستهدف"، وستحصل على المدة المنقضية بين التاريخين بالسنوات والأشهر والأيام.' }
    ],
    gpa: [
      { q: "ما هو المعدل التراكمي (GPA)؟", a: "المعدل التراكمي هو متوسط مرجح لدرجاتك يعتمد على الساعات المعتمدة لكل مادة. يُحسب على مقياس 4.0 في معظم الجامعات." },
      { q: "كيف أضيف مادة جديدة؟", a: 'اضغط على زر "إضافة مادة" ثم أدخل اسم المادة وعدد الساعات المعتمدة والدرجة الحرفية. سيُحدث المعدل تلقائياً.' },
      { q: "هل يمكنني حساب المعدل الفصلي والتراكمي معاً؟", a: "نعم، تُظهر الحاسبة المعدل الفصلي بناءً على المواد المدخلة، ويمكنك إضافة مواد من فصول سابقة لحساب المعدل التراكمي." },
      { q: "ماذا تعني الدرجات الحرفية مثل A+ و B-؟", a: "كل درجة حرفية لها قيمة رقمية على مقياس 4.0، فمثلاً A+ = 4.0 و B+ = 3.3 و C = 2.0. راجع جدول مقياس الدرجات المعروض في الحاسبة." },
      { q: "هل المواد ذات الساعات المعتمدة الأكبر تؤثر أكثر في المعدل؟", a: "نعم، المادة ذات 4 ساعات معتمدة لها وزن ضعف مادة ذات ساعتين، لذا فإن درجتك فيها تؤثر في معدلك النهائي بدرجة أكبر." },
      { q: "هل يمكنني تجربة درجات متوقعة قبل الامتحانات؟", a: "نعم، أدخل موادك الحالية مع الدرجات المتوقعة لترى أين سيصل معدلك، ثم عدّل درجة مادة واحدة لمعرفة ما تحتاجه لتحقيق هدفك." }
    ],
    bmi: [
      { q: "ما هو مؤشر كتلة الجسم (BMI)؟", a: "مؤشر كتلة الجسم هو مقياس يُستخدم لتقييم وزنك بالنسبة لطولك. يُصنف إلى أربع فئات: نقص الوزن، وزن طبيعي، زيادة الوزن، والسمنة." },
      { q: "أي نظام وحدات يجب أن أستخدم؟", a: "يمكنك استخدام النظام المتري (سنتيمتر/كيلوجرام) أو الإمبراطوري (قدم/رطل). كلاهما يعطي نفس النتيجة الدقيقة." },
      { q: "هل مؤشر كتلة الجسم مناسب للرياضيين؟", a: "قد يكون مؤشر كتلة الجسم مرتفعاً لدى الرياضيين بسبب كتلة العضلات، لكن هذا لا يعني أنهم يعانون من زيادة الوزن. استشر مختص لقياس نسبة الدهون بدقة." },
      { q: "كيف يُحسب نطاق الوزن المثالي؟", a: "يُحسب نطاق الوزن المثالي من طولك باستخدام القيم الصحية للمؤشر (18.5 إلى 24.9)، فيظهر لك أقل وأكبر وزن صحي لطولك." },
      { q: "كم مرة يجب أن أفحص مؤشر كتلة الجسم؟", a: "يُفضل فحصه كل بضعة أشهر لمتابعة الاتجاه العام، بدلاً من التركيز على تقلبات الوزن اليومية الطبيعية." }
    ],
    mortgage: [
      { q: "كيف أحسب دفعتي الشهرية للرهن العقاري؟", a: 'أدخل سعر العقار والدفع المقدم وسعر الفائدة السنوي ومدة القرض، ثم اضغط "احسب الرهن العقاري" لمعرفة دفعتك الشهرية وإجمالي الفائدة.' },
      { q: "ما هو جدول الإطفاء؟", a: "جدول الإطفاء هو جدول يُظهر كيف تُقسم كل دفعة شهرية بين أصل القرض والفائدة، وكيف يقل الرصيد المتبقي شهراً بعد شهر." },
      { q: "كيف يؤثر الدفع المقدم على دفعتي الشهرية؟", a: "الدفع المقدم الأكبر يقلل مبلغ القرض وبالتالي يقلل الدفعة الشهرية وإجمالي الفائدة المدفوعة على مدى عمر القرض." },
      { q: "هل يمكنني توفير المال بدفع دفعات إضافية؟", a: "نعم، دفع دفعة إضافية واحدة سنوياً يمكن أن يختصر سنوات من رهنك العقاري ويوفر آلاف الدولارات في الفائدة." },
      { q: "ما الفرق بين الفائدة الثابتة والمتغيرة؟", a: "الفائدة الثابتة تبقى كما هي طوال مدة القرض، بينما تتغير الفائدة المتغيرة مع ظروف السوق. تستخدم هذه الحاسبة فائدة ثابتة." }
    ],
    compound: [
      { q: "ما هي الفائدة المركبة؟", a: "الفائدة المركبة تعني كسب عوائد على أصولك وعلى الفائدة المتراكمة أيضاً، مما يؤدي إلى نمو أسي لثروتك بمرور الوقت." },
      { q: "كيف أستخدم حاسبة الفائدة المركبة؟", a: 'أدخل مبلغ الاستثمار الأولي والمساهمة الشهرية وسعر الفائدة السنوي وعدد السنوات، ثم اضغط "احسب النمو" لرؤية القيمة المستقبلية لاستثمارك.' },
      { q: "ما الفرق بين المساهمة الشهرية والاستثمار الأولي؟", a: "الاستثمار الأولي هو المبلغ الذي تودعه في البداية، بينما المساهمة الشهرية هي المبلغ الذي تضيفه كل شهر بشكل منتظم." },
      { q: "هل العائد المحسوب مضمون؟", a: "لا، العائد المحسوب هو توقع نظري بافتراض سعر فائدة ثابت. قد تختلف العوائد الفعلية بسبب تقلبات السوق والرسوم والضرائب." },
      { q: "متى يجب أن أبدأ الاستثمار؟", a: "كلما بدأت مبكراً كان أفضل، لأن الفائدة المركبة تحتاج إلى وقت لتعمل. حتى المساهمات الصغيرة تنمو بشكل كبير عبر عقود." }
    ],
    loan: [
      { q: "ما هو القسط الشهري (EMI)؟", a: "القسط الشهري هو المبلغ الثابت الذي تدفعه كل شهر لسداد القرض، ويشمل جزءاً من أصل القرض وجزءاً من الفائدة." },
      { q: "كيف أحسب القسط الشهري لقرضي؟", a: 'أدخل مبلغ القرض وسعر الفائدة السنوي ومدة القرض بالأشهر أو السنوات، ثم اضغط "احسب القرض" لمعرفة قسطك الشهري وإجمالي الفائدة.' },
      { q: "هل تصلح هذه الحاسبة لكل أنواع القروض؟", a: "نعم، تصلح للقروض الشخصية وقروض السيارات والقروض الطلابية والقروض التجارية، طالما أن القرض يستخدم سعر فائدة ثابت ودفعات شهرية متساوية." },
      { q: "كيف أقلل إجمالي الفائدة المدفوعة؟", a: "اختر مدة قرض أقصر إذا استطعت تحمل قسط شهري أعلى، أو قارن بين عدة عروض لاختيار أقل سعر فائدة." },
      { q: "هل تشمل النتائج الرسوم والضرائب؟", a: "لا، تحسب الحاسبة الفائدة فقط. أضف الرسوم الإضافية مثل رسوم إنشاء القرض والتأمين إلى تقديراتك يدوياً." }
    ],
    calories: [
      { q: "كيف تحسب الحاسبة احتياجي من السعرات؟", a: "تستخدم الحاسبة معادلة ميفلين-سان جيور لحساب معدل الأيض الأساسي (BMR)، ثم تضربه في معامل النشاط للحصول على إجمالي إنفاق الطاقة اليومي (TDEE)." },
      { q: "ما هو الفرق بين BMR و TDEE؟", a: "BMR هو السعرات التي يحرقها جسمك في حالة الراحة التامة، بينما TDEE هو BMR مضروباً في معامل نشاطك ليشمل السعرات المحروقة عبر الحركة والتمرين." },
      { q: "كيف أختار مستوى النشاط المناسب؟", a: 'اختر "خامل" إذا كنت لا تتمرن، "نشط قليلاً" للتمرين 1-3 أيام أسبوعياً، "نشط معتدل" لـ 3-5 أيام، "نشط جداً" لـ 6-7 أيام، و"نشط للغاية" إذا كان عملك بدنياً وتمرن أيضاً.' },
      { q: "ما هي العناصر الغذائية الكبرى (الماكروز)؟", a: "العناصر الغذائية الكبرى هي البروتين والكربوهيدرات والدهون. تُظهر الحاسبة كم غرام من كل عنصر تحتاجه يومياً بناءً على توزيع السعرات." },
      { q: "هل يجب أن أتبع السعرات المحسوبة بدقة؟", a: "استخدمها كدليل عام. راقب تقدمك كل أسبوعين وعدّل السعرات بناءً على النتائج. التغييرات التدريجية أكثر استدامة من التغييرات المفاجئة الكبيرة." }
    ],
    geometry: [
      { q: "ما الأشكال التي يمكنني حساب مساحتها؟", a: "تدعم الحاسبة ستة أشكال: المستطيل والمثلث والدائرة وشبه المنحرف ومتوازي الأضلاع والمربع." },
      { q: "كيف أحسب مساحة دائرة؟", a: 'اختر "دائرة" من قائمة الأشكال، ثم أدخل نصف القطر. تُحسب المساحة باستخدام الصيغة π × نصف القطر².' },
      { q: "هل يمكنني حساب المحيط أيضاً؟", a: "نعم، تُظهر الحاسبة المساحة والمحيط معاً لكل شكل تختاره." },
      { q: "كيف أحسب مساحة غرفة لتقدير تكلفة الأرضيات؟", a: 'اختر "مستطيل" وأدخل الطول والعرض بالأمتار، ثم اضرب المساحة في سعر المتر المربع، وأضف 10% للهالك والقص.' },
      { q: "ما قيمة π المستخدمة في الحاسبة؟", a: "تستخدم الحاسبة قيمة π ≈ 3.14159، وهي دقيقة بما يكفي لجميع التطبيقات العملية بما فيها البناء والهندسة." }
    ]
  },
  en: {
    age: [
      { q: "How do I calculate my exact age?", a: 'Enter your birth date in the "Birth Date" field, set the target date you want to calculate age at, then click "Calculate Age". The result shows years, months, and days precisely.' },
      { q: "Can I convert dates between Gregorian and Hijri calendars?", a: 'Yes, use the "Hijri ↔ Gregorian Converter" section below the calculator. Choose the conversion direction, enter the date in YYYY-MM-DD format, then click "Convert".' },
      { q: "How is my zodiac sign determined?", a: "Your zodiac sign is automatically determined by the month and day of your birth date, not the year. It stays the same throughout your life." },
      { q: "Is the calculator accurate enough for official use?", a: "The calculator is accurate for general use, but for official documents we recommend verifying with an approved calendar due to slight differences between Hijri calculation methods." },
      { q: "What are leap years and how do they affect age calculation?", a: "Leap years add an extra day to February every four years. The calculator accounts for them automatically when computing total days." }
    ],
    gpa: [
      { q: "What is GPA (Grade Point Average)?", a: "GPA is a weighted average of your grades based on the credit hours of each course. It is calculated on a 4.0 scale at most universities." },
      { q: "How do I add a new course?", a: 'Click "Add Course" then enter the course name, credit hours, and letter grade. The GPA updates automatically.' },
      { q: "Can I calculate both semester and cumulative GPA?", a: "Yes, the calculator shows your semester GPA based on entered courses, and you can add courses from previous semesters to compute your cumulative GPA." },
      { q: "What do letter grades like A+ and B- mean?", a: "Each letter grade has a numeric value on the 4.0 scale, e.g., A+ = 4.0, B+ = 3.3, C = 2.0. See the grade scale table displayed in the calculator." },
      { q: "Do higher-credit courses affect GPA more?", a: "Yes, courses with more credit hours carry more weight in GPA calculation, so your grade in them impacts your final GPA more significantly." }
    ],
    bmi: [
      { q: "What is Body Mass Index (BMI)?", a: "BMI is a measure used to assess your weight relative to your height. It is classified into four categories: underweight, normal, overweight, and obese." },
      { q: "Which unit system should I use?", a: "You can use the metric system (cm/kg) or the imperial system (ft/lbs). Both give the same accurate result." },
      { q: "Is BMI suitable for athletes?", a: "BMI may be high for athletes due to muscle mass, but this does not mean they are overweight. Consult a specialist for accurate body fat measurement." },
      { q: "What is the ideal weight range?", a: "The ideal weight range is calculated based on your height using healthy BMI values (18.5 to 24.9). It shows the healthy weight appropriate for your height." },
      { q: "How often should I check my BMI?", a: "It is recommended to review your BMI every few months rather than focusing on daily natural weight fluctuations." }
    ],
    mortgage: [
      { q: "How do I calculate my monthly mortgage payment?", a: 'Enter the property price, down payment, annual interest rate, and loan term, then click "Calculate Mortgage" to see your monthly payment and total interest.' },
      { q: "What is an amortization schedule?", a: "An amortization schedule is a table showing how each monthly payment is split between principal and interest, and how the remaining balance decreases month by month." },
      { q: "How does the down payment affect my monthly payment?", a: "A larger down payment reduces the loan amount, which lowers your monthly payment and total interest paid over the life of the loan." },
      { q: "Can I save money by making extra payments?", a: "Yes, making one extra payment per year can cut years off your mortgage and save thousands of dollars in interest." },
      { q: "What is the difference between fixed and variable interest rates?", a: "A fixed rate stays the same throughout the loan term, while a variable rate changes with market conditions. This calculator uses a fixed rate." }
    ],
    compound: [
      { q: "What is compound interest?", a: "Compound interest means earning returns on your principal and on accumulated interest as well, leading to exponential growth of your wealth over time." },
      { q: "How do I use the compound interest calculator?", a: 'Enter your initial investment, monthly contribution, annual interest rate, and number of years, then click "Calculate Growth" to see the future value.' },
      { q: "What is the difference between monthly contribution and initial investment?", a: "The initial investment is the amount you deposit upfront, while the monthly contribution is the amount you add each month regularly." },
      { q: "Is the calculated return guaranteed?", a: "No, the calculated return is a theoretical projection based on a fixed interest rate. Actual returns may vary due to market fluctuations, fees, and taxes." },
      { q: "When should I start investing?", a: "The earlier you start, the better, because compound interest needs time to work. Even small contributions grow significantly over decades." }
    ],
    loan: [
      { q: "What is EMI (Equated Monthly Installment)?", a: "EMI is the fixed amount you pay each month to repay a loan, consisting of a portion of the principal and a portion of the interest." },
      { q: "How do I calculate my monthly loan payment?", a: 'Enter the loan amount, annual interest rate, and loan term in months or years, then click "Calculate Loan" to see your monthly payment and total interest.' },
      { q: "Does this calculator work for all types of loans?", a: "Yes, it works for personal, auto, student, and business loans, as long as the loan uses a fixed interest rate and equal monthly payments." },
      { q: "How do I reduce total interest paid?", a: "Choose a shorter loan term if you can afford the higher monthly payment, or compare multiple offers to find the lowest interest rate." },
      { q: "Are fees and taxes included in this calculator?", a: "No, this calculator computes interest only. Add extra fees like origination fees and insurance to your estimates manually." }
    ],
    calories: [
      { q: "How does the calculator determine my calorie needs?", a: "It uses the Mifflin-St Jeor equation to compute your Basal Metabolic Rate (BMR), then multiplies it by an activity factor to get your Total Daily Energy Expenditure (TDEE)." },
      { q: "What is the difference between BMR and TDEE?", a: "BMR is the calories your body burns at complete rest, while TDEE is BMR multiplied by your activity factor to include calories burned through movement and exercise." },
      { q: "How do I choose the right activity level?", a: 'Choose "sedentary" if you do not exercise, "lightly active" for 1-3 days/week, "moderately active" for 3-5 days, "very active" for 6-7 days, and "extra active" if you have a physical job and also exercise.' },
      { q: "What are macronutrients (macros)?", a: "Macronutrients are protein, carbohydrates, and fats. The calculator shows how many grams of each you need daily based on your calorie distribution." },
      { q: "Should I follow the calculated calories exactly?", a: "Use them as a general guide. Monitor your progress every two weeks and adjust calories based on results. Gradual changes are more sustainable than sudden large ones." }
    ],
    geometry: [
      { q: "What shapes can I calculate the area of?", a: "The calculator supports six shapes: rectangle, triangle, circle, trapezoid, parallelogram, and square." },
      { q: "How do I calculate the area of a circle?", a: 'Select "Circle" from the shape list, then enter the radius. The area is calculated using the formula π × radius².' },
      { q: "Can I also calculate the perimeter?", a: "Yes, the calculator displays both area and perimeter for every shape you select." },
      { q: "How do I calculate a room area for flooring cost?", a: 'Select "Rectangle" and enter the room length and width in meters. Multiply the area by the price per square meter for cost, and add 10% for waste.' },
      { q: "What value of π does the calculator use?", a: "The calculator uses π ≈ 3.14159, which is accurate enough for all practical applications." }
    ]
  },
  es: {
    age: [
      { q: "¿Cómo calculo mi edad exacta?", a: 'Ingrese su fecha de nacimiento en el campo "Fecha de Nacimiento", establezca la fecha objetivo y haga clic en "Calcular Edad". El resultado muestra años, meses y días con precisión.' },
      { q: "¿Puedo convertir fechas entre los calendarios gregoriano e hijri?", a: 'Sí, use la sección "Conversor Hijri ↔ Gregoriano" debajo de la calculadora. Elija la dirección, ingrese la fecha en formato YYYY-MM-DD y haga clic en "Convertir".' },
      { q: "¿Cómo se determina mi signo zodiacal?", a: "Su signo zodiacal se determina automáticamente por el mes y día de su fecha de nacimiento, no por el año. Permanece igual toda su vida." },
      { q: "¿Es la calculadora precisa para uso oficial?", a: "La calculadora es precisa para uso general, pero para documentos oficiales recomendamos verificar con un calendario aprobado debido a ligeras diferencias entre métodos de cálculo hijri." },
      { q: "¿Qué son los años bisiestos y cómo afectan el cálculo?", a: "Los años bisiestos añaden un día extra a febrero cada cuatro años. La calculadora los tiene en cuenta automáticamente al calcular los días totales." }
    ],
    gpa: [
      { q: "¿Qué es el GPA (Promedio de Calificaciones)?", a: "El GPA es un promedio ponderado de sus calificaciones basado en las horas de crédito de cada curso. Se calcula en una escala de 4.0 en la mayoría de las universidades." },
      { q: "¿Cómo añado un nuevo curso?", a: 'Haga clic en "Añadir Curso" e ingrese el nombre del curso, las horas de crédito y la calificación. El GPA se actualiza automáticamente.' },
      { q: "¿Puedo calcular el promedio semestral y acumulado?", a: "Sí, la calculadora muestra su promedio semestral y puede añadir cursos de semestres anteriores para calcular el promedio acumulado." },
      { q: "¿Qué significan las calificaciones como A+ y B-?", a: "Cada calificación tiene un valor numérico en la escala 4.0, por ejemplo, A+ = 4.0, B+ = 3.3, C = 2.0. Consulte la tabla de escala de calificaciones." },
      { q: "¿Los cursos con más créditos afectan más el GPA?", a: "Sí, los cursos con más horas de crédito tienen mayor peso en el cálculo del GPA, por lo que su calificación impacta más significativamente." }
    ],
    bmi: [
      { q: "¿Qué es el Índice de Masa Corporal (IMC)?", a: "El IMC es una medida que evalúa su peso en relación con su altura. Se clasifica en cuatro categorías: bajo peso, normal, sobrepeso y obesidad." },
      { q: "¿Qué sistema de unidades debo usar?", a: "Puede usar el sistema métrico (cm/kg) o el imperial (ft/lbs). Ambos dan el mismo resultado preciso." },
      { q: "¿Es el IMC adecuado para atletas?", a: "El IMC puede ser alto para los atletas debido a la masa muscular, pero esto no significa que tengan sobrepeso. Consulte a un especialista para medir la grasa corporal." },
      { q: "¿Cuál es el rango de peso ideal?", a: "El rango de peso ideal se calcula según su altura usando valores saludables de IMC (18.5 a 24.9)." },
      { q: "¿Con qué frecuencia debo revisar mi IMC?", a: "Se recomienda revisar el IMC cada pocos meses en lugar de centrarse en las fluctuaciones diarias naturales de peso." }
    ],
    mortgage: [
      { q: "¿Cómo calculo mi pago mensual de hipoteca?", a: 'Ingrese el precio de la propiedad, el pago inicial, la tasa de interés anual y el plazo del préstamo, luego haga clic en "Calcular Hipoteca".' },
      { q: "¿Qué es una tabla de amortización?", a: "Es una tabla que muestra cómo se divide cada pago mensual entre capital e intereses, y cómo disminuye el saldo mes a mes." },
      { q: "¿Cómo afecta el pago inicial al pago mensual?", a: "Un pago inicial mayor reduce el monto del préstamo, lo que disminuye el pago mensual y los intereses totales." },
      { q: "¿Puedo ahorrar dinero haciendo pagos adicionales?", a: "Sí, hacer un pago adicional al año puede reducir años de su hipoteca y ahorrar miles en intereses." },
      { q: "¿Cuál es la diferencia entre tasa fija y variable?", a: "La tasa fija permanece igual durante el préstamo, mientras que la variable cambia con las condiciones del mercado. Esta calculadora usa tasa fija." }
    ],
    compound: [
      { q: "¿Qué es el interés compuesto?", a: "El interés compuesto significa ganar rendimientos sobre su capital y sobre los intereses acumulados, lo que genera crecimiento exponencial." },
      { q: "¿Cómo uso la calculadora de interés compuesto?", a: 'Ingrese la inversión inicial, la aportación mensual, la tasa de interés anual y los años, luego haga clic en "Calcular Crecimiento".' },
      { q: "¿Cuál es la diferencia entre aportación mensual e inversión inicial?", a: "La inversión inicial es el monto que deposita al principio, mientras que la aportación mensual es lo que añade cada mes." },
      { q: "¿Está garantizado el rendimiento calculado?", a: "No, es una proyección teórica basada en una tasa fija. Los rendimientos reales pueden variar por fluctuaciones del mercado, comisiones e impuestos." },
      { q: "¿Cuándo debo empezar a invertir?", a: "Cuanto antes empiece, mejor, porque el interés compuesto necesita tiempo. Incluso las pequeñas aportaciones crecen significativamente en décadas." }
    ],
    loan: [
      { q: "¿Qué es la cuota mensual (EMI)?", a: "La cuota mensual es el monto fijo que paga cada mes para amortizar un préstamo, compuesto por una parte del capital y una de los intereses." },
      { q: "¿Cómo calculo mi pago mensual del préstamo?", a: 'Ingrese el monto del préstamo, la tasa de interés anual y el plazo, luego haga clic en "Calcular Préstamo".' },
      { q: "¿Funciona para todo tipo de préstamos?", a: "Sí, funciona para préstamos personales, de auto, estudiantiles y comerciales con tasa fija y pagos mensuales iguales." },
      { q: "¿Cómo reduzco los intereses totales?", a: "Elija un plazo más corto si puede pagar una cuota mayor, o compare varias ofertas para encontrar la tasa más baja." },
      { q: "¿Se incluyen comisiones e impuestos?", a: "No, esta calculadora solo calcula intereses. Añada comisiones adicionales manualmente a sus estimaciones." }
    ],
    calories: [
      { q: "¿Cómo determina la calculadora mis necesidades calóricas?", a: "Usa la ecuación Mifflin-St Jeor para calcular la Tasa Metabólica Basal (TMB), luego la multiplica por un factor de actividad para obtener el TDEE." },
      { q: "¿Cuál es la diferencia entre TMB y TDEE?", a: "La TMB son las calorías que su cuerpo quema en reposo total, mientras que el TDEE es la TMB multiplicada por su factor de actividad." },
      { q: "¿Cómo elijo el nivel de actividad correcto?", a: 'Elija "sedentario" si no hace ejercicio, "ligeramente activo" para 1-3 días/semana, "moderadamente activo" para 3-5 días, "muy activo" para 6-7 días.' },
      { q: "¿Qué son los macronutrientes?", a: "Los macronutrientes son proteínas, carbohidratos y grasas. La calculadora muestra cuántos gramos de cada uno necesita diariamente." },
      { q: "¿Debo seguir las calorías calculadas exactamente?", a: "Úselas como guía general. Monitoree su progreso cada dos semanas y ajuste las calorías según los resultados." }
    ],
    geometry: [
      { q: "¿Qué figuras puedo calcular?", a: "La calculadora soporta seis figuras: rectángulo, triángulo, círculo, trapecio, paralelogramo y cuadrado." },
      { q: "¿Cómo calculo el área de un círculo?", a: 'Seleccione "Círculo" e ingrese el radio. El área se calcula con la fórmula π × radio².' },
      { q: "¿Puedo calcular el perímetro también?", a: "Sí, la calculadora muestra tanto el área como el perímetro para cada figura seleccionada." },
      { q: "¿Cómo calculo el área de una habitación?", a: 'Seleccione "Rectángulo" e ingrese el largo y ancho en metros. Multiplique el área por el precio por metro cuadrado.' },
      { q: "¿Qué valor de π usa la calculadora?", a: "La calculadora usa π ≈ 3.14159, preciso para todas las aplicaciones prácticas." }
    ]
  },
  fr: {
    age: [
      { q: "Comment calculer mon âge exact ?", a: `Entrez votre date de naissance dans le champ "Date de Naissance", définissez la date cible, puis cliquez sur "Calculer l'Âge". Le résultat affiche années, mois et jours.` },
      { q: "Puis-je convertir des dates entre calendriers grégorien et hégirien ?", a: 'Oui, utilisez la section "Convertisseur Hégirien ↔ Grégorien" sous la calculatrice. Choisissez la direction, entrez la date au format YYYY-MM-DD, puis cliquez sur "Convertir".' },
      { q: "Comment mon signe du zodiaque est-il déterminé ?", a: "Votre signe est déterminé automatiquement par le mois et le jour de votre naissance, pas l'année. Il reste le même toute votre vie." },
      { q: "La calculatrice est-elle précise pour un usage officiel ?", a: "Elle est précise pour un usage général, mais pour les documents officiels, vérifiez avec un calendrier approuvé en raison de légères différences entre méthodes de calcul hégirien." },
      { q: "Que sont les années bissextiles et comment affectent-elles le calcul ?", a: "Les années bissextiles ajoutent un jour supplémentaire en février tous les quatre ans. La calculatrice en tient compte automatiquement." }
    ],
    gpa: [
      { q: "Qu'est-ce que le GPA ?", a: "Le GPA est une moyenne pondérée de vos notes basée sur les crédits de chaque cours. Il est calculé sur une échelle de 4.0 dans la plupart des universités." },
      { q: "Comment ajouter un nouveau cours ?", a: 'Cliquez sur "Ajouter un Cours" puis entrez le nom du cours, les crédits et la note. Le GPA se met à jour automatiquement.' },
      { q: "Puis-je calculer le GPA semestriel et cumulatif ?", a: "Oui, la calculatrice affiche votre GPA semestriel et vous pouvez ajouter des cours des semestres précédents pour le GPA cumulatif." },
      { q: "Que signifient les notes comme A+ et B- ?", a: "Chaque note a une valeur numérique sur l'échelle 4.0, par exemple A+ = 4.0, B+ = 3.3, C = 2.0. Consultez le tableau de l'échelle des notes." },
      { q: "Les cours à plus de crédits affectent-ils plus le GPA ?", a: "Oui, les cours avec plus de crédits ont un poids plus important, donc votre note les concernant a un impact plus significatif." }
    ],
    bmi: [
      { q: "Qu'est-ce que l'IMC ?", a: "L'IMC est une mesure qui évalue votre poids par rapport à votre taille. Il est classé en quatre catégories : insuffisant, normal, surpoids et obésité." },
      { q: "Quel système d'unités utiliser ?", a: "Vous pouvez utiliser le système métrique (cm/kg) ou impérial (pi/lbs). Les deux donnent le même résultat précis." },
      { q: "L'IMC convient-il aux athlètes ?", a: "L'IMC peut être élevé pour les athlètes en raison de la masse musculaire. Consultez un spécialiste pour mesurer la graisse corporelle." },
      { q: "Quelle est la plage de poids idéal ?", a: "Elle est calculée selon votre taille en utilisant les valeurs saines d'IMC (18.5 à 24.9)." },
      { q: "À quelle fréquence vérifier mon IMC ?", a: "Il est recommandé de vérifier l'IMC tous les quelques mois plutôt que de se concentrer sur les fluctuations quotidiennes." }
    ],
    mortgage: [
      { q: "Comment calculer ma mensualité hypothécaire ?", a: `Entrez le prix du bien, la mise de fonds, le taux d'intérêt annuel et la durée, puis cliquez sur "Calculer l'Hypothèque".` },
      { q: "Qu'est-ce qu'un tableau d'amortissement ?", a: "C'est un tableau montrant comment chaque mensualité se répartit entre capital et intérêts, et comment le solde diminue." },
      { q: "Comment la mise de fonds affecte-t-elle la mensualité ?", a: "Une mise de fonds plus importante réduit le montant du prêt, ce qui diminue la mensualité et les intérêts totaux." },
      { q: "Puis-je économiser en faisant des paiements supplémentaires ?", a: "Oui, un paiement supplémentaire par an peut réduire de plusieurs années votre hypothèque et économiser des milliers." },
      { q: "Quelle est la différence entre taux fixe et variable ?", a: "Le taux fixe reste le même pendant toute la durée, tandis que le variable change avec les conditions du marché. Cette calculatrice utilise un taux fixe." }
    ],
    compound: [
      { q: "Qu'est-ce que l'intérêt composé ?", a: "L'intérêt composé signifie gagner des rendements sur votre capital et sur les intérêts accumulés, créant une croissance exponentielle." },
      { q: "Comment utiliser la calculatrice d'intérêts composés ?", a: `Entrez l'investissement initial, le versement mensuel, le taux annuel et les années, puis cliquez sur "Calculer la Croissance".` },
      { q: "Quelle est la différence entre versement mensuel et investissement initial ?", a: "L'investissement initial est le montant déposé au départ, tandis que le versement mensuel est ce que vous ajoutez chaque mois." },
      { q: "Le rendement calculé est-il garanti ?", a: "Non, c'est une projection théorique basée sur un taux fixe. Les rendements réels peuvent varier." },
      { q: "Quand dois-je commencer à investir ?", a: "Plus tôt vous commencez, mieux c'est, car l'intérêt composé a besoin de temps. Même de petites contributions croissent sur des décennies." }
    ],
    loan: [
      { q: "Qu'est-ce que la mensualité (EMI) ?", a: "C'est le montant fixe que vous payez chaque mois pour rembourser un prêt, comprenant une part de capital et une part d'intérêts." },
      { q: "Comment calculer ma mensualité de prêt ?", a: `Entrez le montant du prêt, le taux d'intérêt annuel et la durée, puis cliquez sur "Calculer le Prêt".` },
      { q: "Cela fonctionne-t-il pour tous les types de prêts ?", a: "Oui, pour les prêts personnels, auto, étudiants et commerciaux à taux fixe et mensualités égales." },
      { q: "Comment réduire les intérêts totaux ?", a: "Choisissez une durée plus courte si vous pouvez assumer une mensualité plus élevée, ou comparez plusieurs offres." },
      { q: "Les frais et taxes sont-ils inclus ?", a: "Non, cette calculatrice ne calcule que les intérêts. Ajoutez les frais supplémentaires manuellement." }
    ],
    calories: [
      { q: "Comment la calculatrice détermine-t-elle mes besoins caloriques ?", a: "Elle utilise l'équation Mifflin-St Jeor pour le métabolisme de base (BMR), puis le multiplie par un facteur d'activité pour le TDEE." },
      { q: "Quelle est la différence entre BMR et TDEE ?", a: "Le BMR est les calories brûlées au repos total, tandis que le TDEE est le BMR multiplié par votre facteur d'activité." },
      { q: "Comment choisir le bon niveau d'activité ?", a: 'Choisissez "sédentaire" sans exercice, "légèrement actif" pour 1-3 jours/semaine, "modérément actif" pour 3-5 jours, "très actif" pour 6-7 jours.' },
      { q: "Que sont les macronutriments ?", a: "Ce sont les protéines, glucides et lipides. La calculatrice montre combien de grammes de chaque vous sont nécessaires." },
      { q: "Dois-je suivre exactement les calories calculées ?", a: "Utilisez-les comme guide. Surveillez vos progrès toutes les deux semaines et ajustez." }
    ],
    geometry: [
      { q: "Quelles formes puis-je calculer ?", a: "La calculatrice supporte six formes : rectangle, triangle, cercle, trapèze, parallélogramme et carré." },
      { q: "Comment calculer l'aire d'un cercle ?", a: `Sélectionnez "Cercle" et entrez le rayon. L'aire est calculée avec π × rayon².` },
      { q: "Puis-je calculer le périmètre aussi ?", a: "Oui, la calculatrice affiche l'aire et le périmètre pour chaque forme." },
      { q: "Comment calculer l'aire d'une pièce ?", a: `Sélectionnez "Rectangle" et entrez la longueur et largeur en mètres. Multipliez l'aire par le prix au mètre carré.` },
      { q: "Quelle valeur de π utilise la calculatrice ?", a: "La calculatrice utilise π ≈ 3.14159, précis pour toutes les applications pratiques." }
    ]
  },
  de: {
    age: [
      { q: "Wie berechne ich mein genaues Alter?", a: 'Geben Sie Ihr Geburtsdatum in das Feld "Geburtsdatum" ein, setzen Sie das Zieldatum und klicken Sie auf "Alter berechnen". Das Ergebnis zeigt Jahre, Monate und Tage.' },
      { q: "Kann ich zwischen gregorianischen und hidschri Daten konvertieren?", a: 'Ja, verwenden Sie den "Hidschri ↔ Gregorianisch Konverter" unter der Rechnung. Wählen Sie die Richtung, geben Sie das Datum als YYYY-MM-DD ein und klicken Sie auf "Konvertieren".' },
      { q: "Wie wird mein Sternzeichen bestimmt?", a: "Ihr Sternzeichen wird automatisch durch Monat und Tag Ihres Geburtsdatums bestimmt, nicht durch das Jahr. Es bleibt lebenslang gleich." },
      { q: "Ist der Rechner für offizielle Zwecke genau genug?", a: "Er ist für allgemeine Nutzung genau, aber für offizielle Dokumente empfehlen wir die Verifizierung mit einem genehmigten Kalender." },
      { q: "Was sind Schaltjahre und wie beeinflussen sie die Berechnung?", a: "Schaltjahre fügen Februar alle vier Jahre einen Tag hinzu. Der Rechner berücksichtigt sie automatisch." }
    ],
    gpa: [
      { q: "Was ist der GPA?", a: "Der GPA ist ein gewichteter Durchschnitt Ihrer Noten basierend auf den Credits jedes Kurses. Er wird auf einer 4.0-Skala berechnet." },
      { q: "Wie füge ich einen neuen Kurs hinzu?", a: 'Klicken Sie auf "Kurs hinzufügen" und geben Sie Kursname, Credits und Note ein. Der GPA aktualisiert sich automatisch.' },
      { q: "Kann ich Semester- und Gesamt-GPA berechnen?", a: "Ja, der Rechner zeigt Ihren Semester-GPA und Sie können Kurse früherer Semester hinzufügen für den Gesamt-GPA." },
      { q: "Was bedeuten Noten wie A+ und B-?", a: "Jede Note hat einen numerischen Wert auf der 4.0-Skala, z.B. A+ = 4.0, B+ = 3.3, C = 2.0. Siehe die Notenskala-Tabelle." },
      { q: "Beeinflussen Kurse mit mehr Credits den GPA mehr?", a: "Ja, Kurse mit mehr Credits haben ein höheres Gewicht, daher wirkt sich Ihre Note dort stärker aus." }
    ],
    bmi: [
      { q: "Was ist der BMI?", a: "Der BMI ist ein Maß, das Ihr Gewicht relativ zu Ihrer Größe bewertet. Er wird in vier Kategorien eingeteilt: Untergewicht, Normalgewicht, Übergewicht und Adipositas." },
      { q: "Welches Einheitensystem soll ich verwenden?", a: "Sie können metrisch (cm/kg) oder imperial (ft/lbs) verwenden. Beide geben dasselbe genaue Ergebnis." },
      { q: "Ist der BMI für Sportler geeignet?", a: "Der BMI kann bei Sportlern wegen der Muskelmasse hoch sein. Konsultieren Sie einen Spezialisten für Körperfettmessung." },
      { q: "Was ist der Idealgewichtsbereich?", a: "Er wird basierend auf Ihrer Größe mit gesunden BMI-Werten (18.5 bis 24.9) berechnet." },
      { q: "Wie oft sollte ich meinen BMI überprüfen?", a: "Es wird empfohlen, den BMI alle paar Monate zu überprüfen statt sich auf tägliche Schwankungen zu konzentrieren." }
    ],
    mortgage: [
      { q: "Wie berechne ich meine monatliche Hypotheksrate?", a: 'Geben Sie Immobilienpreis, Anzahlung, Zinssatz und Laufzeit ein, dann klicken Sie auf "Hypothek berechnen".' },
      { q: "Was ist ein Tilgungsplan?", a: "Eine Tabelle, die zeigt, wie jede monatliche Rate zwischen Tilgung und Zinsen aufgeteilt wird und wie die Restschuld sinkt." },
      { q: "Wie beeinflusst die Anzahlung die monatliche Rate?", a: "Eine höhere Anzahlung reduziert die Kreditsumme und senkt damit die monatliche Rate und die Gesamtzinsen." },
      { q: "Kann ich durch zusätzliche Zahlungen sparen?", a: "Ja, eine zusätzliche Zahlung pro Jahr kann Jahre von Ihrer Hypothek streichen und Tausende sparen." },
      { q: "Was ist der Unterschied zwischen festem und variablem Zinssatz?", a: "Ein fester Zinssatz bleibt gleich, ein variabler ändert sich mit den Marktbedingungen. Dieser Rechner verwendet einen festen Zinssatz." }
    ],
    compound: [
      { q: "Was ist Zinseszins?", a: "Zinseszins bedeutet Erträge auf Ihr Kapital und auf angesammelte Zinsen, was zu exponentiellem Wachstum führt." },
      { q: "Wie verwende ich den Zinseszinsrechner?", a: 'Geben Sie Anfangsinvestition, monatlichen Beitrag, Zinssatz und Jahre ein, dann klicken Sie auf "Wachstum berechnen".' },
      { q: "Was ist der Unterschied zwischen monatlichem Beitrag und Anfangsinvestition?", a: "Die Anfangsinvestition ist der anfängliche Betrag, der monatliche Beitrag ist was Sie jeden Monat hinzufügen." },
      { q: "Ist die berechnete Rendite garantiert?", a: "Nein, es ist eine theoretische Projektion. Tatsächliche Erträge können durch Marktschwankungen, Gebühren und Steuern abweichen." },
      { q: "Wann sollte ich anfangen zu investieren?", a: "Je früher, desto besser, da Zinseszins Zeit braucht. Auch kleine Beiträge wachsen über Jahrzehnte erheblich." }
    ],
    loan: [
      { q: "Was ist eine monatliche Rate (EMI)?", a: "Die monatliche Rate ist der feste Betrag, den Sie jeden Monat zur Rückzahlung eines Kredits zahlen, bestehend aus Tilgung und Zinsen." },
      { q: "Wie berechne ich meine monatliche Kreditrate?", a: 'Geben Sie Kreditsumme, Zinssatz und Laufzeit ein, dann klicken Sie auf "Kredit berechnen".' },
      { q: "Funktioniert das für alle Kreditarten?", a: "Ja, für persönliche, Auto-, Studien- und Geschäftskredite mit festem Zinssatz und gleichen monatlichen Raten." },
      { q: "Wie reduziere ich die Gesamtzinsen?", a: "Wählen Sie eine kürzere Laufzeit, wenn Sie die höhere Rate verkraften können, oder vergleichen Sie mehrere Angebote." },
      { q: "Sind Gebühren und Steuern enthalten?", a: "Nein, dieser Rechner berechnet nur Zinsen. Fügen Sie zusätzliche Gebühren manuell hinzu." }
    ],
    calories: [
      { q: "Wie bestimmt der Rechner meinen Kalorienbedarf?", a: "Er verwendet die Mifflin-St Jeor-Gleichung für den Grundumsatz (BMR) und multipliziert mit einem Aktivitätsfaktor für den Gesamtenergiebedarf (TDEE)." },
      { q: "Was ist der Unterschied zwischen BMR und TDEE?", a: "BMR sind die Kalorien in völliger Ruhe, TDEE ist BMR multipliziert mit Ihrem Aktivitätsfaktor." },
      { q: "Wie wähle ich das richtige Aktivitätsniveau?", a: 'Wählen Sie "sitzend" ohne Sport, "leicht aktiv" für 1-3 Tage/Woche, "mäßig aktiv" für 3-5 Tage, "sehr aktiv" für 6-7 Tage.' },
      { q: "Was sind Makronährstoffe?", a: "Das sind Protein, Kohlenhydrate und Fette. Der Rechner zeigt, wie viele Gramm Sie täglich benötigen." },
      { q: "Sollte ich die Kalorien genau befolgen?", a: "Verwenden Sie sie als Leitfaden. Überwachen Sie Ihren Fortschritt alle zwei Wochen und passen Sie an." }
    ],
    geometry: [
      { q: "Welche Formen kann ich berechnen?", a: "Der Rechner unterstützt sechs Formen: Rechteck, Dreieck, Kreis, Trapez, Parallelogramm und Quadrat." },
      { q: "Wie berechne ich die Fläche eines Kreises?", a: 'Wählen Sie "Kreis" und geben Sie den Radius ein. Die Fläche wird mit π × Radius² berechnet.' },
      { q: "Kann ich auch den Umfang berechnen?", a: "Ja, der Rechner zeigt sowohl Fläche als auch Umfang für jede Form." },
      { q: "Wie berechne ich die Fläche eines Raumes?", a: 'Wählen Sie "Rechteck" und geben Sie Länge und Breite in Metern ein. Multiplizieren Sie die Fläche mit dem Preis pro Quadratmeter.' },
      { q: "Welchen π-Wert verwendet der Rechner?", a: "Der Rechner verwendet π ≈ 3.14159, genau genug für alle praktischen Anwendungen." }
    ]
  }
};
function getFAQs(lang, calcId) {
  var _a;
  return ((_a = faqs[lang]) == null ? void 0 : _a[calcId]) ?? faqs.en[calcId];
}
const RELATED = {
  age: ["bmi", "calories", "gpa"],
  gpa: ["age", "calories", "bmi"],
  bmi: ["calories", "age", "gpa"],
  mortgage: ["loan", "compound", "calories"],
  compound: ["loan", "mortgage", "calories"],
  loan: ["mortgage", "compound", "calories"],
  calories: ["bmi", "age", "geometry"],
  geometry: ["mortgage", "loan", "calories"]
};
const RELATED_HEADING = {
  ar: "حاسبات ذات صلة",
  en: "Related Calculators",
  es: "Calculadoras relacionadas",
  fr: "Calculatrices associées",
  de: "Ähnliche Rechner"
};
function SEOContent({ calculatorId }) {
  const { t, lang } = useApp();
  const guide = t.seoGuides[calculatorId];
  const faqs2 = getFAQs(lang, calculatorId);
  const renderMarkdown = (md) => {
    const lines = md.split("\n");
    const elements = [];
    let listItems = [];
    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          /* @__PURE__ */ jsx("ul", { className: "my-3 list-disc space-y-1 ps-6 text-slate-600 dark:text-slate-300", children: listItems }, `ul-${elements.length}`)
        );
        listItems = [];
      }
    };
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.startsWith("## ")) {
        flushList();
        elements.push(
          /* @__PURE__ */ jsx("h2", { className: "mt-6 mb-3 text-xl font-bold text-slate-800 dark:text-white", children: line.replace("## ", "") }, i)
        );
      } else if (line.startsWith("### ")) {
        flushList();
        elements.push(
          /* @__PURE__ */ jsx("h3", { className: "mt-5 mb-2 text-lg font-semibold text-slate-700 dark:text-slate-200", children: line.replace("### ", "") }, i)
        );
      } else if (line.startsWith("- ")) {
        const content = renderInline(line.replace("- ", ""));
        listItems.push(/* @__PURE__ */ jsx("li", { children: content }, i));
      } else if (line.trim() === "") {
        flushList();
      } else {
        flushList();
        elements.push(
          /* @__PURE__ */ jsx("p", { className: "my-2 leading-relaxed text-slate-600 dark:text-slate-300", children: renderInline(line) }, i)
        );
      }
    }
    flushList();
    return elements;
  };
  const renderInline = (text) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return /* @__PURE__ */ jsx("strong", { className: "font-semibold text-slate-700 dark:text-slate-200", children: part.slice(2, -2) }, i);
      }
      return part;
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("article", { className: "mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8", children: renderMarkdown(guide) }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-4 text-xl font-bold text-slate-800 dark:text-white", children: RELATED_HEADING[lang] ?? RELATED_HEADING.en }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-3 sm:grid-cols-3", children: RELATED[calculatorId].map((id) => {
        var _a;
        return /* @__PURE__ */ jsxs(
          "a",
          {
            href: calculatorPath(id),
            className: "flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-brand-400 hover:bg-brand-50 dark:border-slate-600 dark:text-slate-200 dark:hover:border-brand-500 dark:hover:bg-brand-900/20",
            children: [
              /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: (_a = CALCULATORS.find((c) => c.id === id)) == null ? void 0 : _a.icon }),
              t.calculators[id].name
            ]
          },
          id
        );
      }) })
    ] }),
    /* @__PURE__ */ jsx(FAQAccordion, { items: faqs2, title: t.pages.faqTitle })
  ] });
}
function calculateAge(birth, target) {
  let years = target.getFullYear() - birth.getFullYear();
  let months = target.getMonth() - birth.getMonth();
  let days = target.getDate() - birth.getDate();
  if (days < 0) {
    months--;
    const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  const totalMs = target.getTime() - birth.getTime();
  const totalDays = Math.floor(totalMs / (1e3 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = years * 12 + months;
  const birthWeekday = birth.getDay();
  const nextBirthday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
  if (nextBirthday < target) {
    nextBirthday.setFullYear(target.getFullYear() + 1);
  }
  const daysToBirthday = Math.ceil((nextBirthday.getTime() - target.getTime()) / (1e3 * 60 * 60 * 24));
  const zodiacIndex = getZodiacIndex(birth.getMonth() + 1, birth.getDate());
  return { years, months, days, totalDays, totalWeeks, totalMonths, birthWeekday, daysToBirthday, zodiacIndex };
}
function getZodiacIndex(month, day) {
  const zodiacStartDates = [
    [1, 20],
    [2, 19],
    [3, 21],
    [4, 20],
    [5, 21],
    [6, 21],
    [7, 23],
    [8, 23],
    [9, 23],
    [10, 23],
    [11, 22],
    [12, 22]
  ];
  let index = 0;
  for (let i = 0; i < 12; i++) {
    if (month === zodiacStartDates[i][0] && day >= zodiacStartDates[i][1]) {
      index = (i + 1) % 12;
      break;
    }
    if (month === zodiacStartDates[i][0] && day < zodiacStartDates[i][1]) {
      index = i;
      break;
    }
  }
  return index;
}
function gregorianToHijri(year, month, day) {
  const date = new Date(Date.UTC(year, month - 1, day));
  const jd = Math.floor(date.getTime() / 864e5) + 2440588;
  const l1 = jd - 1948440 + 10632;
  const n = Math.floor((l1 - 1) / 10631);
  const l2 = l1 - 10631 * n + 354;
  const j = Math.floor((10985 - l2) / 5316) * Math.floor(50 * l2 / 17719) + Math.floor(l2 / 5670) * Math.floor(43 * l2 / 15238);
  const l3 = l2 - Math.floor((30 - j) / 15) * Math.floor(17719 * j / 50) - Math.floor(j / 16) * Math.floor(15238 * j / 43) + 29;
  const hijriMonth = Math.floor(24 * l3 / 709);
  const hijriDay = l3 - Math.floor(709 * hijriMonth / 24);
  const hijriYear = 30 * n + j - 30;
  return { year: hijriYear, month: hijriMonth, day: hijriDay };
}
function hijriToGregorian(year, month, day) {
  const jd = Math.floor((11 * year + 3) / 30) + 354 * year + 30 * month - Math.floor((month - 1) / 2) + day - 1948440 + 29;
  const date = new Date((jd - 2440588) * 864e5);
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() };
}
function AgeCalculator() {
  const { t } = useApp();
  const [birthDate, setBirthDate] = useState("");
  const [targetDate, setTargetDate] = useState((/* @__PURE__ */ new Date()).toISOString().split("T")[0]);
  const [result, setResult] = useState(null);
  const [convMode, setConvMode] = useState("g2h");
  const [convInput, setConvInput] = useState("");
  const [convResult, setConvResult] = useState("");
  const handleCalculate = () => {
    if (!birthDate) return;
    const birth = new Date(birthDate);
    const target = new Date(targetDate);
    if (birth > target) return;
    setResult(calculateAge(birth, target));
  };
  const handleConvert = () => {
    if (!convInput) return;
    const parts = convInput.split("-").map(Number);
    if (convMode === "g2h" && parts.length === 3) {
      const r = gregorianToHijri(parts[0], parts[1], parts[2]);
      setConvResult(`${r.day} / ${r.month} / ${r.year} H`);
    } else if (parts.length === 3) {
      const r = hijriToGregorian(parts[0], parts[1], parts[2]);
      setConvResult(`${r.day} / ${r.month} / ${r.year}`);
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "animate-fade-in", children: [
    /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl", children: t.age.title }),
      /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.age.birthDate }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "date",
              value: birthDate,
              onChange: (e) => setBirthDate(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.age.targetDate }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "date",
              value: targetDate,
              onChange: (e) => setTargetDate(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: handleCalculate,
          className: "mt-4 rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700",
          children: t.age.calculate
        }
      ),
      result && /* @__PURE__ */ jsxs("div", { className: "mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-brand-50 p-4 dark:bg-brand-900/20", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.age.results.age }),
          /* @__PURE__ */ jsxs("div", { className: "mt-1 text-2xl font-bold text-brand-700 dark:text-brand-300", children: [
            result.years,
            " ",
            t.age.results.years,
            ", ",
            result.months,
            " ",
            t.age.results.months,
            ", ",
            result.days,
            " ",
            t.age.results.days
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.age.results.totalDays }),
          /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-slate-700 dark:text-slate-200", children: result.totalDays.toLocaleString() })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.age.results.totalWeeks }),
          /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-slate-700 dark:text-slate-200", children: result.totalWeeks.toLocaleString() })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.age.results.totalMonths }),
          /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-slate-700 dark:text-slate-200", children: result.totalMonths.toLocaleString() })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.age.results.birthWeekday }),
          /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-slate-700 dark:text-slate-200", children: t.age.weekdays[result.birthWeekday] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.age.results.daysToBirthday }),
          /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-slate-700 dark:text-slate-200", children: result.daysToBirthday })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-amber-50 p-4 dark:bg-amber-900/20", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.age.results.zodiacSign }),
          /* @__PURE__ */ jsx("div", { className: "mt-1 text-lg font-bold text-amber-700 dark:text-amber-300", children: t.age.zodiacs[result.zodiacIndex] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-8 border-t border-slate-200 pt-6 dark:border-slate-700", children: [
        /* @__PURE__ */ jsx("h3", { className: "mb-4 text-lg font-semibold text-slate-700 dark:text-slate-200", children: t.age.hijriConverter.title }),
        /* @__PURE__ */ jsxs("div", { className: "flex gap-2 mb-4", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setConvMode("g2h"),
              className: `rounded-lg px-4 py-2 text-sm font-medium transition ${convMode === "g2h" ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"}`,
              children: t.age.hijriConverter.fromGregorian
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setConvMode("h2g"),
              className: `rounded-lg px-4 py-2 text-sm font-medium transition ${convMode === "h2g" ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"}`,
              children: t.age.hijriConverter.fromHijri
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-end", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: convMode === "g2h" ? t.age.hijriConverter.gregorianDate : t.age.hijriConverter.hijriDate }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: convInput,
                onChange: (e) => setConvInput(e.target.value),
                placeholder: "YYYY-MM-DD",
                className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
              }
            )
          ] }),
          /* @__PURE__ */ jsx("button", { onClick: handleConvert, className: "rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700", children: t.age.hijriConverter.convert })
        ] }),
        convResult && /* @__PURE__ */ jsxs("div", { className: "mt-4 rounded-xl bg-brand-50 p-4 dark:bg-brand-900/20", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.age.hijriConverter.result }),
          /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-brand-700 dark:text-brand-300", children: convResult })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(SEOContent, { calculatorId: "age" })
  ] });
}
const GRADE_POINTS = {
  "A+": 4,
  "A": 4,
  "A-": 3.7,
  "B+": 3.3,
  "B": 3,
  "B-": 2.7,
  "C+": 2.3,
  "C": 2,
  "C-": 1.7,
  "D+": 1.3,
  "D": 1,
  "F": 0
};
function calculateGPA(courses) {
  let totalPoints = 0;
  let totalCredits = 0;
  for (const course of courses) {
    const points = GRADE_POINTS[course.grade] ?? 0;
    totalPoints += points * course.credits;
    totalCredits += course.credits;
  }
  const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
  return { gpa: Math.round(gpa * 100) / 100, totalCredits };
}
function GPACalculator() {
  const { t } = useApp();
  const [courses, setCourses] = useState([
    { id: "1", name: "", credits: 3, grade: "A" }
  ]);
  const addCourse = () => {
    setCourses([...courses, { id: Date.now().toString(), name: "", credits: 3, grade: "A" }]);
  };
  const removeCourse = (id) => {
    setCourses(courses.filter((c) => c.id !== id));
  };
  const updateCourse = (id, field, value) => {
    setCourses(courses.map((c) => c.id === id ? { ...c, [field]: value } : c));
  };
  const { gpa, totalCredits } = calculateGPA(courses);
  const gradeKeys = Object.keys(GRADE_POINTS);
  return /* @__PURE__ */ jsxs("div", { className: "animate-fade-in", children: [
    /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl", children: t.gpa.title }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "hidden grid-cols-12 gap-2 text-xs font-semibold text-slate-500 sm:grid dark:text-slate-400", children: [
          /* @__PURE__ */ jsx("div", { className: "col-span-5", children: t.gpa.courseName }),
          /* @__PURE__ */ jsx("div", { className: "col-span-2", children: t.gpa.credits }),
          /* @__PURE__ */ jsx("div", { className: "col-span-3", children: t.gpa.grade }),
          /* @__PURE__ */ jsx("div", { className: "col-span-2" })
        ] }),
        courses.map((course) => /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-12 gap-2", children: [
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "text",
              value: course.name,
              onChange: (e) => updateCourse(course.id, "name", e.target.value),
              placeholder: t.gpa.courseName,
              className: "col-span-12 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-brand-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white sm:col-span-5"
            }
          ),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: course.credits,
              min: 1,
              onChange: (e) => updateCourse(course.id, "credits", parseInt(e.target.value) || 0),
              className: "col-span-4 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-brand-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white sm:col-span-2"
            }
          ),
          /* @__PURE__ */ jsx(
            "select",
            {
              value: course.grade,
              onChange: (e) => updateCourse(course.id, "grade", e.target.value),
              className: "col-span-5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-brand-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white sm:col-span-3",
              children: gradeKeys.map((g) => /* @__PURE__ */ jsx("option", { value: g, children: t.gpa.grades[g] }, g))
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => removeCourse(course.id),
              className: "col-span-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 sm:col-span-2",
              children: t.gpa.removeCourse
            }
          )
        ] }, course.id))
      ] }),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: addCourse,
          className: "mt-4 rounded-lg border-2 border-dashed border-brand-300 px-6 py-2.5 text-sm font-semibold text-brand-600 transition hover:border-brand-500 hover:bg-brand-50 dark:border-brand-700 dark:text-brand-400 dark:hover:bg-brand-900/20",
          children: [
            "+ ",
            t.gpa.addCourse
          ]
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "mt-6 grid gap-4 sm:grid-cols-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-brand-50 p-4 text-center dark:bg-brand-900/20", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.gpa.semesterGPA }),
          /* @__PURE__ */ jsx("div", { className: "mt-1 text-3xl font-bold text-brand-700 dark:text-brand-300", children: gpa.toFixed(2) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-slate-50 p-4 text-center dark:bg-slate-700/50", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.gpa.cumulativeGPA }),
          /* @__PURE__ */ jsx("div", { className: "mt-1 text-3xl font-bold text-slate-700 dark:text-slate-200", children: gpa.toFixed(2) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-slate-50 p-4 text-center dark:bg-slate-700/50", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.gpa.totalCredits }),
          /* @__PURE__ */ jsx("div", { className: "mt-1 text-3xl font-bold text-slate-700 dark:text-slate-200", children: totalCredits })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(SEOContent, { calculatorId: "gpa" })
  ] });
}
function calculateBMI(heightCm, weightKg) {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const rounded = Math.round(bmi * 10) / 10;
  let classification;
  if (rounded < 18.5) classification = "underweight";
  else if (rounded < 25) classification = "normal";
  else if (rounded < 30) classification = "overweight";
  else classification = "obese";
  const idealWeightMin = Math.round(18.5 * heightM * heightM * 10) / 10;
  const idealWeightMax = Math.round(24.9 * heightM * heightM * 10) / 10;
  return { bmi: rounded, classification, idealWeightMin, idealWeightMax };
}
function imperialToMetric(feet, inches, lbs) {
  const totalInches = feet * 12 + inches;
  const heightCm = totalInches * 2.54;
  const weightKg = lbs * 0.453592;
  return { heightCm, weightKg };
}
function BMICalculator() {
  const { t } = useApp();
  const [unit, setUnit] = useState("metric");
  const [heightCm, setHeightCm] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [feet, setFeet] = useState("");
  const [inches, setInches] = useState("");
  const [lbs, setLbs] = useState("");
  const [result, setResult] = useState(null);
  const handleCalculate = () => {
    if (unit === "metric") {
      const h = parseFloat(heightCm);
      const w = parseFloat(weightKg);
      if (!h || !w) return;
      setResult(calculateBMI(h, w));
    } else {
      const f = parseFloat(feet) || 0;
      const i = parseFloat(inches) || 0;
      const p = parseFloat(lbs) || 0;
      if (!f && !i) return;
      const { heightCm: heightCm2, weightKg: weightKg2 } = imperialToMetric(f, i, p);
      setResult(calculateBMI(heightCm2, weightKg2));
    }
  };
  const classColors = {
    underweight: "text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400",
    normal: "text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400",
    overweight: "text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400",
    obese: "text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400"
  };
  const gaugePercent = result ? Math.min(100, Math.max(0, (result.bmi - 15) / 25 * 100)) : 0;
  return /* @__PURE__ */ jsxs("div", { className: "animate-fade-in", children: [
    /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl", children: t.bmi.title }),
      /* @__PURE__ */ jsxs("div", { className: "mb-4", children: [
        /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.bmi.unitSystem }),
        /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setUnit("metric"),
              className: `rounded-lg px-4 py-2 text-sm font-medium transition ${unit === "metric" ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"}`,
              children: t.bmi.metric
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setUnit("imperial"),
              className: `rounded-lg px-4 py-2 text-sm font-medium transition ${unit === "imperial" ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"}`,
              children: t.bmi.imperial
            }
          )
        ] })
      ] }),
      unit === "metric" ? /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: [
            t.bmi.height,
            " (",
            t.bmi.cm,
            ")"
          ] }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: heightCm,
              onChange: (e) => setHeightCm(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: [
            t.bmi.weight,
            " (",
            t.bmi.kg,
            ")"
          ] }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: weightKg,
              onChange: (e) => setWeightKg(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] })
      ] }) : /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.bmi.feet }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: feet,
              onChange: (e) => setFeet(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.bmi.inches }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: inches,
              onChange: (e) => setInches(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.bmi.lbs }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: lbs,
              onChange: (e) => setLbs(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: handleCalculate,
          className: "mt-4 rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700",
          children: t.bmi.calculate
        }
      ),
      result && /* @__PURE__ */ jsxs("div", { className: "mt-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "mb-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "mb-2 flex items-baseline justify-between", children: [
            /* @__PURE__ */ jsx("span", { className: "text-sm text-slate-500 dark:text-slate-400", children: t.bmi.yourBMI }),
            /* @__PURE__ */ jsx("span", { className: "text-3xl font-bold text-slate-800 dark:text-white", children: result.bmi })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "relative h-4 overflow-hidden rounded-full bg-gradient-to-r from-blue-400 via-green-400 via-amber-400 to-red-500", children: /* @__PURE__ */ jsx("div", { className: "absolute top-0 h-full w-1 rounded-full bg-slate-800 shadow-md dark:bg-white", style: { left: `${gaugePercent}%` } }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: `rounded-xl p-4 ${classColors[result.classification]}`, children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs opacity-70", children: t.bmi.classification }),
          /* @__PURE__ */ jsx("div", { className: "mt-1 text-lg font-bold", children: t.bmi.classifications[result.classification] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.bmi.idealWeight }),
          /* @__PURE__ */ jsxs("div", { className: "mt-1 text-lg font-bold text-slate-700 dark:text-slate-200", children: [
            result.idealWeightMin,
            " - ",
            result.idealWeightMax,
            " ",
            t.bmi.kg
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(SEOContent, { calculatorId: "bmi" })
  ] });
}
function calculateMortgage(propertyPrice, downPayment, annualRate, years) {
  const loanAmount = propertyPrice - downPayment;
  const monthlyRate = annualRate / 100 / 12;
  const numPayments = years * 12;
  let monthlyPayment;
  if (monthlyRate === 0) {
    monthlyPayment = loanAmount / numPayments;
  } else {
    monthlyPayment = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments) / (Math.pow(1 + monthlyRate, numPayments) - 1);
  }
  const schedule = [];
  let balance = loanAmount;
  for (let m = 1; m <= numPayments; m++) {
    const interest = balance * monthlyRate;
    const principal = monthlyPayment - interest;
    balance -= principal;
    schedule.push({
      month: m,
      payment: monthlyPayment,
      principal,
      interest,
      balance: Math.max(0, balance)
    });
  }
  const totalPaid = monthlyPayment * numPayments;
  const totalInterest = totalPaid - loanAmount;
  return {
    monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPaid: Math.round(totalPaid * 100) / 100,
    loanAmount,
    schedule
  };
}
function MortgageCalculator() {
  const { t } = useApp();
  const [price, setPrice] = useState("");
  const [downPayment, setDownPayment] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("30");
  const [result, setResult] = useState(null);
  const handleCalculate = () => {
    const p = parseFloat(price) || 0;
    const d = parseFloat(downPayment) || 0;
    const r = parseFloat(rate) || 0;
    const y = parseInt(years) || 1;
    if (p <= 0) return;
    setResult(calculateMortgage(p, d, r, y));
  };
  const fmt = (n) => n.toLocaleString(void 0, { maximumFractionDigits: 2 });
  return /* @__PURE__ */ jsxs("div", { className: "animate-fade-in", children: [
    /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl", children: t.mortgage.title }),
      /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.mortgage.propertyPrice }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: price,
              onChange: (e) => setPrice(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.mortgage.downPayment }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: downPayment,
              onChange: (e) => setDownPayment(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.mortgage.interestRate }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              step: "0.1",
              value: rate,
              onChange: (e) => setRate(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: [
            t.mortgage.loanTerm,
            " (",
            t.mortgage.years,
            ")"
          ] }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: years,
              onChange: (e) => setYears(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: handleCalculate,
          className: "mt-4 rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700",
          children: t.mortgage.calculate
        }
      ),
      result && /* @__PURE__ */ jsxs("div", { className: "mt-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-brand-50 p-4 dark:bg-brand-900/20", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.mortgage.monthlyPayment }),
            /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-brand-700 dark:text-brand-300", children: fmt(result.monthlyPayment) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.mortgage.loanAmount }),
            /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-slate-700 dark:text-slate-200", children: fmt(result.loanAmount) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.mortgage.totalInterest }),
            /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-slate-700 dark:text-slate-200", children: fmt(result.totalInterest) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.mortgage.totalPaid }),
            /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-slate-700 dark:text-slate-200", children: fmt(result.totalPaid) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-6", children: [
          /* @__PURE__ */ jsx("h3", { className: "mb-3 text-lg font-semibold text-slate-700 dark:text-slate-200", children: t.mortgage.amortization }),
          /* @__PURE__ */ jsx("div", { className: "max-h-80 overflow-auto rounded-xl border border-slate-200 dark:border-slate-700", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsx("thead", { className: "sticky top-0 bg-slate-100 dark:bg-slate-700", children: /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { className: "px-3 py-2 text-start font-semibold text-slate-600 dark:text-slate-300", children: t.mortgage.month }),
              /* @__PURE__ */ jsx("th", { className: "px-3 py-2 text-start font-semibold text-slate-600 dark:text-slate-300", children: t.mortgage.principal }),
              /* @__PURE__ */ jsx("th", { className: "px-3 py-2 text-start font-semibold text-slate-600 dark:text-slate-300", children: t.mortgage.interest }),
              /* @__PURE__ */ jsx("th", { className: "px-3 py-2 text-start font-semibold text-slate-600 dark:text-slate-300", children: t.mortgage.balance })
            ] }) }),
            /* @__PURE__ */ jsx("tbody", { children: result.schedule.map((row) => /* @__PURE__ */ jsxs("tr", { className: "border-t border-slate-100 dark:border-slate-700", children: [
              /* @__PURE__ */ jsx("td", { className: "px-3 py-2 text-slate-600 dark:text-slate-300", children: row.month }),
              /* @__PURE__ */ jsx("td", { className: "px-3 py-2 text-slate-600 dark:text-slate-300", children: fmt(row.principal) }),
              /* @__PURE__ */ jsx("td", { className: "px-3 py-2 text-slate-600 dark:text-slate-300", children: fmt(row.interest) }),
              /* @__PURE__ */ jsx("td", { className: "px-3 py-2 text-slate-600 dark:text-slate-300", children: fmt(row.balance) })
            ] }, row.month)) })
          ] }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(SEOContent, { calculatorId: "mortgage" })
  ] });
}
function calculateCompound(principal, monthlyContribution, annualRate, years) {
  const monthlyRate = annualRate / 100 / 12;
  const totalMonths = years * 12;
  const yearlyData = [];
  let balance = principal;
  for (let m = 1; m <= totalMonths; m++) {
    balance = balance * (1 + monthlyRate) + monthlyContribution;
    if (m % 12 === 0) {
      yearlyData.push({ year: m / 12, balance: Math.round(balance * 100) / 100 });
    }
  }
  const futureValue = Math.round(balance * 100) / 100;
  const totalContributions = Math.round((principal + monthlyContribution * totalMonths) * 100) / 100;
  const totalInterest = Math.round((futureValue - totalContributions) * 100) / 100;
  return { futureValue, totalContributions, totalInterest, yearlyData };
}
function CompoundCalculator() {
  const { t } = useApp();
  const [principal, setPrincipal] = useState("");
  const [monthly, setMonthly] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("10");
  const [result, setResult] = useState(null);
  const handleCalculate = () => {
    const p = parseFloat(principal) || 0;
    const m = parseFloat(monthly) || 0;
    const r = parseFloat(rate) || 0;
    const y = parseInt(years) || 1;
    setResult(calculateCompound(p, m, r, y));
  };
  const fmt = (n) => n.toLocaleString(void 0, { maximumFractionDigits: 2 });
  const maxBalance = (result == null ? void 0 : result.yearlyData.length) ? Math.max(...result.yearlyData.map((d) => d.balance)) : 1;
  return /* @__PURE__ */ jsxs("div", { className: "animate-fade-in", children: [
    /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl", children: t.compound.title }),
      /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.compound.initialInvestment }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: principal,
              onChange: (e) => setPrincipal(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.compound.monthlyContribution }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: monthly,
              onChange: (e) => setMonthly(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.compound.annualRate }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              step: "0.1",
              value: rate,
              onChange: (e) => setRate(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.compound.years }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: years,
              onChange: (e) => setYears(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: handleCalculate,
          className: "mt-4 rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700",
          children: t.compound.calculate
        }
      ),
      result && /* @__PURE__ */ jsxs("div", { className: "mt-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-brand-50 p-4 dark:bg-brand-900/20", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.compound.futureValue }),
            /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-brand-700 dark:text-brand-300", children: fmt(result.futureValue) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.compound.totalContributions }),
            /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-slate-700 dark:text-slate-200", children: fmt(result.totalContributions) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-green-50 p-4 dark:bg-green-900/20", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.compound.totalInterest }),
            /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-green-700 dark:text-green-400", children: fmt(result.totalInterest) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-6", children: [
          /* @__PURE__ */ jsx("h3", { className: "mb-3 text-lg font-semibold text-slate-700 dark:text-slate-200", children: t.compound.growthChart }),
          /* @__PURE__ */ jsx("div", { className: "space-y-1.5", children: result.yearlyData.map((d) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxs("span", { className: "w-12 text-sm text-slate-500 dark:text-slate-400", children: [
              t.compound.year,
              " ",
              d.year
            ] }),
            /* @__PURE__ */ jsx("div", { className: "flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700", children: /* @__PURE__ */ jsx("div", { className: "h-6 rounded-full bg-gradient-to-r from-brand-400 to-brand-600 transition-all", style: { width: `${d.balance / maxBalance * 100}%` } }) }),
            /* @__PURE__ */ jsx("span", { className: "w-24 text-end text-sm font-medium text-slate-600 dark:text-slate-300", children: fmt(d.balance) })
          ] }, d.year)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(SEOContent, { calculatorId: "compound" })
  ] });
}
function calculateLoan(principal, annualRate, months) {
  const monthlyRate = annualRate / 100 / 12;
  let monthlyPayment;
  if (monthlyRate === 0) {
    monthlyPayment = principal / months;
  } else {
    monthlyPayment = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
  }
  const totalPayment = monthlyPayment * months;
  const totalInterest = totalPayment - principal;
  return {
    monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    totalPayment: Math.round(totalPayment * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100
  };
}
function LoanCalculator() {
  const { t } = useApp();
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [term, setTerm] = useState("60");
  const [termUnit, setTermUnit] = useState("months");
  const [result, setResult] = useState(null);
  const handleCalculate = () => {
    const a = parseFloat(amount) || 0;
    const r = parseFloat(rate) || 0;
    const tm = parseInt(term) || 1;
    const months = termUnit === "years" ? tm * 12 : tm;
    if (a <= 0) return;
    setResult(calculateLoan(a, r, months));
  };
  const fmt = (n) => n.toLocaleString(void 0, { maximumFractionDigits: 2 });
  return /* @__PURE__ */ jsxs("div", { className: "animate-fade-in", children: [
    /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl", children: t.loan.title }),
      /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.loan.loanAmount }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: amount,
              onChange: (e) => setAmount(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.loan.interestRate }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              step: "0.1",
              value: rate,
              onChange: (e) => setRate(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.loan.loanTerm }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: term,
              onChange: (e) => setTerm(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: "Type" }),
          /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setTermUnit("months"),
                className: `flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition ${termUnit === "months" ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"}`,
                children: t.loan.months
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setTermUnit("years"),
                className: `flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition ${termUnit === "years" ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"}`,
                children: t.loan.years
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: handleCalculate,
          className: "mt-4 rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700",
          children: t.loan.calculate
        }
      ),
      result && /* @__PURE__ */ jsxs("div", { className: "mt-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-brand-50 p-4 dark:bg-brand-900/20", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.loan.monthlyPayment }),
            /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-brand-700 dark:text-brand-300", children: fmt(result.monthlyPayment) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.loan.totalPayment }),
            /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-slate-700 dark:text-slate-200", children: fmt(result.totalPayment) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-amber-50 p-4 dark:bg-amber-900/20", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.loan.totalInterest }),
            /* @__PURE__ */ jsx("div", { className: "mt-1 text-xl font-bold text-amber-700 dark:text-amber-400", children: fmt(result.totalInterest) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50", children: [
          /* @__PURE__ */ jsx("div", { className: "text-sm font-semibold text-slate-600 dark:text-slate-300", children: t.loan.breakdown }),
          /* @__PURE__ */ jsxs("div", { className: "mt-2 flex h-6 overflow-hidden rounded-full", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center bg-brand-500 text-xs font-medium text-white", style: { width: `${(result.totalPayment - result.totalInterest) / result.totalPayment * 100}%` }, children: [
              Math.round((result.totalPayment - result.totalInterest) / result.totalPayment * 100),
              "%"
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center bg-amber-400 text-xs font-medium text-amber-900", style: { width: `${result.totalInterest / result.totalPayment * 100}%` }, children: [
              Math.round(result.totalInterest / result.totalPayment * 100),
              "%"
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(SEOContent, { calculatorId: "loan" })
  ] });
}
const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  veryActive: 1.9
};
const GOAL_ADJUSTMENTS = {
  lose: -500,
  maintain: 0,
  gain: 500
};
function calculateCalories(gender, age, weightKg, heightCm, activity, goal) {
  let bmr;
  if (gender === "male") {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  } else {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  }
  const tdee = bmr * ACTIVITY_MULTIPLIERS[activity];
  const dailyCalories = tdee + GOAL_ADJUSTMENTS[goal];
  const protein = Math.round(dailyCalories * 0.3 / 4);
  const carbs = Math.round(dailyCalories * 0.4 / 4);
  const fats = Math.round(dailyCalories * 0.3 / 9);
  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    dailyCalories: Math.round(dailyCalories),
    protein,
    carbs,
    fats
  };
}
function CaloriesCalculator() {
  const { t } = useApp();
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [activity, setActivity] = useState("moderate");
  const [goal, setGoal] = useState("maintain");
  const [result, setResult] = useState(null);
  const handleCalculate = () => {
    const a = parseInt(age) || 0;
    const w = parseFloat(weight) || 0;
    const h = parseFloat(height) || 0;
    if (!a || !w || !h) return;
    setResult(calculateCalories(gender, a, w, h, activity, goal));
  };
  const activityOptions = ["sedentary", "light", "moderate", "active", "veryActive"];
  const goalOptions = ["lose", "maintain", "gain"];
  return /* @__PURE__ */ jsxs("div", { className: "animate-fade-in", children: [
    /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl", children: t.calories.title }),
      /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.calories.gender }),
          /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setGender("male"),
                className: `flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition ${gender === "male" ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"}`,
                children: t.calories.male
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setGender("female"),
                className: `flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition ${gender === "female" ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"}`,
                children: t.calories.female
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.calories.age }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: age,
              onChange: (e) => setAge(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.calories.weight }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: weight,
              onChange: (e) => setWeight(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.calories.height }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "number",
              value: height,
              onChange: (e) => setHeight(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.calories.activityLevel }),
          /* @__PURE__ */ jsx(
            "select",
            {
              value: activity,
              onChange: (e) => setActivity(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white",
              children: activityOptions.map((a) => /* @__PURE__ */ jsx("option", { value: a, children: t.calories.activityLevels[a] }, a))
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.calories.goal }),
          /* @__PURE__ */ jsx(
            "select",
            {
              value: goal,
              onChange: (e) => setGoal(e.target.value),
              className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white",
              children: goalOptions.map((g) => /* @__PURE__ */ jsx("option", { value: g, children: t.calories.goals[g] }, g))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: handleCalculate,
          className: "mt-4 rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700",
          children: t.calories.calculate
        }
      ),
      result && /* @__PURE__ */ jsxs("div", { className: "mt-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-brand-50 p-4 text-center dark:bg-brand-900/20", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.calories.dailyCalories }),
            /* @__PURE__ */ jsxs("div", { className: "mt-1 text-3xl font-bold text-brand-700 dark:text-brand-300", children: [
              result.dailyCalories,
              " kcal"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-slate-50 p-4 text-center dark:bg-slate-700/50", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.calories.tdee }),
            /* @__PURE__ */ jsxs("div", { className: "mt-1 text-2xl font-bold text-slate-700 dark:text-slate-200", children: [
              result.tdee,
              " kcal"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.calories.bmr }),
          /* @__PURE__ */ jsxs("div", { className: "mt-1 text-lg font-bold text-slate-700 dark:text-slate-200", children: [
            result.bmr,
            " kcal"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-3 grid gap-3 sm:grid-cols-3", children: [
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-red-50 p-4 text-center dark:bg-red-900/20", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.calories.protein }),
            /* @__PURE__ */ jsxs("div", { className: "mt-1 text-xl font-bold text-red-700 dark:text-red-400", children: [
              result.protein,
              "g"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-amber-50 p-4 text-center dark:bg-amber-900/20", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.calories.carbs }),
            /* @__PURE__ */ jsxs("div", { className: "mt-1 text-xl font-bold text-amber-700 dark:text-amber-400", children: [
              result.carbs,
              "g"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-blue-50 p-4 text-center dark:bg-blue-900/20", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.calories.fats }),
            /* @__PURE__ */ jsxs("div", { className: "mt-1 text-xl font-bold text-blue-700 dark:text-blue-400", children: [
              result.fats,
              "g"
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(SEOContent, { calculatorId: "calories" })
  ] });
}
function calculateGeometry(shape, dims) {
  let area = 0;
  let perimeter = 0;
  switch (shape) {
    case "rectangle":
      area = dims.length * dims.width;
      perimeter = 2 * (dims.length + dims.width);
      break;
    case "triangle":
      area = 0.5 * dims.base * dims.height;
      perimeter = dims.sideA + dims.sideB + dims.base;
      break;
    case "circle":
      area = Math.PI * dims.radius * dims.radius;
      perimeter = 2 * Math.PI * dims.radius;
      break;
    case "trapezoid":
      area = 0.5 * (dims.sideA + dims.sideB) * dims.height;
      perimeter = dims.sideA + dims.sideB + dims.length + dims.width;
      break;
    case "parallelogram":
      area = dims.base * dims.height;
      perimeter = 2 * (dims.base + dims.sideA);
      break;
    case "square":
      area = dims.side * dims.side;
      perimeter = 4 * dims.side;
      break;
  }
  return {
    area: Math.round(area * 100) / 100,
    perimeter: Math.round(perimeter * 100) / 100
  };
}
function GeometryCalculator() {
  const { t } = useApp();
  const [shape, setShape] = useState("rectangle");
  const [dims, setDims] = useState({ length: 0, width: 0 });
  const [result, setResult] = useState(null);
  const shapes = ["rectangle", "triangle", "circle", "trapezoid", "parallelogram", "square"];
  const shapeFields = {
    rectangle: [{ key: "length", label: t.geometry.length }, { key: "width", label: t.geometry.width }],
    triangle: [{ key: "base", label: t.geometry.base }, { key: "height", label: t.geometry.height }, { key: "sideA", label: t.geometry.sideA }, { key: "sideB", label: t.geometry.sideB }],
    circle: [{ key: "radius", label: t.geometry.radius }],
    trapezoid: [{ key: "sideA", label: t.geometry.sideA }, { key: "sideB", label: t.geometry.sideB }, { key: "height", label: t.geometry.height }, { key: "length", label: t.geometry.length }, { key: "width", label: t.geometry.width }],
    parallelogram: [{ key: "base", label: t.geometry.base }, { key: "height", label: t.geometry.height }, { key: "sideA", label: t.geometry.sideA }],
    square: [{ key: "side", label: t.geometry.side }]
  };
  const handleShapeChange = (s) => {
    setShape(s);
    const newDims = {};
    shapeFields[s].forEach((f) => {
      newDims[f.key] = 0;
    });
    setDims(newDims);
    setResult(null);
  };
  const handleCalculate = () => {
    setResult(calculateGeometry(shape, dims));
  };
  return /* @__PURE__ */ jsxs("div", { className: "animate-fade-in", children: [
    /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl", children: t.geometry.title }),
      /* @__PURE__ */ jsxs("div", { className: "mb-4", children: [
        /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: t.geometry.selectShape }),
        /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: shapes.map((s) => /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => handleShapeChange(s),
            className: `rounded-lg px-4 py-2 text-sm font-medium transition ${shape === s ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"}`,
            children: t.geometry[s]
          },
          s
        )) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: shapeFields[shape].map((f) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: f.label }),
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "number",
            value: dims[f.key] || "",
            onChange: (e) => setDims({ ...dims, [f.key]: parseFloat(e.target.value) || 0 }),
            className: "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
          }
        )
      ] }, f.key)) }),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: handleCalculate,
          className: "mt-4 rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700",
          children: t.geometry.calculate
        }
      ),
      result && /* @__PURE__ */ jsxs("div", { className: "mt-6 grid gap-4 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-brand-50 p-4 text-center dark:bg-brand-900/20", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.geometry.area }),
          /* @__PURE__ */ jsx("div", { className: "mt-1 text-3xl font-bold text-brand-700 dark:text-brand-300", children: result.area })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-slate-50 p-4 text-center dark:bg-slate-700/50", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500 dark:text-slate-400", children: t.geometry.perimeter }),
          /* @__PURE__ */ jsx("div", { className: "mt-1 text-3xl font-bold text-slate-700 dark:text-slate-200", children: result.perimeter })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(SEOContent, { calculatorId: "geometry" })
  ] });
}
const enBlogArticles = [
  {
    slug: "how-to-calculate-percentages-easily",
    title: "How to Calculate Percentages Easily: A Complete Guide for Beginners",
    excerpt: "Learn how to calculate percentages in everyday life with practical, simple examples anyone can understand — no math background required.",
    date: "2026-09-15",
    readTime: "6 min read",
    category: "Basic Math",
    content: `## Introduction to Percentages

Percentages are one of the most important mathematical concepts we use in our daily lives. Whether you're shopping and calculating discounts, tracking exam results, or analyzing financial data at work, understanding percentages is essential. In this article, we'll explain everything you need to know about calculating percentages in a simple and practical way.

## What Is a Percentage?

A percentage is simply a way of expressing a number as a fraction of 100. The % symbol means "out of every 100." For example, when we say 50%, we mean 50 out of 100, or half of the whole. This makes comparing different numbers much easier because we put them all on the same scale of 100.

## The Basic Method for Calculating Percentages

To calculate a percentage, divide the part by the whole and multiply the result by 100. For example, if you have a test with 20 questions and answered 17 correctly, your percentage is: 17 divided by 20 = 0.85, then multiply by 100 to get 85%. This simple method applies to almost all percentage calculations.

## Calculating Discounts While Shopping

One of the most common uses of percentages is calculating discounts while shopping. If a product is priced at $200 with a 25% discount, the discount value is: 200 × 0.25 = $50. So the final price is 200 - 50 = $150. This skill is vital for the smart consumer who wants to verify that displayed discounts are genuine.

## Calculating Percentage Increase or Decrease

We often need to calculate the rate of change between two values. For example, if your salary is $5,000 and increases to $5,500, the percentage increase is calculated as follows: the difference is $500, divide by the original value 5,000, then multiply by 100. The result is a 10% increase. The same method applies to decreases — if a price drops from 400 to 300, the percentage decrease is 25%.

## Percentages in Everyday Life

Percentages appear everywhere around us. Banks use them to calculate interest rates on loans and deposits. Schools use them to evaluate student performance. Companies use them to analyze sales growth and profits. Even in nutrition, percentages are used to show the proportion of fats, protein, and carbohydrates in food. It's a universal language for relative numbers.

## Common Mistakes to Avoid

One of the most common mistakes is confusing the starting point when calculating change. For example, if a stock price rises from 100 to 150, the percentage increase is 50%, not 33%. The error occurs when someone divides the difference by the new value instead of the original value. Another common mistake is forgetting to multiply the result by 100 after division, which gives a decimal instead of a percentage.

## Tips for Quick Mental Calculation

There are useful tricks for calculating percentages mentally. To calculate 10% of any number, just remove one zero from the right. To calculate 1%, remove two digits from the right. For 50%, divide the number by 2. For 25%, divide by 4. These tricks make everyday calculation much faster without needing a calculator every time.

## Conclusion

Mastering percentage calculation is an essential life skill that saves you time and money and helps you make more informed decisions. Whether in shopping, work, or study, understanding this simple concept opens doors to understanding much of the numerical information you encounter daily. Practice the examples in this article and you'll find yourself faster and more accurate in your everyday calculations.`
  },
  {
    slug: "importance-of-digital-calculators",
    title: "The Importance of Digital Calculators in Everyday Life",
    excerpt: "How digital calculators changed the way we deal with numbers and why they became indispensable tools in our daily lives.",
    date: "2026-09-10",
    readTime: "7 min read",
    category: "Technology & Tools",
    content: `## Introduction

In an era where numbers have become part of everything we do — from household budgets to counting calories in our meals — simple calculators are no longer enough. Specialized digital calculators have become indispensable tools that help us make informed decisions in minutes instead of hours. In this article, we explore why these digital tools have become so important.

## Accuracy Beyond Human Capability

Even the smartest people make mistakes in complex calculations. When you calculate a mortgage payment over 30 years with compound interest, there are hundreds of sequential calculations that must be done with perfect accuracy. Any small error in one step leads to a completely wrong result. Digital calculators guarantee accuracy at every step, giving you complete confidence in the results you get.

## Saving Valuable Time

Imagine you want to compare three different loan offers. Manually, calculating each offer might take a full hour of complex calculations. With a digital calculator, you can get the result in less than a minute per offer. This means you can compare dozens of scenarios in the time it takes to do one manual calculation. The time saved can be invested in making a better decision rather than wasted on calculations.

## Accessibility Anytime, Anywhere

Unlike physical calculators that you need to carry with you, digital calculators are available on your smartphone or tablet at all times. Whether you're at the bank negotiating a loan, at the gym calculating your calories, or at a furniture store calculating your room's area, the tool you need is always at your fingertips. This instant access changes how we make our daily decisions.

## Specialized Calculators vs. General Calculators

A general calculator is fine for simple operations, but it's not sufficient for specialized tasks. A mortgage calculator doesn't just calculate the monthly payment — it generates a full amortization schedule showing how each payment splits between principal and interest over 30 years. A calorie calculator doesn't give you a single number — it breaks it down into macronutrients and factors in your activity level and weight goal. This specialization is what makes modern digital calculators truly powerful tools.

## Education and Deeper Understanding

Good digital calculators don't just give you numbers — they explain where they came from. When you use a compound interest calculator and see how $500 monthly grows into hundreds of thousands over 30 years, you understand the power of regular investing in a way that abstract numbers cannot convey. This visual and interactive understanding teaches you important financial principles without you even noticing.

## Making Better Financial Decisions

Major financial decisions like buying a home, taking a loan, or starting to invest need a solid numerical foundation. Digital calculators let you test multiple scenarios before committing. What if you made a larger down payment? What if you chose a shorter loan term? What if you increased your monthly contribution by just $100? These questions can be answered instantly, giving you the ability to choose the best option for your specific financial situation.

## Calculators in Education

Students benefit greatly from digital calculators. A GPA calculator lets a student project their GPA before final exams and plan their effort accordingly. A geometry calculator helps a student verify their answers and understand the relationship between dimensions and area interactively. These tools don't replace learning — they enhance it and make it more practical and applied.

## The Future: AI and Greater Personalization

The future of digital calculators is heading toward intelligent personalization. Instead of entering numbers manually, a calculator might pull data from your bank account and calculate your budget automatically. It might suggest an investment plan based on your goals and income. This evolution will make digital tools even more useful and profound than they are today, bringing financial and health calculations within everyone's reach in ways that weren't possible before.

## Conclusion

Digital calculators are no longer a luxury or a helper tool — they've become an essential part of our digital lives. They provide the accuracy, speed, and understanding we need to make informed decisions in a world full of numbers. Whether you're a student, employee, head of household, or investor, mastering these tools gives you a real advantage in managing your financial, health, and academic affairs.`
  },
  {
    slug: "understanding-compound-interest",
    title: "Understanding Compound Interest: How Your Money Grows Exponentially",
    excerpt: "A simple explanation of compound interest and how a small, regular investment can turn into a significant fortune over time.",
    date: "2026-09-05",
    readTime: "8 min read",
    category: "Personal Finance",
    content: `## What Is Compound Interest?

Compound interest is one of the most powerful concepts in finance, often described as the "eighth wonder of the world." The basic idea is simple but profound: you earn interest not just on your principal, but also on the accumulated interest. This means your money grows faster over time, because the base it grows on keeps expanding.

## Simple vs. Compound Interest

To understand the power of compound interest, let's compare it to simple interest. If you invest $10,000 at 7% simple interest for 20 years, you earn a fixed $700 per year, and after 20 years your total profit is $14,000. With compound interest, your profits are reinvested each year, so you earn interest on interest. After 20 years, your total profit is about $28,700 — more than double. This huge difference comes from the same investment amount and same rate; the only difference is reinvesting the profits.

## The Compound Interest Formula

The mathematical formula for compound interest is: Future Value = Principal × (1 + interest rate) ^ number of periods. This simple formula shows the exponential growth that makes compound interest powerful. When the number of periods is large, the growth becomes remarkable. For example, $10,000 at 7% for 40 years becomes about $149,740 — nearly 15 times the original amount.

## The Power of Time: Start Early

Time is the most important factor in compound interest, more important than the amount or the interest rate. Consider this example: one person starts investing $500 monthly at age 25, and another starts with $1,000 monthly at age 35. Both invest at 7% until age 65. The first person invested a total of $240,000 over 40 years. The second invested $360,000 over 30 years. Despite the second person investing more, the first person ends up with a larger amount because their money had 10 additional years of compound growth. This shows that starting early matters more than the amount invested.

## Regular Contributions Multiply the Effect

Adding regular monthly contributions to your investment multiplies the power of compound interest. Each new contribution also starts earning compound interest, creating a powerful cumulative effect. $500 monthly at 7% for 30 years turns into about $610,000, even though the total you paid in is only $180,000. The interest earned represents more than two-thirds of the final amount.

## Compound Interest on Loans: A Double-Edged Sword

While compound interest is your friend in investing, it's your enemy in loans. A credit card loan at 18% interest means the debt grows faster than your ability to pay it off if you only pay the minimum. This is why credit card debt is so dangerous. Understanding how compound interest works in the opposite direction helps you avoid the trap of escalating debt.

## Inflation and Compound Interest

When calculating future returns, you must account for inflation. If your investment grows 7% annually and inflation is 3%, your real return is only 4%. This doesn't eliminate the power of compound interest, but it means you need a higher return to maintain the purchasing power of your money. Historically, stock market investing provides returns that exceed inflation significantly.

## Practical Tips to Benefit from Compound Interest

First, start as early as possible, even with a small amount. Second, reinvest your profits instead of withdrawing them. Third, increase your contributions gradually as your income grows. Fourth, choose investments with low fees because fees also reduce your effective return in a compound way. Fifth, be patient and wait, because the power of compound interest shows over decades, not in a few years.

## Conclusion

Compound interest isn't just a mathematical formula — it's a principle that can change your financial future if you understand and apply it. Starting early and staying consistent are the two keys. Use the compound interest calculator to experiment with different scenarios and see for yourself how small, regular contributions can turn into a significant fortune over time. Remember that time matters more than amount, and the best time to start was yesterday — the second best time is today.`
  },
  {
    slug: "bmi-and-healthy-weight",
    title: "BMI and Healthy Weight: What You Need to Know",
    excerpt: "A comprehensive guide to understanding Body Mass Index (BMI), how it's calculated, what its results mean, and when it may be inaccurate.",
    date: "2026-08-28",
    readTime: "6 min read",
    category: "Health & Fitness",
    content: `## What Is Body Mass Index?

Body Mass Index (BMI) is a simple measure widely used to assess whether a person's weight is healthy relative to their height. It's calculated by dividing weight in kilograms by the square of height in meters. The result is classified into four categories: underweight (below 18.5), normal weight (18.5 to 24.9), overweight (25 to 29.9), and obese (30 and above). These categories were established by the World Health Organization and are used in clinics and hospitals worldwide.

## How Is BMI Calculated?

The metric formula is: BMI = Weight (kg) ÷ Height (m)². For example, a person weighing 75 kg and standing 1.80 m tall: BMI = 75 ÷ (1.80 × 1.80) = 75 ÷ 3.24 = 23.1. This falls in the normal weight category. The imperial formula uses the same principle with a constant of 703: BMI = 703 × Weight (lbs) ÷ Height (inches)². Both formulas give the same result, so use whichever system suits you.

## What Do BMI Results Mean?

If your BMI is in the normal weight category, it means your weight is appropriate for your height from a statistical standpoint. If it's in the underweight category, you may need to gain weight to improve your health. If it's in the overweight or obese category, losing some weight may help reduce the risk of weight-related diseases. Remember that these categories are a starting point for assessment, not a final diagnosis.

## Limitations of BMI

BMI is a screening tool, not a diagnostic one. It has several important limitations to understand. First, it doesn't distinguish between muscle and fat. Muscle is denser than fat, so a muscular athlete might have a high BMI yet be in excellent health. Second, it doesn't account for fat distribution in the body. Fat around the waist is more dangerous to health than fat on the thighs or hips. Third, it may not be suitable for pregnant women, older adults, and children.

## What Are the Alternatives and Additional Measurements?

Alongside BMI, there are other measurements that give a clearer picture of health. Waist circumference is important because visceral fat around internal organs is linked to heart disease and diabetes. The waist-to-hip ratio is another useful measurement. Body fat percentage gives a more accurate picture than BMI because it distinguishes between muscle and fat. For a comprehensive health assessment, it's recommended to combine several measurements rather than relying on a single number.

## When Should You Consult a Doctor?

If your BMI falls outside the normal weight category, it doesn't necessarily mean you have a health problem, but it's worth discussing with a healthcare professional. If your BMI is in the obese category, your doctor may recommend additional tests like blood pressure, blood sugar, and cholesterol checks to ensure there are no weight-related health issues. A health plan should be based on a comprehensive assessment, not just the BMI number.

## How to Improve Your BMI

If you need to lower your BMI, the most effective approach is combining dietary changes with increased physical activity. Following a balanced diet rich in vegetables and healthy proteins while reducing sugars and trans fats. Exercising at least 150 minutes per week, with a mix of cardio and strength training. Gradual, sustainable changes are far better than crash diets that are hard to maintain long-term.

## Conclusion

BMI is a useful and quick tool for getting a general snapshot of your weight-related health status. Use it as a starting point, but remember its limitations. Combine it with other measurements and regular medical check-ups for a clearer picture of your health. More important than any number is your overall sense of energy and vitality and your ability to perform daily activities comfortably. Health isn't a number on a scale or calculator — it's a balanced and active lifestyle.`
  },
  {
    slug: "math-in-everyday-life",
    title: "Math in Everyday Life: Where We Use It Without Noticing",
    excerpt: "Exploring how we use math in our daily lives from shopping to cooking to trip planning and how digital calculators help us.",
    date: "2026-08-20",
    readTime: "7 min read",
    category: "Basic Math",
    content: `## Introduction

Many people think math is a school subject that ends once you leave the classroom. But the truth is we use math every day and almost everywhere without even noticing. From calculating a restaurant bill to planning a family budget, from adjusting a recipe to estimating travel time — math is present in every decision we make. In this article, we explore practical examples of math in everyday life.

## Math in Shopping and Smart Shopping

When you shop, you use math constantly. You compare prices between products of different sizes to find the best value. For example, if a 500-gram product costs $15 and a 750-gram one costs $20, which is better? With some simple calculations you find the first costs $30 per kilo and the second $26.7, so the second is cheaper. This skill can save you hundreds of dollars annually. Likewise, calculating compound discounts — like 30% off plus an additional 20% on the discounted price — requires mathematical understanding to know the real savings.

## Math in the Kitchen

Cooking is full of math. Adjusting a recipe from 4 people to 6 requires multiplying each ingredient by 1.5. Converting measurement units from cups to tablespoons or from ounces to grams requires knowing conversion relationships. Calculating cooking time based on meat weight or oven size. Even serving food requires understanding ratios — for example, the rice-to-water ratio in many recipes is 1:2. These daily calculations make cooking precise and enjoyable.

## Math in Budget Planning

Managing a family budget is a daily mathematical exercise. Determining the percentage of income allocated to housing, food, transportation, and savings requires understanding percentages. Calculating total monthly expenses and comparing them to income. Estimating future expenses like schooling, healthcare, and travel. All of these require addition, subtraction, multiplication, and division — and sometimes more complex calculations like loan interest or savings returns. Digital financial calculators make this task much easier.

## Math in Travel and Trip Planning

Planning a long trip requires multiple calculations. Estimating fuel consumption based on distance and car efficiency. Calculating trip cost including hotel, food, and activities. Converting currencies if you're traveling abroad. Calculating the time needed to arrive based on distance and expected speed, factoring in rest breaks. Splitting trip costs among the number of people to find each person's share. All of these operations are mathematical by nature.

## Math in Health and Fitness

Tracking health and fitness is full of numbers. Calculating calories consumed and burned. Tracking the ratio of fat to protein in your diet. Calculating BMI and tracking its changes. Estimating distance covered in running or walking based on step count and stride length. Calculating your target heart rate during exercise. All these numbers help you achieve your health goals in an organized and deliberate way.

## Math in Construction and Decorating

If you've ever renovated your home, you know how important math is. Calculating wall area to estimate paint quantity. Calculating floor area to estimate tile or wood needed. Calculating the number of wallpaper rolls based on ceiling height and room perimeter. Estimating material costs by multiplying area by unit price. All these calculations prevent you from buying more materials than needed or less than you require.

## Math in Investing and Saving

Even simple investing requires mathematical understanding. Calculating the expected return from a bank deposit. Understanding the difference between simple and compound interest. Estimating the monthly contribution needed to reach a specific savings goal. Calculating the return-to-risk ratio. Comparing different loan offers. These calculations may seem complex, but digital financial calculators make them accessible to everyone.

## Math in Work and Career

In most professions, math is part of daily work. Accountants use it in preparing budgets. Engineers use it in designing buildings and bridges. Programmers use it in writing algorithms. Merchants use it in calculating profits and losses. Even teachers use it in calculating student grades and averages. Whatever your profession, mathematical skill gives you an edge in performance and efficiency.

## Conclusion

Math is not just symbols and equations in a textbook — it's a life tool we use daily in almost everything. Mastering basic mathematical skills gives you confidence in handling your daily decisions, from shopping to investing to health. The good news is that modern digital calculators handle the complex calculation side, allowing you to focus on understanding and decision-making rather than manual calculations. Keep developing your math skills — it's an investment in yourself that pays dividends every day.`
  },
  {
    slug: "mortgage-payments-explained",
    title: "Mortgage Payments Explained: What Actually Happens to Your Money",
    excerpt: "A clear breakdown of how mortgage payments work, why early payments barely touch your principal, and how to save thousands over the life of your loan.",
    date: "2026-08-15",
    readTime: "7 min read",
    category: "Personal Finance",
    content: `## The Anatomy of a Mortgage Payment

When you send that monthly check to your lender, the money splits into two distinct buckets: principal and interest. Principal is the actual amount you borrowed, and interest is what the lender charges you for the privilege of borrowing it. In the early years of a 30-year mortgage, an overwhelming majority of your payment goes toward interest. On a $240,000 loan at 5%, your first payment of $1,288 sends about $1,000 to interest and only $288 to principal. That ratio flips slowly over time, but it takes roughly 16 years before the majority of each payment hits principal.

## Why Amortization Works Against You Early On

Lenders front-load interest for a simple reason: they want to get paid for the risk they took before you build equity. If you default in year three, they have already collected most of their profit. This is why many homeowners feel like they are treading water for the first decade — they pay thousands per year but their loan balance barely moves. Understanding this curve is the first step toward fighting back against it.

## The Extra Payment Strategy

Here is where the math gets interesting. If you take that same $240,000 loan and add just one extra payment per year — about $107 per month — you shave nearly four years off the term and save over $30,000 in interest. The reason is elegant: every extra dollar you send beyond your scheduled payment goes straight to principal, which reduces the base that next month's interest is calculated on. Over time, this creates a compounding effect in your favor.

## How to Use the Calculator to Plan

Plug in your actual loan details: property price, down payment, rate, and term. The amortization table shows you exactly how much interest versus principal you pay in month 1, month 60, and month 360. Then rerun the calculation with a shorter term — say 15 years instead of 30. The monthly payment jumps significantly, but the total interest plummets. Seeing both numbers side by side helps you decide whether the higher payment fits your budget or whether the 30-year with extra payments is the better compromise.

## Refinancing: When the Numbers Justify It

If rates drop a full percentage point below your current rate, refinancing often makes sense. But the decision hinges on how long you plan to stay in the home. Closing costs typically run 2-5% of the loan amount, so you need to remain in the house long enough for the monthly savings to recoup that upfront expense. The calculator lets you model both scenarios: your current loan versus the refinanced terms, including how many months it takes to break even.

## Avoiding the PMI Trap

Private mortgage insurance kicks in when your down payment is under 20%, and it typically costs 0.5-1% of the loan amount annually. On a $240,000 loan, that is $1,200-2,400 per year — money that protects the lender, not you. Using the calculator to model a larger down payment shows you exactly when PMI falls off based on reaching 20% equity, and helps you weigh whether waiting to save more upfront is worth the long-term savings.

## Conclusion

Mortgage math is not intuitive. The amortization structure means that the same monthly payment does drastically different things in year one versus year twenty. Running your actual numbers through the mortgage calculator removes the guesswork and reveals where your money is really going — and more importantly, where small changes can save you tens of thousands.`
  },
  {
    slug: "gpa-tracking-strategies",
    title: "GPA Tracking Strategies: How to Stay Above the Scholarship Cutoff",
    excerpt: "Practical methods for monitoring your GPA throughout the semester, projecting outcomes before finals, and prioritizing courses that matter most.",
    date: "2026-08-10",
    readTime: "6 min read",
    category: "Education",
    content: `## Why Semester-Level GPA Tracking Matters

Most students only learn their GPA when grades post at the end of the semester. By then, the damage is done — a single C in a 4-credit class can drag a 3.5 down to a 3.2, potentially costing a scholarship renewal. Tracking your GPA throughout the semester, using projected grades, gives you a window to course-correct before it is too late. The GPA calculator lets you input every course with its credit weight and expected letter grade, then see your semester and cumulative GPA update instantly.

## The Credit Weight Trick That Changes Everything

Not all courses affect your GPA equally. A 4-credit chemistry lab carries twice the weight of a 2-credit elective. If you are juggling a heavy course load and need to allocate study time strategically, the calculator reveals which classes deserve the most attention. Bumping a 3-credit course from a B to a B-plus raises your semester GPA by about 0.09 points. Doing the same in a 1-credit seminar moves it by less than 0.03. That is the difference between keeping and losing a scholarship in a tight semester.

## Projecting Before Finals

Enter all your courses with the grades you currently have, then adjust one class at a time to see what happens. If your cumulative GPA sits at 3.48 and the cutoff is 3.50, the calculator tells you exactly which class needs to move up a letter grade to bridge the gap. Sometimes the answer is surprising — it might be a 3-credit history course rather than the 4-credit math class you have been agonizing over.

## Cumulative GPA and Transfer Credits

If you are planning to transfer or apply to graduate school, cumulative GPA is the number that matters. Add courses from previous semesters alongside your current ones to get a running total. Transfer credits often come in as pass/fail, which means they do not factor into GPA calculation at your new institution — but your old GPA still appears on transcripts. Modeling both scenarios helps you understand how admissions committees will view your record.

## Building a Recovery Plan

Had a rough semester? Enter the actual grades, then add your planned courses for next term with target grades. The calculator shows you what combination of A and B grades you need to pull your cumulative GPA back above your target. This turns an abstract worry into a concrete plan: you know you need two A grades and one B-plus in your next three courses to get back on track.

## Conclusion

GPA management is not about studying harder across the board — it is about studying strategically where it counts. The credit-weighted math means some classes matter more than others, and knowing exactly which ones can be the difference between keeping a scholarship and losing it.`
  },
  {
    slug: "loan-payoff-strategies",
    title: "Loan Payoff Strategies: The Math Behind Getting Out of Debt Faster",
    excerpt: "Compare the avalanche and snowball methods, understand how extra payments reduce total interest, and build a concrete payoff timeline.",
    date: "2026-08-05",
    readTime: "8 min read",
    category: "Personal Finance",
    content: `## Two Philosophies: Avalanche vs. Snowball

The debt avalanche method targets the highest-interest loan first — pure math optimization. The debt snowball method targets the smallest balance first — behavioral psychology. The avalanche saves you more money, but the snowball keeps you motivated because you see debts disappear faster. The loan calculator lets you model both approaches with your actual numbers, so you can see the dollar difference and decide which strategy fits your personality.

## The Interest Savings of Shortening Your Term

Take a $20,000 personal loan at 9% over 5 years. The monthly payment is about $415 and total interest is roughly $4,900. Shorten that to 3 years and the payment jumps to $636, but total interest drops to about $2,896. That is $2,000 saved for a $221 higher monthly payment. If your budget can absorb the increase, the return on that extra cash is effectively guaranteed — there is no investment that reliably beats a 9% risk-free return.

## The Power of Biweekly Payments

Instead of paying once a month, pay half your monthly amount every two weeks. Because there are 52 weeks in a year, you end up making 26 half-payments — equivalent to 13 full payments instead of 12. On a 5-year loan, this alone can shave several months off the term and save hundreds in interest. The calculator does not directly model biweekly schedules, but you can simulate the effect by entering a shorter term and comparing the total interest.

## When Refinancing Makes Sense

If your credit score has improved since you took out a loan, you may qualify for a lower rate. Run your current loan through the calculator, then run it again at the new rate with the same remaining term. The difference in total interest tells you whether refinancing fees — typically 1-5% of the loan amount — are worth paying. If you are three years into a 5-year loan, the savings window is narrow, so the math needs to clearly justify the upfront cost.

## Modeling Lump-Sum Payments

Got a tax refund or year-end bonus? Plugging a lump-sum principal payment into your amortization schedule shows exactly how many months it removes from your term and how much interest it saves. A $2,000 lump sum on a $15,000 balance at 8% with 3 years remaining can cut the term by roughly 4 months and save over $200 in interest. Not life-changing, but every dollar saved on interest is a dollar earned risk-free.

## Avoiding the Minimum-Payment Trap

Credit card minimum payments are designed to keep you in debt for decades. A $5,000 balance at 18% APR with a 2% minimum payment takes over 30 years to pay off and costs more than $8,000 in interest. Use the loan calculator with your card balance and a realistic fixed monthly payment — say $200 — to see the actual payoff timeline. The contrast between minimum payment and a fixed payment is often the wake-up call people need.

## Conclusion

Debt payoff is a math problem disguised as a willpower problem. Once you run your actual numbers through the calculator, the optimal path becomes clear. Whether you choose the avalanche for maximum savings or the snowball for psychological momentum, the key is having a concrete plan with a specific end date.`
  },
  {
    slug: "macro-nutrition-guide",
    title: "Macro Nutrition Guide: Balancing Protein, Carbs, and Fat for Your Goals",
    excerpt: "How to translate your daily calorie target into specific gram amounts of each macronutrient, and why the default splits are not one-size-fits-all.",
    date: "2026-07-28",
    readTime: "7 min read",
    category: "Health & Fitness",
    content: `## From Calories to Grams: The Translation Step

Knowing your daily calorie target is only half the battle. The other half is splitting those calories into protein, carbohydrates, and fat — the three macronutrients your body needs in specific amounts. Protein and carbohydrates each contain 4 calories per gram, while fat contains 9 calories per gram. So if your target is 2,200 calories with a 30/40/30 split, that means 660 calories from protein (165 g), 880 from carbs (220 g), and 660 from fat (73 g). The calorie calculator handles this translation automatically once you input your stats and goal.

## Why Protein Is the Anchor Macro

Protein does more than build muscle — it is the most satiating macronutrient, meaning it keeps you full longer per calorie consumed. Studies consistently show that higher-protein diets improve adherence during weight loss because hunger is the primary reason people abandon diets. For active individuals, 1.6-2.2 g of protein per kg of bodyweight is the evidence-based range. A 75 kg person training regularly should target 120-165 g daily. If your calculator output shows less than that, adjust your macro split upward.

## Carbohydrates: Fuel, Not the Enemy

Low-carb diets have given carbohydrates an undeserved bad reputation. Carbs are the preferred fuel source for high-intensity exercise and the only fuel your brain uses efficiently. The issue is not carbs themselves but the type — whole grains, fruits, and vegetables versus refined sugars and processed flour. For active people, 40-50% of calories from carbs supports training performance. Sedentary individuals can function well at 30-35% without issues. Your activity level, which the calculator accounts for via the TDEE multiplier, should drive this decision.

## Fat: The Misunderstood Essential

Dietary fat is non-negotiable. Your body uses it to produce hormones, absorb fat-soluble vitamins, and maintain cell membranes. Going below 20% of calories from fat can disrupt hormone production, particularly in women. The 30% default in the calculator is a safe middle ground for most people. Those on higher-fat, lower-carb protocols can push fat to 40% of calories, but should ensure protein stays at its minimum threshold first.

## Adjusting Splits for Specific Goals

For fat loss, prioritize protein at 35-40% to preserve muscle mass during the deficit, keep fat at 25-30%, and let carbs fill the remainder. For muscle gain, shift carbs to 45-50% to fuel training and recovery, keep protein at 25-30%, and fat at 20-25%. For maintenance, the default 30/40/30 split works well for most moderately active people. The calculator gives you the baseline — from there, adjust based on how your body responds over 2-3 weeks.

## Tracking Without Obsession

You do not need a food scale and a spreadsheet to hit your macros within 10%. Reading nutrition labels and estimating portion sizes gets you close enough for most goals. The calorie calculator output gives you daily targets; divide by your typical meal count to get per-meal targets. A 2,200-calorie day across four meals means roughly 550 calories, 40 g protein, 55 g carbs, and 18 g fat per meal — numbers you can eyeball with practice.

## Conclusion

Macro nutrition is not about rigid precision — it is about having a framework that matches your goals to your food choices. The calorie calculator does the heavy lifting of translating your body stats and activity level into specific daily gram targets. From there, consistent execution matters far more than perfect accuracy.`
  },
  {
    slug: "home-renovation-math",
    title: "Home Renovation Math: Calculating Materials and Costs Accurately",
    excerpt: "How to use geometry calculations to estimate materials for flooring, paint, tiling, and landscaping — and avoid the costly mistake of underordering.",
    date: "2026-07-20",
    readTime: "6 min read",
    category: "DIY & Renovation",
    content: `## The 10% Rule That Saves Renovation Budgets

Every renovation project starts with a surface area calculation, and every experienced contractor adds 10% to the result before ordering materials. That buffer covers cuts, breakage, pattern matching, and the inevitable mistake. A living room that measures 5.2 m by 4.1 m gives 21.32 m² — but you order for 23.45 m². The area calculator gives you the precise base number instantly, and multiplying by 1.10 takes seconds. Skip this step and you will be making a second trip to the hardware store mid-project, often paying delivery fees twice.

## Flooring: Rectangles and Waste Factors

Most rooms are rectangular, which makes the math straightforward: length times width equals area. But rooms rarely have perfectly square corners, and closets, alcoves, and doorways complicate the layout. Break the room into smaller rectangles, calculate each separately, and add them together. For L-shaped rooms, divide into two rectangles at the inner corner. For flooring that has a directional pattern (like wood planks), increase the waste factor to 15% because offcuts from one row rarely fit the next.

## Paint: Area Divided by Coverage Rate

A standard liter of interior paint covers approximately 10 m² per coat. A wall that is 4 m wide and 2.7 m high has an area of 10.8 m² — one liter covers it in a single coat. But most walls need two coats, so plan for 2.2 liters per 10 m² of wall surface. Do not forget to subtract doors and windows: a standard door is about 1.9 m² and a window about 1.5 m². Calculate the gross wall area, subtract openings, then divide by the coverage rate and multiply by the number of coats.

## Tiling: When Circles and Rectangles Meet

Bathroom floors often combine rectangular floor areas with curved or angled features. Calculate the main floor as a rectangle, then add or subtract circular areas for features like a round drain or a curved shower base. For wall tiling, measure each wall separately — do not try to combine them into one calculation. A 2 m by 2.5 m bathroom with 2.4 m ceilings has four walls totaling roughly 21.6 m², minus the door (1.9 m²) and any window. Tiles are sold by the box, typically covering 1-1.5 m² each, so round up to whole boxes after adding your 10% waste factor.

## Landscaping: Irregular Shapes Made Simple

Garden beds are rarely perfect rectangles. For a triangular bed, measure the base and height and let the calculator do the work: half of base times height. For a circular lawn, measure the diameter across the widest point, halve it for the radius, and calculate the area. Mulch and soil are sold by the cubic meter, so once you have the area in square meters, multiply by the depth you want (typically 0.05-0.1 m for mulch) to get the volume.

## Conclusion

Renovation math is not complicated, but it is unforgiving. A measurement error of 20 cm on a 5-meter wall translates to a 4% area difference — enough to leave you short on tiles or paint. The area and geometry calculator eliminates arithmetic mistakes so you can focus on getting the measurements right. Measure twice, calculate once, and always add that 10% buffer.`
  },
  {
    slug: "navigating-the-complexities-of-credit-scores",
    title: "The Credit Matrix: Deconstructing the Blueprint of Modern Borrowing Power",
    excerpt: "A detailed examination of how credit scores work, what factors shape them, and why maintaining strong credit matters for long-term financial flexibility.",
    date: "2026-07-15",
    readTime: "7 min read",
    category: "Personal Finance",
    content: `## Understanding the Credit Score Architecture

A credit rating is not a static score; it serves as a dynamic financial fingerprint that influences long-term resource accessibility. Financial institutions assess your historical behavior patterns to predict risk variables on property financing. Maintaining excellent utility timelines and managing utilization ratios effectively protects your personal borrowing options. When a lender pulls your report, they are not just looking at a number — they are reading a narrative about how you handle obligations over time.

## The Five Pillars of Credit Scoring

Most scoring models break your profile into five weighted categories. Payment history carries the heaviest weight at roughly 35%, because a single missed payment can linger on your report for seven years. Credit utilization — the ratio of what you owe to your available limits — accounts for about 30%. Keeping that ratio below 30% signals discipline. The remaining 35% splits across length of credit history, credit mix, and new credit inquiries, each contributing a smaller but meaningful slice.

## Common Misconceptions That Cost Borrowers

Many people assume closing old accounts helps their score. The opposite is true: closing a long-standing card shortens your average account age and reduces your total available credit, both of which can ding your score. Another frequent error is carrying a balance to "build credit faster." There is zero scoring benefit to paying interest — statements paid in full each month build credit just as effectively while saving you money.

## Practical Steps to Strengthen Your Profile

Start by pulling your free reports from all three bureaus annually and disputing any inaccuracies. Set automatic payments for at least the minimum on every account to eliminate accidental misses. If your utilization is high, request credit limit increases or spread balances across multiple cards to lower individual ratios. Avoid applying for new credit in the six months before a major loan application, as each hard inquiry temporarily drops your score by a few points.

## Conclusion

Your credit score is a living metric that responds to your behavior in real time. Understanding the mechanics behind it transforms it from an opaque judgment into a tool you can actively shape. Consistent, deliberate habits — paying on time, keeping utilization low, and letting accounts age — produce a profile that opens doors rather than closing them.`
  },
  {
    slug: "tax-efficiency-strategies-for-beginners",
    title: "Retaining Wealth: Strategic Frameworks for Lawful Asset Optimization",
    excerpt: "How tax-advantaged accounts and timing strategies help everyday earners keep more of what they make without running afoul of regulations.",
    date: "2026-07-10",
    readTime: "8 min read",
    category: "Personal Finance",
    content: `## The Difference Between Tax Evasion and Tax Efficiency

Generating solid income is only half the battle; managing the subsequent fiscal liabilities determines true capital preservation. Developing tax-efficient models allows everyday earners to redirect funds toward compounding investment instruments cleanly. Utilizing registered accounts shields early investment returns from immediate compound friction over time. Tax efficiency means using legally available structures to minimize what you owe — a fundamentally different concept from evasion, which involves concealing income or misrepresenting figures.

## Registered Accounts: Your First Line of Defense

Retirement accounts like 401(k)s and IRAs in the United States, or RRSPs and TFSAs in Canada, offer distinct advantages. Traditional retirement accounts reduce your taxable income in the contribution year, lowering your immediate bill. Roth-style accounts accept after-tax dollars but allow all future growth to withdraw tax-free. The decision between them hinges on whether you expect your current tax bracket to be higher or lower than your retirement bracket.

## Asset Location: Placing Investments Where They Belong

Not all investments belong in the same account type. Bonds and REITs generate ordinary income taxed at higher rates, making them ideal candidates for tax-deferred accounts. Index funds and qualified dividend stocks already receive favorable tax treatment, so they fit better in taxable accounts. This placement strategy, called asset location, can add 0.25-0.75% to your annual after-tax return without changing your underlying investments.

## Tax-Loss Harvesting as an Ongoing Practice

When an investment drops below your purchase price, selling it realizes a loss that can offset gains elsewhere in your portfolio. You can immediately repurchase a similar (but not identical) fund to maintain your market exposure while capturing the tax benefit. This practice, called tax-loss harvesting, is most valuable in volatile years when some holdings dip while others rise. Over a 20-year investing horizon, systematic harvesting can save thousands in taxes.

## Conclusion

Tax efficiency is not a one-time decision but an ongoing discipline. The tools available — retirement accounts, asset location, loss harvesting — each contribute incrementally. Combined, they compound into a meaningful difference between your gross and net returns. Consult a qualified tax professional to tailor these strategies to your specific situation, but understanding the fundamentals puts you in control of the conversation.`
  },
  {
    slug: "the-hidden-risks-of-payday-loans",
    title: "The Liquidity Trap: Evaluating the Astronomical Costs of Short-Term Advanced Cash",
    excerpt: "A close look at the compounding mechanics behind payday loans and why they often create deeper debt cycles rather than relieving them.",
    date: "2026-07-05",
    readTime: "6 min read",
    category: "Personal Finance",
    content: `## The Mechanics of Short-Term Lending

When cash shortages arrive, quick-access capital vehicles seem like convenient relief structures. However, these mechanisms conceal compounding rates that outpace standard market benchmarks. Falling into localized credit rollover cycles can rapidly consume monthly disposable income baselines, requiring systematic consolidation strategies to escape. A typical payday loan charges a fee of $15-30 per $100 borrowed for a two-week period. Translated to an annual percentage rate, that figure ranges from 300% to 780%.

## Why Rollovers Create a Downward Spiral

The structural danger lies in what happens when the two-week term expires. Most borrowers cannot repay the full amount plus fees from a single paycheck, so they roll the loan over — paying just the fee and extending the principal. Each rollover adds another fee without reducing the original balance. After six rollovers on a $400 loan, the accumulated fees can exceed $360, meaning you have paid nearly the original amount in fees alone and still owe the full principal.

## The Broader Financial Contagion

Payday dependency rarely stays isolated. Borrowers who rely on these products often juggle multiple loans simultaneously, each with its own fee schedule. The resulting cash drain forces cuts to essentials like groceries and utilities, which then creates the very shortfall that drives the next loan. Breaking out of this pattern requires either a consolidation loan at a reasonable rate or a structured repayment plan negotiated directly with creditors.

## Alternatives Worth Exploring

Credit union payday alternative loans (PALs) cap rates at 28% APR and offer longer repayment terms. Employer cash advance programs provide access to earned wages without interest. Negotiating payment plans with utility providers or medical offices often buys time without borrowing at all. A small emergency fund of even $500-1,000 eliminates the need for short-term borrowing in most scenarios.

## Conclusion

The convenience of payday lending masks a punishing cost structure designed to extract recurring fees from cash-strapped borrowers. Understanding the math behind these products — the effective APR, the rollover mechanics, the cumulative fee load — is the first step toward avoiding them. If you are already caught in the cycle, prioritize consolidation and seek nonprofit credit counseling to rebuild a sustainable cash flow framework.`
  },
  {
    slug: "diversification-vs-market-timing",
    title: "The Balanced Portfolio: Why Asset Allocation Trumps Speculative Market Guesswork",
    excerpt: "An analytical comparison of diversification and market timing, showing why asset allocation produces more reliable long-term outcomes.",
    date: "2026-06-28",
    readTime: "7 min read",
    category: "Personal Finance",
    content: `## The Allure and Illusion of Market Timing

Trying to time market fluctuations is a highly inefficient approach to building multi-generational capital portfolios. True economic stability rests on proper strategic diversification across entirely unrelated industrial and geographic sectors. A well-allocated framework minimizes systemic corrections, ensuring steady long-term capital appreciation. The temptation to time markets is understandable: nobody wants to watch their portfolio drop 20% in a correction. But studies consistently show that missing just the ten best market days over a 20-year period can cut your total returns nearly in half.

## What Diversification Actually Achieves

Diversification is not about owning many stocks — it is about owning assets that do not move in lockstep. A portfolio split between domestic equities, international markets, bonds, and real estate holds up better during sector-specific downturns because the uncorrelated components absorb different types of shocks. When tech stocks dropped 30% in 2022, bond-heavy portfolios experienced far milder drawdowns. The math is simple: when components are imperfectly correlated, the portfolio's overall volatility drops without necessarily reducing expected returns.

## The Evidence on Timing Performance

Research from major financial institutions repeatedly demonstrates that professional fund managers fail to beat simple index strategies over multi-year horizons. If full-time analysts with teams of researchers cannot reliably time entries and exits, individual investors face even steeper odds. A study by Dalbar found that average equity fund investors earned roughly 6% annually over 20 years while the S&P 500 returned about 10% — the gap is attributable almost entirely to poorly timed entries and exits driven by emotional reactions.

## Building a Resilient Allocation

A practical framework: start with a stock-bond split that matches your time horizon and risk tolerance. A 30-year-old saving for retirement might hold 80% stocks and 20% bonds. Within stocks, divide between domestic and international at roughly 60-40. Add a real estate or commodities sleeve of 5-10% for additional diversification. Rebalance annually to bring allocations back to target, which forces you to sell high and buy low automatically.

## Conclusion

The debate between timing and diversification was settled long ago by the data. Allocation, not prediction, drives long-term outcomes. Building a diversified portfolio and maintaining it through market cycles — with periodic rebalancing — is neither glamorous nor exciting. But it works, and it does not require you to predict the unpredictable.`
  },
  {
    slug: "the-role-of-crypto-in-modern-banking",
    title: "Digital Decentralization: How Cryptographic Protocols Shape Modern Asset Management",
    excerpt: "A grounded overview of how blockchain infrastructure is reshaping banking systems, and what investors should understand before allocating.",
    date: "2026-06-20",
    readTime: "8 min read",
    category: "Personal Finance",
    content: `## The Structural Shift in Financial Infrastructure

The banking sector is undergoing a profound structural evolution driven by decentralized software ledgers and smart network contracts. While high systemic volatility makes direct allocation speculative, understanding the underlying transaction mechanisms is becoming essential. Productive asset protection increasingly blends traditional security setups with modern cryptographic structures. Banks that once served as centralized clearinghouses now face competition from protocols that settle transactions without intermediaries, reducing both cost and settlement time.

## What Blockchain Actually Solves

At its core, a blockchain is a distributed ledger that records transactions in a way that is transparent, immutable, and verifiable without a trusted third party. This solves a real problem: cross-border payments that traditionally take 3-5 business days and involve multiple correspondent banks can settle in minutes. Smart contracts — self-executing code on the chain — automate complex financial agreements like escrow releases and collateral management without requiring legal intermediaries.

## Separating Infrastructure from Speculation

The technology underlying crypto assets and the speculative tokens trading on exchanges are not the same thing. A bank can use distributed ledger technology for internal settlement without any retail investor touching a cryptocurrency. Central bank digital currencies (CBDCs) represent this infrastructure-first approach: they use blockchain-inspired technology while maintaining centralized monetary control. Understanding this distinction prevents conflating a legitimate infrastructure shift with speculative mania.

## Practical Considerations for Curious Investors

If you choose to allocate a small percentage of your portfolio to crypto assets, treat it as a high-risk satellite position — typically 1-5% of total investable assets. Use regulated exchanges, enable two-factor authentication, and consider hardware wallets for larger holdings. Never invest money you cannot afford to lose completely. Track your cost basis carefully, as the tax treatment of crypto transactions is complex and varies by jurisdiction.

## Conclusion

Cryptographic protocols are not a passing trend — they represent a genuine infrastructure improvement for certain financial use cases. But infrastructure value does not automatically translate into token value, and the speculative layer remains volatile and poorly regulated. Approach the space with curiosity and caution in equal measure. The technology will mature regardless of whether individual tokens survive.`
  },
  {
    slug: "the-myth-of-spot-reduction",
    title: "Biological Realities: Why Targeted Fat Loss is a Physiological Impossibility",
    excerpt: "The scientific explanation for why doing crunches does not burn belly fat, and what actually drives fat loss in specific areas.",
    date: "2026-06-15",
    readTime: "6 min read",
    category: "Health & Fitness",
    content: `## The Persistent Myth of Targeted Fat Loss

The fitness market is consistently flooded with localized routine designs promising immediate fat reduction in isolated body areas. Biological systems draw down metabolic reserves globally, dictated entirely by systemic genetic frameworks and caloric deficits. Focusing on compound progression and overall daily activity levels ensures sustainable structural adaptation. The idea that performing abdominal exercises burns belly fat sounds intuitive — but it contradicts everything we know about human physiology.

## How Fat Mobilization Actually Works

Fat is stored in cells called adipocytes as triglycerides. When your body needs energy, it releases hormones like adrenaline and noradrenaline that signal fat cells to break down triglycerides into free fatty acids. This process happens systemically — the hormones circulate through your bloodstream and affect fat cells throughout your entire body. You cannot direct the signal to a specific region any more than you can direct sweat to come from only your forehead.

## What Research Shows About Spot Reduction Studies

Multiple controlled studies have tested spot reduction directly. In one representative experiment, participants performed targeted abdominal training for six weeks. Ultrasound measurements showed no significant difference in abdominal fat compared to a control group. Another study had participants do single-leg training and found no difference in fat loss between the trained and untrained legs. The evidence is clear and consistent: local exercise does not produce local fat loss.

## Genetics Determine Where Fat Leaves First

Where your body stores and releases fat is governed by genetics and hormones. Some people lose face fat first; others notice changes in their arms or legs before their midsection. Women tend to hold onto hip and thigh fat due to estrogen's influence, while men often accumulate visceral fat around the abdomen due to testosterone decline with age. You can influence the overall rate of loss through diet and exercise, but you cannot choose the sequence.

## What Actually Works for Visible Muscle Definition

If your goal is visible abdominal definition, the path is simple but not easy: maintain a caloric deficit through a combination of reduced intake and increased activity. Prioritize compound movements like squats, deadlifts, and presses that engage large muscle groups and burn more calories than isolation exercises. Train your core for strength and stability, but understand that the abs will only become visible when overall body fat drops to around 10-12% for men and 16-19% for women.

## Conclusion

Spot reduction is one of the most stubborn myths in fitness because the alternative — patient, full-body fat loss — is less marketable. No supplement, device, or exercise sequence can override your body's systemic fat mobilization process. Accept the biology, embrace the caloric deficit, and let your genetics determine the order in which your body reveals its shape.`
  },
  {
    slug: "understanding-glycemic-index-variations",
    title: "Blood Sugar Mechanics: How Dietary Carbohydrates Dictate Daily Cognitive Performance",
    excerpt: "A practical guide to the glycemic index, how different carbohydrates affect energy levels, and why pairing foods matters more than avoiding them.",
    date: "2026-06-10",
    readTime: "7 min read",
    category: "Health & Fitness",
    content: `## The Glycemic Index Explained

The energy spikes and crashes experienced during dense work routines are heavily linked to your daily dietary choices. The glycemic scale categorizes food based on how quickly it converts into metabolic glucose. Balancing fast carbohydrates with rich fiber sources stabilizes energy output, optimizing professional focus across demanding days. The glycemic index (GI) ranks carbohydrates from 0 to 100 based on how rapidly they raise blood sugar compared to pure glucose.

## High-GI Foods and the Crash Cycle

Foods with a GI above 70 — white rice, white bread, most breakfast cereals, and potatoes — digest quickly and dump glucose into the bloodstream within 20-30 minutes. Your pancreas responds with a surge of insulin to shuttle that glucose into cells. The result is a rapid energy spike followed by an equally rapid crash as insulin clears the sugar too efficiently, leaving you sluggish and hungry again within 90 minutes. This cycle drives the mid-afternoon energy dip that sends people reaching for coffee or candy.

## Low-GI Foods for Sustained Output

Foods with a GI below 55 — oats, legumes, most fruits, sweet potatoes, and whole grains — digest slowly and release glucose gradually over 2-3 hours. This steadier supply prevents the insulin spike and sustains mental clarity and physical energy through long work blocks. A breakfast of steel-cut oats with berries and nuts provides a 3-4 hour energy window, while a bowl of sugary cereal might leave you flagging before your first meeting ends.

## The Glycemic Load: A More Useful Metric

The glycemic index has a limitation: it measures the impact of 50 grams of carbohydrate from a specific food, but it does not account for typical portion sizes. Watermelon has a GI of 72, which sounds alarming — but a typical serving contains only about 6 grams of carbohydrate, so its actual blood sugar impact is minimal. This is captured by glycemic load (GL), which multiplies GI by the carbohydrate amount per serving. GL gives a more accurate picture of real-world impact.

## Practical Pairing Strategies

You do not need to eliminate high-GI foods entirely. Pairing them with protein, fat, or fiber slows gastric emptying and blunts the glucose response. A bagel alone (GI 70) causes a rapid spike; the same bagel with eggs and avocado produces a much flatter curve. Adding a tablespoon of olive oil to pasta, or pairing rice with chicken and vegetables, achieves a similar effect. The combination matters more than any single ingredient.

## Conclusion

Managing your glycemic response is not about following a restrictive diet — it is about understanding the mechanical relationship between food and blood sugar. Choosing lower-GI carbohydrates, pairing them thoughtfully, and timing them around activity creates stable energy that supports sustained cognitive performance. The calorie calculator can help you track your total intake, but the quality of those calories determines how consistently you feel energized throughout the day.`
  },
  {
    slug: "the-importance-of-micronutrient-density",
    title: "Micro Nutrition: The Vital Trace Minerals Running Your Everyday Metabolic Machinery",
    excerpt: "Why vitamins and minerals matter as much as macros, and how to ensure your diet covers the full spectrum without overcomplicating meal planning.",
    date: "2026-06-05",
    readTime: "6 min read",
    category: "Health & Fitness",
    content: `## Beyond Calories and Macros

While calorie limits dominate fat tracking, functional health relies deeply on subtle micronutrient and mineral variety. Tiny quantities of essential vitamins act as catalysts for major enzymatic responses and cognitive processes. Structuring your meal selections around fresh, whole foods keeps your physiological baseline operating smoothly. A diet can hit every macro target perfectly and still leave you deficient in the compounds that actually run your metabolism.

## The Trace Minerals You Cannot Afford to Miss

Iron carries oxygen in hemoglobin; without adequate intake, cognitive performance and physical stamina degrade noticeably. Zinc supports immune function and wound healing — even mild deficiency extends recovery time from common illnesses. Magnesium participates in over 300 enzymatic reactions, including those governing muscle contraction and nerve signaling. Selenium protects thyroid function. Copper aids iron absorption. These minerals are needed in milligram quantities, but their absence produces outsized effects.

## The Vitamin Spectrum and Food Sources

Vitamin A from sweet potatoes and leafy greens supports vision and immune function. B-complex vitamins from whole grains, eggs, and legumes drive energy production at the cellular level. Vitamin C from citrus and bell peppers enables collagen synthesis and acts as an antioxidant. Vitamin D from sun exposure and fatty fish regulates calcium absorption and mood. Vitamin K from dark greens governs blood clotting and bone metabolism. Vitamin E from nuts and seeds protects cell membranes from oxidative damage.

## Signs You May Be Running Low

Micronutrient deficiencies rarely present dramatically. Instead, they manifest as persistent low-grade symptoms: unusual fatigue despite adequate sleep, brittle nails, hair shedding, frequent minor infections, slow wound healing, muscle cramps, or tingling in extremities. If you experience several of these simultaneously, a dietary audit or blood panel may reveal gaps. Populations at elevated risk include vegetarians and vegans (B12, iron, zinc), older adults (B12, vitamin D), and women of reproductive age (iron).

## A Food-First Strategy

Rather than relying on supplements, build your diet around micronutrient-dense foods. Organ meats like liver are nature's multivitamin. Shellfish provides zinc and B12 in extraordinary concentrations. Dark leafy greens deliver vitamin K, folate, and magnesium. Berries offer antioxidants. Eggs provide choline, biotin, and lutein. By eating a wide variety of colorful whole foods, you naturally cover the spectrum. Supplements can fill specific gaps but should complement, not replace, a nutrient-dense foundation.

## Conclusion

Micronutrients are the invisible workforce behind every metabolic process in your body. They do not show up on a calorie counter or a macro pie chart, but their absence makes itself known through declining energy, weakened immunity, and impaired cognition. Prioritizing food variety and quality — not just quantity — is the difference between a diet that merely sustains and one that genuinely optimizes.`
  },
  {
    slug: "hydration-and-cognitive-focus",
    title: "The Hydration Balance: How Dehydration Limits Neural Processing Speed",
    excerpt: "The measurable cognitive costs of mild dehydration and practical strategies for maintaining fluid balance throughout the workday.",
    date: "2026-05-28",
    readTime: "5 min read",
    category: "Health & Fitness",
    content: `## The Hidden Cost of Mild Dehydration

Sluggish mental focus during afternoon shifts is often treated with high caffeine doses, masking a simple fluid deficit. A tiny drop in cellular hydration levels causes measurable drops in logical processing and physical coordination. Drinking water steadily throughout the day protects cognitive focus without relying on chemical stimulants. Research shows that dehydration of just 1-2% of body weight — a level most office workers reach by midday without conscious drinking — impairs short-term memory, attention, and reaction time.

## How the Brain Responds to Fluid Loss

The brain is approximately 73% water. Even slight dehydration reduces the volume of fluid surrounding brain cells, which slows the electrical signals that carry thoughts. Functional MRI studies show that dehydrated subjects exhibit increased neural effort to complete the same tasks — the brain works harder but performs worse. This explains why dehydration feels like brain fog: your neurons are literally straining against reduced conductivity.

## Beyond Water: Electrolytes and Absorption

Drinking plain water is necessary but not always sufficient. Electrolytes — sodium, potassium, and chloride — regulate the osmotic pressure that determines whether water enters your cells or simply passes through. If you drink large amounts of plain water without adequate electrolyte intake, much of it is excreted without hydrating tissues. A pinch of salt in your water bottle, or a handful of salted nuts alongside your hydration routine, improves cellular uptake significantly.

## Practical Hydration Habits

Start the morning with 500 ml of water before coffee — you wake up dehydrated from 7-8 hours without fluid. Keep a marked bottle at your desk and refill it twice by lunch and twice more before leaving work. Pair each meal with a full glass. During exercise, drink 200-300 ml every 20 minutes. Monitor urine color: pale yellow indicates adequate hydration, while dark yellow signals a deficit. These simple benchmarks remove the guesswork.

## Conclusion

Hydration is the lowest-effort, highest-impact intervention for daily cognitive performance. No supplement, nootropics stack, or productivity app compensates for a brain running on insufficient fluid. The strategy is simple: drink early, drink often, include electrolytes, and let urine color be your guide. Your focus, memory, and reaction time will all benefit from something that costs nearly nothing.`
  },
  {
    slug: "the-science-of-muscle-hypertrophy",
    title: "Structural Adaptation: The Mechanical Overload Principles Governing Muscular Growth",
    excerpt: "A clear explanation of the three mechanisms of hypertrophy and how to program training for consistent, measurable muscle growth.",
    date: "2026-05-20",
    readTime: "8 min read",
    category: "Health & Fitness",
    content: `## The Foundations of Muscular Growth

Building physical strength requires shifting beyond random workouts to apply structured progressive overload over extended timelines. Forcing muscular tissue to adapt requires consistent mechanical tension and controlled breakdown followed by proper protein synthesis. Balancing training volume with intense recovery phases is what unlocks sustainable physical development. Hypertrophy — the increase in muscle fiber size — is not an accidental byproduct of exercise; it is a specific biological response to a specific type of stress.

## The Three Mechanisms of Hypertrophy

Research identifies three primary drivers of muscle growth. Mechanical tension, the force exerted on muscle fibers during resistance, is the most important. Lifting heavy loads through a full range of motion generates the highest tension. Metabolic stress, the burning sensation during high-rep sets, accumulates metabolites that trigger growth signaling. Muscle damage, the micro-tears from eccentric lowering, stimulates an inflammatory repair response that adds tissue. A well-designed program incorporates all three.

## Progressive Overload: The Non-Negotiable Principle

Your muscles adapt to the demands placed on them. Once they can handle a given weight for a given number of reps, growth stagnates unless you increase the stimulus. This is progressive overload, and it can be applied in multiple ways: adding weight, adding reps, adding sets, reducing rest time, or improving technique. The key is tracking your numbers and ensuring some metric trends upward over time. Even a 2.5 lb increase per week compounds into significant strength gains over a year.

## Volume, Intensity, and Frequency

Volume (total sets per muscle group per week) is the strongest predictor of hypertrophy. Most research points to 10-20 sets per muscle per week as the productive range. Intensity (proximity to failure on each set) matters but does not require training to absolute failure — leaving 1-3 reps in reserve produces equivalent growth with less fatigue. Frequency (how often each muscle is trained) should distribute volume across 2-3 sessions per week rather than annihilating a muscle once with 20 sets.

## Recovery: Where Growth Actually Happens

Training breaks muscle down; recovery builds it back up. Without adequate recovery, you enter a catabolic state where breakdown exceeds synthesis. Sleep is the single most important recovery variable — less than 7 hours reduces testosterone and increases cortisol, both of which impair hypertrophy. Protein intake should target 1.6-2.2 g per kg of bodyweight. Rest days are not laziness; they are when the adaptation occurs. A program that ignores recovery is a program that produces diminishing returns.

## Conclusion

Muscle hypertrophy follows clear, research-backed principles: apply mechanical tension through progressive overload, accumulate sufficient volume, train each muscle 2-3 times per week, and prioritize recovery as deliberately as training. There is no secret exercise or supplement that replaces these fundamentals. The athletes who build lasting physiques are the ones who execute the basics consistently for years, not the ones chasing novelty every workout.`
  },
  {
    slug: "spatial-planning-for-compact-spaces",
    title: "The Efficiency Blueprint: Applying Geometric Layout Patterns to Tiny Interiors",
    excerpt: "How geometric principles can transform small living spaces into functional, comfortable environments through intentional layout planning.",
    date: "2026-05-15",
    readTime: "6 min read",
    category: "DIY & Renovation",
    content: `## Geometry as a Design Tool

Maximizing livable utility inside limited layouts requires a deep understanding of structural geometry and spatial orientation. Utilizing strategic multi-purpose furnishing pathways clears vital functional lanes without creating visual clutter. Designing compact spaces with architectural calculation principles transforms tight rooms into comfortable settings. Every square meter in a small interior must earn its place through deliberate planning rather than accidental arrangement.

## The Traffic Flow Problem

The first geometric consideration in any small space is circulation — the path people take to move through the room. A minimum clearance of 75 cm between furniture pieces is needed for comfortable passage. In a 3 m by 4 m living room, placing a sofa along one wall and a TV stand against the opposite wall creates a central corridor that feels natural. But angling the sofa 45 degrees into that corridor shrinks the usable pathway below 60 cm, creating a constant sense of squeeze. Straight-line arrangements preserve flow; diagonal placements consume it.

## Vertical Space: The Forgotten Dimension

When floor area is limited, walls become the primary expansion surface. A ceiling height of 2.7 m in a 12 m room gives you 32.4 m of volumetric space — but most people only use the bottom 1.5 m. Floor-to-ceiling shelving, wall-mounted desks, and hanging storage triple your effective capacity without touching the footprint. The geometry is simple: multiplying height utilization from 1.5 m to 2.4 m increases storage volume by 60%.

## Multi-Functional Furniture Mathematics

A Murphy bed that folds into a wall cabinet occupies 0.4 m when stored but provides a full sleeping surface when deployed. A drop-leaf table starts at 0.3 m against a wall and expands to 0.9 m for dining. An ottoman with internal storage replaces both a coffee table and a blanket chest. The calculation is additive: each multi-functional piece eliminates the footprint of a second piece, effectively doubling spatial efficiency.

## Conclusion

Small-space design is fundamentally a geometry problem. By calculating traffic flow clearances, exploiting vertical volume, choosing multi-functional pieces, and using optical tricks grounded in light reflection, you can make a 25 m studio feel like a 40 m apartment. The area and geometry calculator is a useful companion for these projects — measure your dimensions, calculate your floor and wall areas, and let the numbers guide your layout decisions.`
  },
  {
    slug: "the-evolution-of-mathematical-symbols",
    title: "The Language of Logic: Tracking the Historical Journey of Abstract Mathematics",
    excerpt: "A historical survey of how mathematical notation evolved from wordy descriptions to the efficient symbolic language used today.",
    date: "2026-05-10",
    readTime: "7 min read",
    category: "Basic Math",
    content: `## The Era of Word-Based Mathematics

The computational symbols we use today were developed across centuries of international scientific exchange and alignment. Early scholars relied on long written descriptions to solve complex equations, slowing collaborative progress. Shifting to global unified mathematical notation allowed innovators to model the physical world efficiently. Before the 15th century, a quadratic equation that we now write concisely would have been expressed as a paragraph of prose. Each culture had its own rhetorical style, making mathematical communication across borders nearly impossible.

## The Birth of Operational Symbols

The plus and minus signs appeared in 1489 in a manuscript by Johannes Widmann, a German mathematician who used them in commercial arithmetic. The equals sign was introduced in 1557 by Robert Recorde, who wrote that he chose two parallel lines because "no two things can be more equal." The multiplication symbol came from William Oughtred in 1631, and the division symbol from Johann Rahn in 1659. Each innovation was a deliberate act of compression — replacing words with marks that crossed language barriers.

## Variables and the Algebraic Revolution

François Viète introduced the use of letters to represent known and unknown quantities in the late 16th century. René Descartes later refined this system in 1637, establishing the convention of using early alphabet letters for knowns and late letters for unknowns — a convention still followed today. This innovation transformed algebra from a collection of specific problem-solving techniques into a generalized symbolic language capable of expressing universal relationships.

## Calculus Notation: Two Competing Systems

Newton and Leibniz independently developed calculus in the late 1600s, each with their own notation. Newton used dot notation — a dot above a variable to indicate its rate of change. Leibniz used the d/dx notation that we still teach today. Leibniz's system proved more expressive and adaptable, particularly for multivariable calculus, and gradually displaced Newton's. The lesson: better notation does not merely record ideas — it enables new ones.

## Conclusion

Mathematical symbols are not arbitrary conventions; they are intellectual technology. Each new symbol compressed a concept that previously required paragraphs to express, and that compression enabled the next layer of abstraction. The history of mathematical notation is the history of humanity's ability to think more clearly and communicate those thoughts more efficiently across cultures and centuries.`
  },
  {
    slug: "game-theory-and-strategic-thinking",
    title: "Strategic Matrices: How Game Theory Dictates Everyday Negotiation Tactics",
    excerpt: "An accessible introduction to game theory concepts and how they apply to salary negotiations, business deals, and daily decisions.",
    date: "2026-05-05",
    readTime: "8 min read",
    category: "Basic Math",
    content: `## The Foundations of Strategic Interaction

From high-stakes corporate acquisitions to simple daily agreements, outcome management relies on analyzing conflicting interest variables. Game theory builds strategic logical grids to predict competitor choices based on mutual rewards. Modeling human behavior via probability frameworks clarifies paths toward optimal results. At its core, game theory studies situations where your best move depends on what someone else does — which describes most real-world decisions.

## The Prisoner's Dilemma: Cooperation vs. Self-Interest

The most famous game theory model places two suspects in separate interrogation rooms. Each can cooperate or defect. If both cooperate, each gets a light sentence. If both defect, each gets a heavy sentence. If one defects while the other cooperates, the defector goes free and the cooperator gets the maximum. Rational self-interest drives both to defect, producing a worse outcome for both than if they had cooperated. This model explains everything from arms races to price wars to climate policy gridlock.

## Nash Equilibrium: When No One Wants to Move

A Nash equilibrium occurs when no player can improve their outcome by changing their strategy, given what everyone else is doing. It is not necessarily the best collective outcome — in the Prisoner's Dilemma, the Nash equilibrium is mutual defection, which is worse for both than mutual cooperation. Understanding equilibria helps you identify when a situation is stable even if it is suboptimal, and when a situation is unstable because someone can benefit by shifting.

## Practical Applications in Salary Negotiation

When negotiating salary, you and the employer are in a game. Your reservation wage is the minimum you will accept; their reservation wage is the maximum they will pay. The zone of agreement lies between these two figures. Game theory suggests two tactics: first, establish your outside options to shift the equilibrium in your favor. Second, make credible commitments — if you say you will walk away at a certain number, be prepared to actually do so.

## Conclusion

Game theory does not make people rational or predictable, but it provides a structured framework for analyzing strategic situations. By identifying the players, their options, their preferences, and whether the game is one-shot or repeated, you can anticipate likely outcomes and choose strategies that align incentives. The core intuition — that your best move depends on others' likely moves — is accessible to anyone willing to think a few steps ahead.`
  },
  {
    slug: "the-geometry-of-nature-fractals",
    title: "The Infinite Code: Recognizing Geometric Fractal Formations Across Nature",
    excerpt: "How self-similar geometric patterns appear throughout the natural world and what they reveal about the mathematical structure of biological growth.",
    date: "2026-04-28",
    readTime: "6 min read",
    category: "Basic Math",
    content: `## The Hidden Order in Natural Forms

Nature looks chaotic at first glance, but close observation reveals repeating geometric algorithms at work behind the scenes. From coastal contours to botanical structures, self-similar fractal formations show how biological shapes develop efficiently. The branching of a river delta mirrors the branching of a tree, which mirrors the branching of your circulatory system — not because these systems share a biological mechanism, but because they all solve the same geometric problem: distributing resources across a surface with maximum efficiency.

## What Makes a Pattern Fractal

A fractal is a shape that exhibits self-similarity at every scale. Zoom into a small section of a fractal coastline and it looks just as jagged as the whole. Each part contains a miniature version of the whole pattern. This property is quantified by the fractal dimension — a number between 1 and 2 for a line-like fractal. A smooth line has dimension 1; a filled square has dimension 2. A natural coastline has a fractal dimension around 1.25, meaning it is more complex than a line but not quite a surface.

## The Fibonacci Sequence and Spiral Patterns

Many fractal structures in nature follow Fibonacci-derived spirals. The nautilus shell, sunflower seed arrangement, and pinecone scaling all exhibit logarithmic spirals where each turn scales by a constant factor. This growth pattern allows organisms to expand without changing shape — the shell grows wider but maintains the same proportions. The golden ratio emerges naturally from this scaling because it is the most efficient packing arrangement for sequential growth.

## Why Fractals Are Evolutionarily Favored

Natural selection favors structures that maximize functional surface area within a constrained volume. Your lungs pack the surface area of a tennis court into your chest through 23 generations of fractal branching. A tree's canopy captures sunlight by dividing and redividing branches down to leaf veins. Fractals are not aesthetic accidents — they are solutions to resource distribution problems that evolution discovered through millions of years of trial and error.

## Conclusion

Fractals reveal that nature's apparent complexity often emerges from simple rules applied repeatedly at different scales. The same geometric principles that shape a coastline also shape your lungs and your circulatory system. Recognizing these patterns provides practical tools for fields ranging from medicine to environmental science. The mathematics is elegant, but the implications are profound: the universe builds complexity from simplicity through iteration.`
  },
  {
    slug: "applied-statistics-in-sports-analytics",
    title: "The Analytical Edge: How Data Models Reconfigured Professional Athletics",
    excerpt: "How statistical analysis transformed player evaluation, game strategy, and roster construction across professional sports leagues.",
    date: "2026-04-20",
    readTime: "7 min read",
    category: "Basic Math",
    content: `## The Data Revolution in Sports

Professional sports tracking has evolved from simple scouts' intuition to advanced algorithmic performance prediction engines. Complex statistical software models track player movements and field variables to find marginal efficiency advantages. Using data models minimizes expensive recruitment risks and transforms competitive tactics. The shift began in baseball with Bill James's sabermetrics in the 1970s, gained mainstream recognition through the Oakland Athletics in the early 2000s, and now permeates every major professional league.

## Beyond Traditional Box Scores

Traditional statistics — batting average in baseball, points per game in basketball — tell you what happened but not why. Modern analytics digs deeper. In basketball, effective field goal percentage adjusts for the higher value of three-pointers. In soccer, expected goals (xG) models the probability that any given shot will score based on shot location, angle, and defensive pressure. These metrics reveal value that traditional stats miss.

## Tracking Technology and Spatial Data

Optical tracking systems installed in major arenas capture player positions 25 times per second, generating terabytes of spatial data per game. This enables metrics that were previously impossible: catch-and-shoot efficiency in basketball, pressing intensity in soccer, route efficiency in American football. Teams employ data scientists who build models that quantify the spatial value of positioning.

## The Economics of Analytical Advantage

The financial impact of analytics is substantial. A study of NBA draft picks found that teams using advanced metrics consistently selected more productive players than teams relying on traditional scouting alone, with the difference compounding over years into millions of dollars of surplus value. In baseball, defensive shifts saved an estimated 400 runs across the league in a single season, directly translating to additional wins that cost nothing in payroll.

## Conclusion

Sports analytics has permanently changed how teams evaluate talent, construct rosters, and devise in-game strategy. The competitive advantage now belongs to organizations that can collect the right data, build the right models, and communicate insights to decision-makers in time to act. As tracking technology improves, the edge will shift toward teams that can integrate quantitative findings with the irreplaceable human elements of coaching and leadership.`
  },
  {
    slug: "the-psychology-of-procrastination",
    title: "The Action Threshold: Overcoming Emotional Avoidance in Demanding Routines",
    excerpt: "The psychological mechanisms behind procrastination and evidence-based strategies for breaking the avoidance cycle.",
    date: "2026-04-15",
    readTime: "6 min read",
    category: "Productivity",
    content: `## Procrastination Is Not Laziness

Putting off work rarely stems from simple laziness; it's usually an emotional reaction to complex or overwhelming tasks. The human brain seeks immediate comfort by choosing short-term relief over long-term productivity goals. Breaking massive deadlines into clear, tiny steps bypasses this internal resistance, building smooth workflow momentum. Research has established that procrastination is fundamentally an emotion regulation problem, not a time management one. We avoid tasks that trigger negative feelings — boredom, anxiety, frustration, self-doubt — and gravitate toward tasks that provide immediate positive feedback.

## The Brain's Reward Miscalculation

The prefrontal cortex plans for long-term benefits, but the limbic system — particularly the amygdala — prioritizes immediate threat avoidance. When a task feels daunting, the amygdala responds as if the task itself is a threat, and the limbic system wins the tug-of-war. This is why you know you should start the report but find yourself organizing your inbox instead. The avoidance behavior reduces the immediate negative emotion, which reinforces the pattern.

## The Two-Minute Rule and Task Decomposition

One effective intervention is reducing the perceived size of the task until it falls below the brain's threat threshold. The two-minute rule says: if a task takes less than two minutes, do it now. For larger tasks, commit to just two minutes of starting — open the document, write one sentence, read one page. Once the brain registers that the task is underway and the feared difficulty has not materialized, the emotional resistance drops and continuation becomes easier than stopping.

## Implementation Intentions

Research by Peter Gollwitzer shows that specific if-then plans dramatically increase follow-through rates. Instead of "I will work on the presentation tomorrow," the formulation is "If it is 9 AM tomorrow, then I will open the presentation and write the outline." The if-then structure offloads the decision to a pre-committed trigger, removing the willpower negotiation that procrastination exploits. Studies show that implementation intentions increase goal completion by 2-3 times across domains from exercise to study habits.

## Conclusion

Procrastination is an emotional response, not a character flaw. Understanding the underlying mechanism — the limbic system's attempt to avoid negative emotion — reframes the problem from "I need more discipline" to "I need to reduce the emotional weight of starting." Small commitments, specific triggers, and environment design are evidence-based interventions that work because they address the actual cause. Start with two minutes. The momentum will carry you further than willpower ever could.`
  },
  {
    slug: "the-mathematics-of-music-theory",
    title: "Acoustic Equations: The Precise Mathematical Ratios Formulating Harmonies",
    excerpt: "How mathematical relationships between sound frequencies create the harmonic structures underlying all Western music.",
    date: "2026-04-10",
    readTime: "7 min read",
    category: "Basic Math",
    content: `## The Physics of Sound and Pitch

Music moves us emotionally, but its core foundation is built on precise physics and numeric relationships. Structural scales and chord shifts rely on strict frequency divisions discovered by early scientists. Melodic arrangements show how mathematical fractions create balance, blending abstract calculations with artistic expression. Every note you hear is a sound wave vibrating at a specific frequency, measured in hertz. The note A above middle C vibrates at 440 Hz — an international standard that anchors all musical tuning.

## The Octave as a 2:1 Ratio

When you play a note and then the same note one octave higher, the higher note vibrates at exactly twice the frequency. A4 is 440 Hz; A5 is 880 Hz. This 2:1 ratio is universal across cultures and is perceived as "the same note, higher" by every human ear. The octave is the foundational interval of music, and its mathematical purity — a clean doubling — explains why it sounds so resolved and natural.

## The Harmonic Series and Interval Ratios

Between any note and its octave lies a spectrum of intervals, each defined by a frequency ratio. The perfect fifth has a ratio of 3:2. The perfect fourth is 4:3. The major third is 5:4. These simple integer ratios correspond to the natural overtones produced by any vibrating string or column of air. When two notes share a simple ratio, their waveforms align frequently, producing a consonant sound. Complex ratios produce dissonance — the waveforms clash, creating audible beats that the ear interprets as tension.

## Equal Temperament: The Compromise That Enabled All Keys

The pure ratios work perfectly in one key but produce slightly out-of-tune intervals in other keys. To allow modulation between keys, Western music adopted equal temperament, which divides the octave into 12 equal semitone intervals. Each semitone has a frequency ratio of the 12th root of 2 (approximately 1.0595). This means every key sounds equally good. The trade-off: no interval except the octave is perfectly in tune, but the differences are small enough that the ear accepts them.

## Conclusion

Music is often described as the most emotional art form, but it is also the most mathematically structured. The intervals that move us — the resolved octave, the tense tritone, the comforting fifth — are all frequency ratios that the ear processes as relationships between numbers. Understanding the mathematics does not diminish the emotional experience; it deepens it, revealing that the feelings music evokes are responses to numerical relationships that are both ancient and universal.`
  },
  {
    slug: "cryptography-from-caesar-to-blockchain",
    title: "The Security Code: The Historical Evolution of Secure Communication Systems",
    excerpt: "A historical journey from ancient ciphers to modern encryption, tracing how mathematics has protected information for millennia.",
    date: "2026-04-05",
    readTime: "8 min read",
    category: "Technology & Tools",
    content: `## The Ancient Need for Secret Communication

The desire to keep information private is as old as communication itself. Military commanders, diplomats, and merchants have always needed methods to shield their messages from interception. The earliest recorded cipher is the Caesar shift, used by Julius Caesar for military correspondence. Each letter in the plaintext is shifted by a fixed number of positions in the alphabet. It was adequate against semi-literate interceptors but trivially breakable by frequency analysis, a technique documented by Arab scholar Al-Kindi in the 9th century.

## The Medieval and Renaissance Advances

Polyalphabetic ciphers, particularly the Vigenère cipher introduced in the 16th century, resisted frequency analysis by using multiple shift values determined by a keyword. For 300 years, it was considered unbreakable. The breakthrough came in the 19th century when Charles Babbage and Friedrich Kasiski independently developed methods to determine the key length, after which the cipher could be broken column by column. The lesson was enduring: security through obscurity is temporary; security through mathematical difficulty is the only sustainable approach.

## The 20th Century: Machines and Mathematics

World War II brought electromechanical cipher machines, most famously the German Enigma. Its complexity produced 159 quintillion possible configurations. The Allied effort at Bletchley Park, led by Alan Turing, built the Bombe machine to exploit predictable patterns in German messages. The war demonstrated that cryptography had become a branch of applied mathematics, not a craft of secret methods. The outcome of battles hinged on who could compute faster.

## Public-Key Cryptography: The Revolutionary Shift

In 1976, Whitfield Diffie and Martin Hellman published a concept that transformed cryptography: instead of a shared secret key, use a pair of keys — one public, one private. The RSA algorithm implemented this concept using the mathematical difficulty of factoring large prime numbers. You can publish your public key freely; anyone can encrypt a message to you with it, but only your private key can decrypt it. This solved the key distribution problem that had plagued cryptography for 2,000 years.

## Conclusion

From Caesar's simple letter shift to quantum-resistant algorithms, cryptography has always been a dialogue between mathematics and human ambition. Each era's security was built on the best available math, and each was eventually surpassed. Understanding this history is practically essential — the systems that protect your banking, your communications, and your identity today are the latest chapter in a story that began two millennia ago.`
  },
  {
    slug: "biological-clocks-and-circadian-rhythms",
    title: "The Internal Clock: How Circadian Biology Governs Daily Energy and Sleep Quality",
    excerpt: "The science of circadian rhythms, how they regulate energy throughout the day, and practical strategies for aligning your schedule with your biology.",
    date: "2026-03-28",
    readTime: "7 min read",
    category: "Health & Fitness",
    content: `## The Master Clock in Your Brain

Every human cell does not operate on its own schedule — they follow a conductor. The suprachiasmatic nucleus, a cluster of roughly 20,000 neurons in the hypothalamus, serves as the body's master clock. It receives light signals from your eyes and orchestrates the release of hormones, regulation of body temperature, and timing of sleep-wake cycles across every organ system. This clock runs on an approximately 24-hour cycle — circadian, from the Latin circa (about) and diem (a day).

## How Light Sets the Pace

Morning light hitting specialized cells in your retina sends a signal that suppresses melatonin production and triggers a rise in cortisol, gradually waking you up. Bright light between 6 AM and 10 AM produces the strongest clock-setting effect. Conversely, light in the blue spectrum (emitted by screens and LED bulbs) after sunset tricks the clock into delaying melatonin release, shifting your entire cycle later. This is why screen use before bed correlates with difficulty falling asleep and reduced sleep quality.

## The Hormone Cascade Through the Day

Cortisol peaks in the first 30-45 minutes after waking and gradually declines through the day, reaching its lowest point around midnight. Melatonin begins rising 2-3 hours before your habitual sleep time, preparing the body for rest. Growth hormone is released primarily during deep sleep in the first third of the night. Understanding this cascade explains why certain activities work better at specific times: strength training is most effective in the late afternoon when core temperature peaks, while creative tasks often flow best in the morning when cortisol is high.

## Chronotypes: Why One Schedule Does Not Fit All

Not everyone's clock runs on the same schedule. Roughly 40% of people are "morning types" who wake early and peak in the first half of the day. About 30% are "evening types" whose clock runs later. The remaining 30% fall somewhere in between. These chronotypes are partly genetic. Forcing a night owl to be productive at 7 AM is as biologically counterproductive as forcing an early bird to do creative work at 10 PM.

## Conclusion

Your circadian rhythm is not a preference — it is a biological system that governs your energy, cognition, and health. Aligning your daily schedule with your internal clock does not require expensive supplements or devices. It requires consistency: regular light exposure, regular sleep timing, and regular meal timing. When your behaviors match your biology, energy becomes reliable rather than something you chase with caffeine and willpower.`
  },
  {
    slug: "the-economics-of-time-management",
    title: "Time as Currency: The Economic Frameworks That Maximize Daily Productivity",
    excerpt: "How economic thinking — opportunity cost, marginal returns, and comparative advantage — can be applied to personal time management decisions.",
    date: "2026-03-20",
    readTime: "7 min read",
    category: "Productivity",
    content: `## Time as a Finite Resource

Time is the only resource you cannot manufacture, buy, or recover. Every hour spent on one activity is an hour permanently diverted from every other possible activity. This makes opportunity cost — the value of the next best alternative — the central concept in time economics. If you spend two hours cleaning your house, the opportunity cost is whatever you would have produced or experienced in those two hours instead. Thinking in these terms transforms vague feelings of "not enough time" into concrete tradeoffs you can evaluate.

## Marginal Returns and the Diminishing Value of Hours

The first hour of focused work on a project typically produces more value than the sixth or seventh hour. This is the law of diminishing marginal returns applied to personal productivity. After about 4-5 hours of genuine deep work, cognitive performance declines measurably — reaction times slow, error rates climb, and creative output flattens. Pushing beyond this point feels productive because you are physically present at your desk, but the marginal output per hour drops sharply. Recognizing this curve means scheduling your most demanding work first and saving administrative tasks for lower-energy windows.

## Comparative Advantage in Personal Delegation

The economic principle of comparative advantage says you should specialize in activities where your relative productivity is highest, even if you could perform other tasks better than someone else. You might be faster at meal prep than a delivery service, but if that hour could generate more income or learning than the cost of delivery, the efficient choice is to delegate the cooking. This framework helps you distinguish between tasks that are worth your time and tasks that merely feel productive because you are good at them.

## Sunk Cost Fallacy in Time Investment

Economics teaches that sunk costs — resources already spent — should not influence future decisions. In time management, this means a project you have invested 50 hours in should not automatically receive 50 more hours simply because of the prior investment. The question is always: given where I am now, is this the best use of my next hour? Continuing a failing project because of past time investment is one of the most common and costly time management errors. The past hours are gone regardless; only the future hours are under your control.

## Conclusion

Time management is not about cramming more activities into your day — it is about allocating finite hours to their highest-value uses. Economic concepts like opportunity cost, marginal returns, comparative advantage, and transaction costs provide a rigorous framework for making these allocation decisions. The goal is not maximum busyness but maximum value: fewer hours on low-return activities, more hours on the work that actually moves your goals forward, and deliberate rest that restores your capacity to do both.`
  }
];
const arBlogArticles = [
  {
    slug: "how-to-calculate-percentages-easily",
    title: "كيف تحسب النسب المئوية بسهولة: دليل شامل للمبتدئين",
    excerpt: "تعلم كيفية حساب النسب المئوية في الحياة اليومية مع أمثلة عملية وبسيطة تفهمها بسهولة دون الحاجة لخلفية رياضية.",
    date: "2026-09-15",
    readTime: "6 دقائق",
    category: "الرياضيات الأساسية",
    content: `## مقدمة إلى النسب المئوية

النسبة المئوية هي واحدة من أهم المفاهيم الرياضية التي نستخدمها في حياتنا اليومية. سواء كنت تتسوق وتحسب الخصومات، أو تتابع نتائج امتحاناتك، أو تحلل بيانات مالية في العمل، فإن فهم النسب المئوية أمر ضروري. في هذا المقال، سنشرح كل ما تحتاج معرفته عن حساب النسب المئوية بطريقة بسيطة وعملية.

## ما هي النسبة المئوية؟

النسبة المئوية ببساطة هي طريقة للتعبير عن رقم كجزء من مئة. الرمز % يعني "من كل مئة". فمثلاً، عندما نقول 50%، فإننا نعني 50 من كل 100، أو نصف الكل. هذا يجعل المقارنة بين الأرقام المختلفة أسهل بكثير، لأننا نضعها جميعاً على نفس المقياس وهو مئة.

## الطريقة الأساسية لحساب النسبة المئوية

لحساب نسبة مئوية، نقسم الجزء على الكل ثم نضرب النتيجة في 100. على سبيل المثال، إذا كان لديك اختبار من 20 سؤالاً وأجبت بشكل صحيح على 17 سؤالاً، فإن نسبتك هي: 17 مقسومة على 20 = 0.85، ثم نضرب في 100 فتكون النتيجة 85%. هذه الطريقة البسيطة تنطبق على جميع حسابات النسب المئوية تقريباً.

## حساب الخصومات في التسوق

واحدة من أكثر الاستخدامات شيوعاً للنسب المئوية هي حساب الخصومات أثناء التسوق. إذا كان هناك منتج بسعر 200 ريال وخصم 25%، فإن قيمة الخصم هي: 200 × 0.25 = 50 ريالاً. إذن السعر النهائي هو 200 - 50 = 150 ريالاً. هذه المهارة مهمة جداً للمستهلك الذكي الذي يريد التأكد من أن الخصومات المعروضة حقيقية.

## حساب النسبة المئوية للزيادة أو النقصان

في كثير من الأحيان نحتاج إلى حساب نسبة التغير بين قيمتين. على سبيل المثال، إذا كان راتبك 5000 ريال وزاد إلى 5500 ريال، فإن نسبة الزيادة تُحسب كالتالي: الفرق هو 500 ريال، نقسمه على القيمة الأصلية 5000 ثم نضرب في 100. النتيجة هي 10% زيادة. نفس الطريقة تنطبق على النقصان، فإذا انخفض السعر من 400 إلى 300، فإن نسبة النقصان هي 25%.

## النسب المئوية في الحياة العملية

النسب المئوية تظهر في كل مكان حولنا. البنوك تستخدمها لحساب أسعار الفائدة على القروض والودائع. المدارس تستخدمها لتقييم أداء الطلاب. الشركات تستخدمها لتحليل نمو المبيعات والأرباح. حتى في التغذية، تُستخدم النسب المئوية لمعرفة نسبة الدهون والبروتين والكربوهيدرات في الطعام. إنها لغة عالمية للأرقام النسبية.

## أخطاء شائعة يجب تجنبها

أحد أكثر الأخطاء شيوعاً هو الخلط بين نقطة البداية عند حساب التغير. مثلاً، إذا ارتفع سعر سهم من 100 إلى 150، فإن نسبة الارتفاع هي 50% وليست 33%. الخطأ يحدث عندما يقسم الشخص الفرق على القيمة الجديدة بدلاً من القيمة الأصلية. خطأ آخر شائع هو نسيان ضرب النتيجة في 100 بعد القسمة، مما يعطي رقماً عشرياً بدلاً من نسبة مئوية.

## نصائح للحساب السريع في ذهنك

هناك حيل مفيدة لحساب النسب المئوية ذهنياً. لحساب 10% من أي رقم، فقط احذف صفراً واحداً من اليمين. لحساب 1%، احذف رقمين من اليمين. لحساب 50%، اقسم الرقم على 2. لحساب 25%، اقسم على 4. هذه الحيل تجعل الحساب اليومي أسرع بكثير دون الحاجة لآلة حاسبة في كل مرة.

## خاتمة

إتقان حساب النسب المئوية مهارة حياتية أساسية توفرك الوقت والمال وتساعدك على اتخاذ قرارات أكثر استنارة. سواء في التسوق أو العمل أو الدراسة، فإن فهم هذا المفهوم البسيط يفتح لك أبواباً لفهم الكثير من المعلومات الرقمية التي تصادفك يومياً. تدرب على الأمثلة الواردة في هذا المقال وستجد أنك أصبحت أسرع وأكثر دقة في حساباتك اليومية.`
  },
  {
    slug: "importance-of-digital-calculators",
    title: "أهمية الحواسب الرقمية في الحياة اليومية",
    excerpt: "كيف غيرت الحواسب الرقمية طريقة تعاملنا مع الأرقام ولماذا أصبحت أداة لا غنى عنها في حياتنا اليومية.",
    date: "2026-09-10",
    readTime: "7 دقائق",
    category: "التكنولوجيا والأدوات",
    content: `## مقدمة

في عصر أصبحت فيه الأرقام جزءاً من كل شيء نقوم به، من ميزانية المنزل إلى حساب السعرات الحرارية في وجباتنا، لم تعد الآلات الحاسبة البسيطة كافية. الحواسب الرقمية المتخصصة أصبحت أدوات لا غنى عنها تساعدنا على اتخاذ قرارات مدروسة في دقائق بدلاً من ساعات. في هذا المقال نستكشف لماذا أصبحت هذه الأدوات الرقمية بهذه الأهمية.

## الدقة التي لا يمكن للعقل البشري تحقيقها

حتى أذكى الأشخاص يخطئون في الحسابات المعقدة. عندما تحسب دفعة رهن عقاري على مدى 30 سنة بفائدة مركبة، هناك مئات العمليات الحسابية المتسلسلة التي يجب أن تتم بدقة تامة. أي خطأ بسيط في خطوة واحدة يؤدي إلى نتيجة خاطئة تماماً. الحواسب الرقمية تضمن الدقة في كل خطوة، مما يمنحك ثقة كاملة في النتائج التي تحصل عليها.

## توفير الوقت الثمين

تخيل أنك تريد مقارنة ثلاثة عروض قروض مختلفة. يدوياً، قد يستغرق حساب كل عرض ساعة كاملة من العمليات الحسابية المعقدة. مع حاسبة رقمية، يمكنك الحصول على النتيجة في أقل من دقيقة لكل عرض. هذا يعني أنك تستطيع مقارنة عشرات السيناريوهات في الوقت الذي تستغرق فيه حساباً يدوياً واحداً. الوقت الموفر يمكن استثماره في اتخاذ قرار أفضل بدلاً من إضاعته في الحسابات.

## إمكانية الوصول في أي وقت ومكان

على عكس الآلات الحاسبة المادية التي تحتاج لحملها معك، فإن الحواسب الرقمية متاحة على هاتفك الذكي أو جهازك اللوحي في كل وقت. سواء كنت في البنك تتفاوض على قرض، أو في الصالة الرياضية تحسب سعراتك، أو في متجر الأثاث تحسب مساحة غرفتك، فإن الأداة التي تحتاجها في متناول يدك دائماً. هذا الوصول الفوري يغير طريقة نتخذ بها قراراتنا اليومية.

## الحواسب المتخصصة مقابل الحاسبة العامة

الحاسبة العامة جيدة للعمليات البسيطة، لكنها لا تكفي للمهام المتخصصة. حاسبة الرهن العقاري مثلاً لا تحسب الدفعة الشهرية فقط، بل تُنشئ جدول إطفاء كاملاً يُظهر كيف يتغير توزيع كل دفعة بين الأصل والفائدة على مدى 30 سنة. حاسبة السعرات الحرارية لا تعطيك رقماً واحداً، بل تُفصله إلى عناصر غذائية كبرى وتأخذ في الاعتبار مستوى نشاطك وهدفك من الوزن. هذا التخصص هو ما يجعل الحواسب الرقمية الحديثة أدوات قوية حقاً.

## التعليم والفهم الأعمق

الحواسب الرقمية الجيدة لا تعطيك الأرقام فقط، بل تشرح لك من أين أتت. عندما تستخدم حاسبة الفائدة المركبة وترى كيف تنمو 500 ريال شهرياً إلى مئات الآلاف على مدى 30 سنة، فإنك تفهم قوة الاستثمار المنتظم بطريقة لا يمكن للأرقام المجردة أن تنقلها. هذا الفهم البصري والتفاعلي يعلمك مبادئ مالية مهمة دون أن تشعر.

## اتخاذ قرارات مالية أفضل

القرارات المالية الكبيرة مثل شراء منزل أو أخذ قرض أو بدء الاستثمار تحتاج إلى أساس رقمي متين. الحواسب الرقمية تتيح لك اختبار سيناريوهات متعددة قبل الالتزام. ماذا لو دفعت دفعة مقدمة أكبر؟ ماذا لو اخترت مدة قرض أقصر؟ ماذا لو زدت مساهمتك الشهرية بمبلغ 100 ريال فقط؟ هذه الأسئلة يمكن الإجابة عليها فوراً، مما يمنحك القدرة على اختيار الخيار الأفضل لموقفك المالي الخاص.

## الحواسب في التعليم

الطلاب يستفيدون كثيراً من الحواسب الرقمية. حاسبة المعدل التراكمي تتيح للطالب توقع معدله قبل الامتحانات النهائية وتخطيط جهده بناءً على ذلك. حاسبة الأشكال الهندسية تساعد الطالب على التحقق من إجاباته وفهم العلاقة بين الأبعاد والمساحة بشكل تفاعلي. هذه الأدوات لا تحل محل التعلم، بل تعززه وتجعله أكثر عملية وتطبيقاً.

## المستقبل: ذكاء اصطناعي وتخصيص أكبر

مستقبل الحواسب الرقمية يتجه نحو التخصيص الذكي. بدلاً من إدخال الأرقام يدوياً، قد تستمد الحاسبة بياناتك من حسابك البنكي وتحسب ميزانيتك تلقائياً. قد تقترح عليك خطة استثمار بناءً على أهدافك ودخلك. هذا التطور سيجعل الأدوات الرقمية أكثر فائدة وعمقاً مما هي عليه اليوم، وسيجعل الحساب المالي والصحي في متناول الجميع بشكل لم يكن ممكناً من قبل.

## خاتمة

الحواسب الرقمية لم تعد رفاهية أو أداة مساعدة، بل أصبحت جزءاً أساسياً من حياتنا الرقمية. إنها توفر الدقة والسرعة والفهم الذي نحتاجه لاتخاذ قرارات مدروسة في عالم مليء بالأرقام. سواء كنت طالباً أو موظفاً أو رب أسرة أو مستثمراً، فإن إتقان استخدام هذه الأدوات يمنحك ميزة حقيقية في إدارة شؤونك المالية والصحية والأكاديمية.`
  },
  {
    slug: "understanding-compound-interest",
    title: "فهم الفائدة المركبة: كيف ينمو مالك بشكل أسي",
    excerpt: "شرح مبسط لمفهوم الفائدة المركبة وكيف يمكن لاستثمار صغير منتظم أن يتحول إلى ثروة كبيرة مع مرور الوقت.",
    date: "2026-09-05",
    readTime: "8 دقائق",
    category: "التمويل الشخصي",
    content: `## ما هي الفائدة المركبة؟

الفائدة المركبة هي أحد أقوى المفاهيم في عالم التمويل، وغالباً ما تُوصف بأنها "معجزة العالم الثامن". الفكرة الأساسية بسيطة لكنها عميقة الأثر: أنت لا تكسب الفائدة على أصولك فقط، بل تكسب الفائدة على الفائدة المتراكمة أيضاً. هذا يعني أن نمو أموالك يصبح أسرع مع مرور الوقت، لأن قاعدة الأموال التي تنمو عليها تتسع باستمرار.

## الفرق بين الفائدة البسيطة والمركبة

لفهم قوة الفائدة المركبة، لنقارنها بالفائدة البسيطة. إذا استثمرت 10,000 ريال بفائدة بسيطة 7% لمدة 20 سنة، فإنك تكسب 700 ريال سنوياً ثابتة، وبعد 20 سنة يكون إجمالي أرباحك 14,000 ريال. أما بالفائدة المركبة، فإن أرباحك تُعاد استثمارها كل سنة، فتكسب فائدة على الفائدة. بعد 20 سنة، يكون إجمالي أرباحك حوالي 28,700 ريال، أي أكثر من الضعف. هذا الفرق الهائل يأتي من نفس مبلغ الاستثمار ونفس السعر، والفرق الوحيد هو إعادة استثمار الأرباح.

## صيغة الفائدة المركبة

الصيغة الرياضية للفائدة المركبة هي: القيمة المستقبلية = المبلغ الأولي × (1 + سعر الفائدة) ^ عدد الفترات. هذه الصيغة البسيطة تُظهر النمو الأسي الذي يجعل الفائدة المركبة قوية. عندما يكون عدد الفترات كبيراً، فإن النمو يصبح مذهلاً. مثلاً، 10,000 ريال بفائدة 7% لمدة 40 سنة تصبح حوالي 149,740 ريال، أي ما يقارب 15 ضعف المبلغ الأصلي.

## قوة الوقت: ابدأ مبكراً

الوقت هو أهم عامل في الفائدة المركبة، أكثر من المبلغ أو سعر الفائدة. لنأخذ مثالاً: شخص بدأ الاستثمار بـ 500 ريال شهرياً في عمر 25 سنة، وشخص آخر بدأ بـ 1000 ريال شهرياً في عمر 35 سنة. كلاهما استثمر بفائدة 7% حتى عمر 65. الشخص الأول استثمر إجمالي 240,000 ريال على مدى 40 سنة. الشخص الثاني استثمر 360,000 ريال على مدى 30 سنة. رغم أن الشخص الثاني استثمر أكثر، فإن الشخص الأول ينتهي بمبلغ أكبر لأن أمواله كان لها 10 سنوات إضافية للنمو المركب. هذا يُظهر أن البدء المبكر أهم من المبلغ المستثمر.

## المساهمات المنتظمة تضاعف الأثر

إضافة مساهمات شهرية منتظمة إلى استثمارك يضاعف من قوة الفائدة المركبة. كل مساهمة جديدة تبدأ هي الأخرى في كسب الفائدة المركبة، مما يخلق تأثيراً تراكمياً قوياً. 500 ريال شهرياً بفائدة 7% لمدة 30 سنة تتحول إلى حوالي 610,000 ريال، رغم أن إجمالي ما دفعته هو 180,000 ريال فقط. الفائدة المكتسبة تمثل أكثر من ثلثي المبلغ النهائي.

## الفائدة المركبة في القروض: السيف ذو حدين

بينما الفائدة المركبة صديقك في الاستثمار، فهي عدوك في القروض. قرض بفائدة 18% على بطاقة ائتمان يعني أن الدين ينمو بسرعة أكبر من قدرتك على سداده إذا دفعت الحد الأدنى فقط. هذا هو السبب الذي يجعل ديون بطاقات الائتمان خطيرة جداً. فهم كيف تعمل الفائدة المركبة في الاتجاه المعاكس يساعدك على تجنب فخ الديون المتفاقمة.

## التضخم والفائدة المركبة

عند حساب العائد المستقبلي، يجب أخذ التضخم في الاعتبار. إذا كان استثمارك ينمو 7% سنوياً والتضخم 3%، فإن العائد الحقيقي هو 4% فقط. هذا لا يلغي قوة الفائدة المركبة، لكنه يعني أنك تحتاج إلى عائد أعلى للحفاظ على القيمة الشرائية لأموالك. الاستثمار في أسواق الأسهم تاريخياً يعطي عائداً يفوق التضخم بشكل معتبر.

## نصائح عملية للاستفادة من الفائدة المركبة

أولاً، ابدأ في أقرب وقت ممكن، حتى بمبلغ صغير. ثانياً، أعِد استثمار أرباحك بدلاً من سحبها. ثالثاً، زد مساهمتك تدريجياً مع زيادة دخلك. رابعاً، اختر استثمارات برسوم منخفضة لأن الرسوم تقلل من العائد الفعلي بشكل مركب أيضاً. خامساً، صبر وانتظر، لأن قوة الفائدة المركبة تظهر في العقود لا في السنوات القليلة.

## خاتمة

الفائدة المركبة ليست مجرد صيغة رياضية، بل هي مبدأ يمكن أن يغير مستقبلك المالي إذا فهمته وطبقته. البدء المبكر والاستمرارية هما المفتاحان. استخدم حاسبة الفائدة المركبة لتجربة سيناريوهات مختلفة وترى بنفسك كيف يمكن لمساهمات صغيرة منتظمة أن تتحول إلى ثروة كبيرة مع مرور الوقت. تذكر أن الوقت أهم من المبلغ، وأن أفضل وقت للبدء كان بالأمس، وثاني أفضل وقت هو اليوم.`
  },
  {
    slug: "bmi-and-healthy-weight",
    title: "مؤشر كتلة الجسم والوزن الصحي: ما تحتاج معرفته",
    excerpt: "دليل شامل لفهم مؤشر كتلة الجسم (BMI)، كيف يُحسب، وما تعنيه نتائجه، ومتى يكون غير دقيق.",
    date: "2026-08-28",
    readTime: "6 دقائق",
    category: "الصحة واللياقة",
    content: `## ما هو مؤشر كتلة الجسم؟

مؤشر كتلة الجسم (BMI) هو مقياس بسيط يستخدم على نطاق واسع لتقييم ما إذا كان وزن الشخص صحياً بالنسبة لطوله. يُحسب بقسمة الوزن بالكيلوجرام على مربع الطول بالمتر. النتيجة تُصنف إلى أربع فئات: نقص الوزن (أقل من 18.5)، الوزن الطبيعي (18.5 إلى 24.9)، زيادة الوزن (25 إلى 29.9)، والسمنة (30 فأكثر). هذه الفئات وُضعت بواسطة منظمة الصحة العالمية وتُستخدم في العيادات والمستشفيات حول العالم.

## كيف يُحسب مؤشر كتلة الجسم؟

الصيغة المترية هي: مؤشر كتلة الجسم = الوزن (كجم) ÷ الطول (م)². مثلاً، شخص وزنه 75 كجم وطوله 1.80 م، فإن المؤشر = 75 ÷ (1.80 × 1.80) = 75 ÷ 3.24 = 23.1. هذا يقع في فئة الوزن الطبيعي. الصيغة الإمبراطورية تستخدم نفس المبدأ لكن مع ثابت 703: المؤشر = 703 × الوزن (رطل) ÷ الطول (إنش)². كلتا الصيغتين تعطيان نفس النتيجة، لذا استخدم النظام الذي يناسبك.

## ماذا تعني نتائج مؤشر كتلة الجسم؟

إذا كان مؤشرك في فئة الوزن الطبيعي، فهذا يعني أن وزنك مناسب لطولك من منظور إحصائي. إذا كان في فئة نقص الوزن، فقد تكون بحاجة لزيادة الوزن لتحسين صحتك. إذا كان في فئة زيادة الوزن أو السمنة، فقد يكون من المفيد خسارة بعض الوزن لتقليل خطر الأمراض المرتبطة بالوزن. تذكر أن هذه الفئات هي نقطة بداية للتقييم، وليست تشخيصاً نهائياً.

## حدود مؤشر كتلة الجسم

مؤشر كتلة الجسم أداة فحص وليست أداة تشخيص. له عدة حدود مهمة يجب فهمها. أولاً، لا يفرق بين العضلات والدهون. العضلات أكثر كثافة من الدهون، لذا قد يكون لدى الشخص الرياضي مؤشر مرتفع لكنه يتمتع بصحة جيدة. ثانياً، لا يأخذ في الاعتبار توزيع الدهون في الجسم. الدهون حول الخصر أكثر خطورة على الصحة من الدهون في الفخذين أو الأرداف. ثالثاً، قد لا يكون مناسباً للحوامل وكبار السن والأطفال.

## ما هي البدائل والقياسات الإضافية؟

إلى جانب مؤشر كتلة الجسم، هناك قياسات أخرى تعطي صورة أوضح عن الصحة. قياس محيط الخصر مهم لأن الدهون الحشوية حول الأعضاء الداخلية مرتبطة بأمراض القلب والسكري. نسبة الخصر إلى الورك هي قياس آخر مفيد. قياس نسبة الدهون في الجسم يعطي صورة أدق من المؤشر لأنه يفرق بين العضلات والدهون. للحصول على تقييم صحي شامل، يُنصح بدمج عدة قياسات بدلاً من الاعتماد على رقم واحد.

## متى يجب استشارة الطبيب؟

إذا كان مؤشر كتلة جسمك خارج فئة الوزن الطبيعي، فهذا لا يعني بالضرورة أن لديك مشكلة صحية، لكنه يستحق مناقشة الأمر مع مختص صحي. إذا كان مؤشرك في فئة السمنة، فإن الطبيب قد يوصي بفحوص إضافية مثل قياس ضغط الدم ومستوى السكر والكوليسترول للتأكد من عدم وجود مشاكل صحية مرتبطة بالوزن. الخطة الصحية يجب أن تكون مبنية على تقييم شامل وليس على رقم المؤشر فقط.

## كيف تحسن مؤشر كتلة جسمك؟

إذا كنت بحاجة لخفض مؤشرك، فإن الطريقة الأكثر فعالية هي الجمع بين تغيير التغذية وزيادة النشاط البدني. اتباع حمية متوازنة غنية بالخضروات والبروتينات الصحية مع تقليل السكريات والدهون المتحولة. ممارسة التمارين الرياضية 150 دقيقة أسبوعياً على الأقل، مع مزيج من تمارين الكارديو والقوة. التغييرات التدريجية المستدامة أفضل بكثير من الحميات القاسية التي يصعب الالتزام بها على المدى الطويل.

## خاتمة

مؤشر كتلة الجسم أداة مفيدة وسريعة للحصول على لمحة عامة عن وضعك الصحي المتعلق بالوزن. استخدمه كنقطة بداية، لكن تذكر حدوده. ادمجه مع قياسات أخرى ومتابعة طبية دورية للحصول على صورة أوضح عن صحتك. الأهم من أي رقم هو شعورك العام بالطاقة والحيوية وقدرتك على ممارسة أنشطتك اليومية براحة. الصحة ليست رقماً على ميزان أو حاسبة، بل أسلوب حياة متوازن ونشط.`
  },
  {
    slug: "math-in-everyday-life",
    title: "الرياضيات في الحياة اليومية: أين نستخدمها دون أن نشعر",
    excerpt: "استكشاف كيف نستخدم الرياضيات في حياتنا اليومية من التسوق إلى الطبخ إلى تخطيط الرحلات وكيف تساعدنا الحواسب الرقمية.",
    date: "2026-08-20",
    readTime: "7 دقائق",
    category: "الرياضيات الأساسية",
    content: `## مقدمة

كثير من الناس يعتقدون أن الرياضيات مادة دراسية تنتهي بمجرد مغادرة المدرسة. لكن الحقيقة أننا نستخدم الرياضيات كل يوم وفي كل مكان تقريباً، دون أن نشعر بذلك. من حساب فاتورة المطعم إلى تخطيط ميزانية الأسرة، من تعديل وصفة الطبخ إلى تقدير وقت الرحلة، الرياضيات موجودة في كل قرار نتخذه. في هذا المقال نستكشف أمثلة عملية لاستخدام الرياضيات في الحياة اليومية.

## الرياضيات في التسوق والتسوق الذكي

عندما تتسوق، تستخدم الرياضيات بشكل مستمر. تقارن الأسعار بين المنتجات المختلفة الأحجام لتجد الأفضل قيمة. مثلاً، إذا كان منتج 500 غرام بسعر 15 ريال وآخر 750 غرام بسعر 20 ريال، أيهما أفضل؟ ببعض الحسابات البسيطة تجد أن الأول يكلف 30 ريال للكيلو والثاني 26.7 ريال، فالثاني أرخص. هذه المهارة توفرك مئات الريالات سنوياً. كذلك حساب الخصومات المركبة، مثل خصم 30% ثم خصم إضافي 20% على المنتج المخفض، يتطلب فهماً رياضياً لمعرفة التوفير الحقيقي.

## الرياضيات في المطبخ

الطبخ مليء بالرياضيات. تعديل وصفة من 4 أشخاص إلى 6 أشخاص يتطلب ضرب كل مكون في 1.5. تحويل وحدات القياس من أكواب إلى ملاعق أو من أوقيات إلى غرامات يتطلب معرفة علاقات التحويل. حساب وقت الطهي بناءً على وزن اللحم أو حجم الفرن. حتى تقديم الطعام يتطلب فهماً للنسب، فمثلاً نسبة الأرز إلى الماء في كثير من الوصفات هي 1:2. هذه الحسابات اليومية تجعل الطبخ دقيقاً وممتعاً.

## الرياضيات في تخطيط الميزانية

إدارة ميزانية الأسرة هي تمرين رياضي يومي. تحديد نسبة الدخل المخصصة للسكن والطعام والمواصلات والادخار يتطلب فهماً للنسب المئوية. حساب إجمالي المصاريف الشهرية ومقارنتها بالدخل. تقدير المصاريف المستقبلية مثل المدارس والعلاج والسفر. كل هذه تتطلب جمعاً وطرحاً وضرباً وقسمة، وأحياناً حسابات أكثر تعقيداً مثل الفائدة على القروض أو عائد الادخار. الحواسب المالية الرقمية تجعل هذه المهمة أسهل بكثير.

## الرياضيات في السفر وتخطيط الرحلات

تخطيط رحلة طويلة يتطلب حسابات متعددة. تقدير استهلاك الوقود بناءً على المسافة وكفاءة السيارة. حساب تكلفة الرحلة شاملة الفندق والطعام والأنشطة. تحويل العملات إذا كنت مسافراً للخارج. حساب الوقت اللازم للوصول بناءً على المسافة والسرعة المتوقعة، مع أخذ فترات الراحة في الاعتبار. تقسيم تكلفة الرحلة على عدد الأشخاص لمعرفة نصيب كل شخص. كل هذه العمليات رياضية بطبيعتها.

## الرياضيات في الصحة واللياقة

متابعة الصحة واللياقة مليئة بالأرقام. حساب السعرات الحرارية المستهلكة والمحروقة. تتبع نسبة الدهون إلى البروتين في النظام الغذائي. حساب مؤشر كتلة الجسم وتتبع تغيره. تقدير المسافة المقطوعة في الجري أو المشي بناءً على عدد الخطوات وطول الخطوة. حساب معدل ضربات القلب المستهدف أثناء التمرين. كل هذه الأرقام تساعدك على تحقيق أهدافك الصحية بطريقة منظمة ومدروسة.

## الرياضيات في البناء والديكور

إذا سبق لك تجديد منزلك، فأنت تعرف كم الرياضيات مهمة. حساب مساحة الجدران لتقدير كمية الطلاء. حساب مساحة الأرضية لتقدير كمية البلاط أو الخشب. حساب عدد لفات الورق الجداري بناءً على ارتفاع السقف ومحيط الغرفة. تقدير تكلفة المواد بضرب المساحة في سعر الوحدة. كل هذه الحسابات تمنعك من شراء مواد أكثر من اللازم أو أقل مما تحتاج.

## الرياضيات في الاستثمار والادخار

حتى الاستثمار البسيط يتطلب فهماً رياضياً. حساب العائد المتوقع من وديعة بنكية. فهم الفرق بين الفائدة البسيطة والمركبة. تقدير قيمة المساهمة الشهرية اللازمة للوصول إلى هدف ادخاري معين. حساب نسبة العائد إلى المخاطرة. مقارنة عروض القروض المختلفة. هذه الحسابات قد تبدو معقدة، لكن الحواسب المالية الرقمية تجعلها في متناول الجميع.

## الرياضيات في العمل والمهنة

في معظم المهن، الرياضيات جزء من العمل اليومي. المحاسب يستخدمها في إعداد الميزانيات. المهندس يستخدمها في تصميم المباني والجسور. المبرمج يستخدمها في كتابة الخوارزميات. التاجر يستخدمها في حساب الأرباح والخسائر. حتى المدرس يستخدمها في حساب درجات الطلاب ومعدلاتهم. مهما كانت مهنتك، فإن المهارة الرياضية تعطيك ميزة في الأداء والكفاءة.

## خاتمة

الرياضيات ليست مجرد رموز ومعادلات في كتاب مدرسي، بل هي أداة حياتية نستخدمها يومياً في كل شيء تقريباً. إتقان المهارات الرياضية الأساسية يمنحك الثقة في التعامل مع قراراتك اليومية، من التسوق إلى الاستثمار إلى الصحة. والحسن أن الحواسب الرقمية الحديثة تتولى الجانب الحسابي المعقد، مما يتيح لك التركيز على الفهم والقرار بدلاً من الحسابات اليدوية. احرص على تنمية مهاراتك الرياضية، فهي استثمار في نفسك يدفأ أرباحاً كل يوم.`
  },
  {
    slug: "mortgage-payments-explained",
    title: "شرح أقساط الرهن العقاري: ماذا يحدث فعلياً لأموالك",
    excerpt: "تفصيل واضح لكيفية عمل أقساط الرهن العقاري، ولماذا بالكاد تمس المدفعات المبكرة أصل القرض، وكيف توفر آلاف الدولارات على مدى عمر القرض.",
    date: "2026-08-15",
    readTime: "7 دقائق",
    category: "التمويل الشخصي",
    content: `## تشريح قسط الرهن العقاري

عندما ترسل الشيك الشهري للمقرض، ينقسم المال إلى وعاءين: الأصل والفائدة. الأصل هو المبلغ الفعلي الذي اقترضته، والفائدة هي ما يفرضه المقرض عليك مقابل اقتراضه. في السنوات الأولى من رهن عقاري مدته 30 سنة، الغالبية الساحقة من قسطك تذهب نحو الفائدة. على قرض بـ 240,000 دولار بفائدة 5%، قسطك الأول وهو 1,288 دولار يرسل حوالي 1,000 دولار للفائدة و288 دولار فقط للأصل. هذه النسبة تنقلب ببطء مع الوقت، لكن يستغرق نحو 16 سنة قبل أن تصبح الغالبية من كل قسط تذهب للأصل.

## لماذا يعمل الإطفاء ضدك في البداية

المقرضون يحملون الفائدة في المقدمة لسبب بسيط: هم يريدون أن يحصلوا على أجر مقابل المخاطرة التي تحملوها قبل أن تبني حقوق ملكية. إذا تعثرت في السنة الثالثة، فقد جمعوا بالفعل معظم أرباحهم. هذا هو السبب في أن العديد من أصحاب المنازل يشعرون بأنهم ي踩ون الماء في العقد الأول — يدفعون آلاف الدولارات سنوياً لكن رصيد قرضهم بالكاد يتحرك. فهم هذا المنحنى هو الخطوة الأولى لمحاربته.

## استراتيجية الدفعة الإضافية

هنا تصبح الرياضيات مثيرة. إذا أخذت نفس قرض الـ 240,000 دولار وأضفت دفعة إضافية واحدة فقط سنوياً —حوالي 107 دولار شهرياً— فإنك تختصر قرابة أربع سنوات من المدة وتوفر أكثر من 30,000 دولار في الفائدة. السبب أنيق: كل دولار إضافي ترسله بعد قسطك المجدول يذهب مباشرة للأصل، مما يقلل القاعدة التي تُحسب عليها فائدة الشهر التالي. مع الوقت، هذا يخلق تأثيراً مركباً لصالحك.

## كيف تستخدم الحاسبة للتخطيط

أدخل تفاصيل قرضك الفعلية: سعر العقار، الدفع المقدم، السعر، والمدة. جدول الإطفاء يُظهر لك بالضبط كم فائدة مقابل أصل تدفعه في الشهر 1، الشهر 60، والشهر 360. ثم أعد الحساب بمدة أقصر — مثلاً 15 سنة بدلاً من 30. القسط الشهري يقفز بشكل كبير، لكن إجمالي الفائدة ينهار. رؤية الرقمين جنباً إلى جنب تساعدك على تحديد ما إذا كان القسط الأعلى يناسب ميزانيتك أو أن الرهن لـ 30 سنة مع دفعات إضافية هو الحل الأفضل.

## إعادة التمويل: متما تبرر الأرقام ذلك

إذا انخفضت الأسعار بنقطة مئوية كاملة دون سعرك الحالي، فإن إعادة التمويل غالباً تكون منطقية. لكن القرار يعتمد على المدة التي تخطط للبقاء فيها في المنزل. تكاليف الإغلاق عادة ما تكون 2-5% من مبلغ القرض، لذا تحتاج للبقاء في المنزل لفترة كافية لتعويض هذه المصاريف المقدمة. الحاسبة تتيح لك محاكاة السيناريوهين: قرضك الحالي مقابل شروط إعادة التمويل، بما في ذلك كم شهراً يستغرق لتحقيق التعادل.

## تجنب فخ التأمين الخاص

تأمين الرهن العقاري الخاص يبدأ عندما يكون دفعك المقدم أقل من 20%، وعادة يكلف 0.5-1% من مبلغ القرض سنوياً. على قرض بـ 240,000 دولار، ذلك يعني 1,200-2,400 دولار سنوياً — مال يحمي المقرض، ليس أنت. استخدام الحاسبة لمحاكاة دفع مقدم أكبر يُظهر لك بالضبط متى يسقط التأمين بناءً على بلوغ 20% حقوق ملكية، ويساعدك على تقييم ما إذا كان الانتظار لتوفير مزيد من المال مقدماً يستحق التوفير طويل الأمد.

## خاتمة

رياضيات الرهن العقاري ليست بديهية. هيكل الإطفاء يعني أن نفس القسط الشهري يفعل أشياء مختلفة جذرياً في السنة الأولى مقابل السنة العشرين. إدخال أرقامك الفعلية في حاسبة الرهن العقاري يزيل التخمين ويكشف إلى أين يذهب مالك فعلاً — والأهم من ذلك، أين يمكن للتغييرات الصغيرة أن توفر عليك عشرات الآلاف.`
  },
  {
    slug: "gpa-tracking-strategies",
    title: "استراتيجيات تتبع المعدل التراكمي: كيف تبقى فوق حد المنحة الدراسية",
    excerpt: "طرق عملية لمراقبة معدلك التراكمي طوال الفصل الدراسي، وتوقع النتائج قبل الامتحانات النهائية، وإعطاء الأولوية للمواد الأكثر أهمية.",
    date: "2026-08-10",
    readTime: "6 دقائق",
    category: "التعليم",
    content: `## لماذا يهم تتبع المعدل على مستوى الفصل

معظم الطلاب لا يعرفون معدلهم إلا عند نشر الدرجات في نهاية الفصل. حينها يكون الضرر قد وقع — درجة C واحدة في مادة بـ 4 ساعات معتمدة يمكن أن تسحب معدل 3.5 إلى 3.2، مما قد يكلف تجديد منحة. تتبع معدلك طوال الفصل باستخدام الدرجات المتوقعة يمنحك نافذة لتصحيح المسار قبل فوات الأوان. حاسبة المعدل التراكمي تتيح لك إدخال كل مادة بوزن ساعاتها والدرجة الحرفية المتوقعة، ثم رؤية معدلك الفصلي والتراكمي يتحدث فوراً.

## حيلة وزن الساعات التي تغير كل شيء

ليست كل المواد تؤثر على معدلك بالتساوي. مختبر كيمياء بـ 4 ساعات معتمدة يحمل ضعف وزن مادة اختيارية بـ 2 ساعة. إذا كنت تنظم حملاً دراسياً ثقيلاً وتحتاج لتوزيع وقت الدراسة استراتيجياً، فإن الحاسبة تكشف أي المواد تستحق أكبر اهتمام. رفع مادة بـ 3 ساعات من B إلى B+ يرفع معدلك الفصلي بحوالي 0.09 نقطة. فعل الشيء نفسه في ندوة بـ ساعة واحدة يحركه بأقل من 0.03. هذه هي الفرق بين الحفاظ على منحة وخسارتها في فصل صعب.

## التوقع قبل النهائي

أدخل كل موادك بالدرجات التي لديك حالياً، ثم عدّل مادة واحدة في كل مرة لترى ماذا يحدث. إذا كان معدلك التراكمي عند 3.48 والحد الأدنى 3.50، فإن الحاسبة تخبرك بالضبط أي مادة تحتاج للارتقاء بدرجة حرفية لسد الفجوة. أحياناً تكون الإجابة مفاجئة — قد تكون مادة تاريخ بـ 3 ساعات بدلاً من مادة الرياضيات بـ 4 ساعات التي كنت قلقاً منها.

## المعدل التراكمي وساعات التحويل

إذا كنت تخطط للتحويل أو التقديم للدراسات العليا، فإن المعدل التراكمي هو الرقم الذي يهم. أضف مواد الفصول السابقة بجانب موادك الحالية للحصول على إجمالي. ساعات التحويل غالباً تأتي كنجاح/رسوب، مما يعني أنها لا تدخل في حساب المعدل في مؤسستك الجديدة — لكن معدلك القديم يظهر في كشف الدرجات. محاكاة السيناريوهين تساعدك على فهم كيف ستنظر لجان القبول إلى سجلك.

## بناء خطة تعافي

مررت بفصل صعب؟ أدخل الدرجات الفعلية، ثم أضف موادك المخططة للفصل القادم بدرجات مستهدفة. الحاسبة تُظهر لك ما تحتاجه من درجات A و B لرفع معدلك التراكمي فوق هدفك. هذا يحول قلقاً مجرداً إلى خطة ملموسة: أنت تعلم أنك تحتاج درجتي A وB+ في موادك الثلاثة القادمة للعودة للمسار الصحيح.

## خاتمة

إدارة المعدل ليست عن الدراسة بجهد أكبر في كل مكان — بل عن الدراسة استراتيجياً حيث يهم. رياضيات وزن الساعات تعني أن بعض المواد تهم أكثر من غيرها، ومعرفة أيها بالضبط يمكن أن تكون الفرق بين الحفاظ على منحة وخسارتها.`
  },
  {
    slug: "loan-payoff-strategies",
    title: "استراتيجيات سداد القروض: الرياضيات وراء الخروج من الدين أسرع",
    excerpt: "قارن بين طريقتي الانهيار الجليدي والكرة الثلجية، وافهم كيف تقلل الدفعات الإضافية إجمالي الفائدة، وابنِ جدولاً زمنياً ملموساً للسداد.",
    date: "2026-08-05",
    readTime: "8 دقائق",
    category: "التمويل الشخصي",
    content: `## فلسفتان: الانهيار الجليدي مقابل الكرة الثلجية

طريقة الانهيار الجليدي تستهدف القرض الأعلى فائدة أولاً — تحسين رياضي بحت. طريقة الكرة الثلجية تستهدف أصغر رصيد أولاً — علم نفس سلوكي. الانهيار يوفر لك مالاً أكثر، لكن الكرة الثلجية تحافظ على حماسك لأنك ترى الديون تختفي أسرع. حاسبة القروض تتيح لك محاكاة كلتا الطريقتين بأرقامك الفعلية، لترى الفرق بالدولار وتقرر أي استراتيجية تناسب شخصيتك.

## وفورات الفائدة من تقصير المدة

خذ قرضاً شخصياً بـ 20,000 دولار بفائدة 9% لمدة 5 سنوات. القسط الشهري حوالي 415 دولار وإجمالي الفائدة تقريباً 4,900 دولار. قصر المدة إلى 3 سنوات فيقفز القسط إلى 636 دولار، لكن إجمالي الفائدة يهبط إلى حوالي 2,896 دولار. هذا يعني توفير 2,000 دولار مقابل قسط شهري أعلى بـ 221 دولار. إذا كان ميزانيتك يستطيع استيعاب الزيادة، فإن العائد على هذا المال الإضافي مضمون فعلياً — لا يوجد استثمار يتفوق بشكل موثوق على عائد 9% بدون مخاطرة.

## قوة الدفعات نصف الشهرية

بدلاً من الدفع مرة شهرياً، ادفع نصف قسطك الشهري كل أسبوعين. لأن هناك 52 أسبوعاً في السنة، فإنك تنتهي بعمل 26 دفعة نصفية — أي ما يعادل 13 دفعة كاملة بدلاً من 12. على قرض لـ 5 سنوات، هذا وحده يمكن أن يختصر عدة أشهر من المدة ويوفر مئات الدولارات في الفائدة. الحاسبة لا تحاكي الجداول نصف الشهرية مباشرة، لكن يمكنك محاكاة التأثير بإدخال مدة أقصر ومقارنة إجمالي الفائدة.

## متى تكون إعادة التمويل منطقية

إذا كان نقاط ائتمانك قد تحسنت منذ حصولك على القرض، فقد تتأهل لسعر أقل. شغّل قرضك الحالي عبر الحاسبة، ثم شغّله مرة أخرى بالسعر الجديد بنفس المدة المتبقية. الفرق في إجمالي الفائدة يخبرك ما إذا كانت رسوم إعادة التمويل — عادة 1-5% من مبلغ القرض — تستحق الدفع. إذا كنت في السنة الثالثة من قرض لـ 5 سنوات، فإن نافذة التوفير ضيقة، لذا الرياضيات تحتاج لتبرير التكلفة المقدمة بوضوح.

## محاكاة الدفعات المقطوعة

حصلت على استرداد ضريبي أو مكافأة نهاية السنة؟ إدخال دفعة مقطوعة للأصل في جدول الإطفاء يُظهر بالضبط كم شهراً تزيله من المدة وكم فائدة توفرها. دفعة مقطوعة بـ 2,000 دولار على رصيد 15,000 دولار بفائدة 8% و3 سنوات متبقية يمكن أن تختصر المدة بحوالي 4 أشهر وتوفر أكثر من 200 دولار في الفائدة. ليست تغييراً للحياة، لكن كل دولار يوفر على الفائدة هو دولار مكتسب بدون مخاطرة.

## تجنب فخ الحد الأدنى للدفع

الحد الأدنى لدفعة بطاقة الائتمان مصمم لإبقائك في الدين لعقود. رصيد 5,000 دولار بفائدة 18% مع حد أدنى للدفع 2% يستغرق أكثر من 30 سنة لسداده ويكلف أكثر من 8,000 دولار في الفائدة. استخدم حاسبة القروض برصيد بطاقتك وقسط شهري ثابت واقعي — مثلاً 200 دولار — لرؤية الجدول الزمني الفعلي للسداد. التباين بين الحد الأدنى للدفع وقسط ثابت هو غالباً صرخة استيقاظ يحتاجها الناس.

## خاتمة

سداد الدين مشكلة رياضية متنكرة كمشكلة إرادة. بمجرد أن تشغل أرقامك الفعلية عبر الحاسبة، يصبح المسار الأمثل واضحاً. سواء اخترت الانهيار الجليدي لأقصى توفير أو الكرة الثلجية للزخم النفسي، المفتاح هو وجود خطة ملموسة بتاريخ نهاية محدد.`
  },
  {
    slug: "macro-nutrition-guide",
    title: "دليل التغذية الكلية: موازنة البروتين والكربوهيدرات والدهون لأهدافك",
    excerpt: "كيف تحول هدفك اليومي من السعرات إلى كميات محددة بالغرام من كل عنصر غذائي، ولماذا التقسيمات الافتراضية ليست مناسبة للجميع.",
    date: "2026-07-28",
    readTime: "7 دقائق",
    category: "الصحة واللياقة",
    content: `## من السعرات إلى الغرامات: خطوة التحويل

معرفة هدفك اليومي من السعرات هي نصف المعركة فقط. النصف الآخر هو تقسيم تلك السعرات إلى بروتين وكربوهيدرات ودهون — العناصر الغذائية الثلاثة التي يحتاجها جسمك بكميات محددة. البروتين والكربوهيدرات يحتوي كل منهما على 4 سعرات لكل غرام، بينما الدهون تحتوي على 9 سعرات لكل غرام. لذا إذا كان هدفك 2,200 سعرة بتقسيم 30/40/30، فهذا يعني 660 سعرة من البروتين (165 غرام)، 880 من الكربوهيدرات (220 غرام)، و660 من الدهون (73 غرام). حاسبة السعرات تتولى هذا التحويل تلقائياً بمجرد إدخال إحصائياتك وهدفك.

## لماذا البروتين هو العنصر المرتكز

البروتين يفعل أكثر من بناء العضلات — إنه أكثر العناصر الغذائية إشباعاً، مما يعني أنه يبقيك ممتلئاً لفترة أطول لكل سعرة مستهلكة. تظهر الدراسات باستمرار أن الأنظمة الغذائية الأعلى بروتيناً تحسن الالتزام خلال فقدان الوزن لأن الجوع هو السبب الرئيسي لتخلي الناس عن الحميات. للأفراد النشطين، 1.6-2.2 غرام بروتين لكل كجم من وزن الجسم هو النطاق المستند إلى الأدلة. شخص يزن 75 كجم ويتدرب بانتظام يجب أن يستهدف 120-165 غرام يومياً. إذا أظهر مخرج الحاسبة أقل من ذلك، ارفع تقسيم البروتين.

## الكربوهيدرات: وقود وليست العدو

الأنظمة منخفضة الكربوهيدرات أعطت الكربوهيدرات سمعة سيئة لا تستحقها. الكربوهيدرات هي مصدر الوقود المفضل للتمارين عالية الكثافة والوقود الوحيد الذي يستخدمه عقلك بكفاءة. المشكلة ليست في الكربوهيدرات نفسها بل في النوع — الحبوب الكاملة والفواكه والخضروات مقابل السكريات المكررة والدقيق المعالج. للأشخاص النشطين، 40-50% من السعرات من الكربوهيدرات يدعم أداء التدريب. الأفراد الخاملون يمكنهم العمل بشكل جيد عند 30-35% دون مشاكل. مستوى نشاطك، الذي تأخذه الحاسبة في الاعتبار عبر مضاعف TDEE، يجب أن يقود هذا القرار.

## الدهون: العنصر الأساسي المُساء فهمه

الدهون الغذائية غير قابلة للتفاوض. جسمك يستخدمها لإنتاج الهرمونات وامتصاص الفيتامينات الذائبة في الدهون والحفاظ على أغشية الخلايا. النزول دون 20% من السعرات من الدهون يمكن أن يعطل إنتاج الهرمونات، خاصة عند النساء. الافتراضي 30% في الحاسبة هو وسط آمن لمعظم الناس. أولئك على بروتوكولات أعلى دهوناً وأقل كربوهيدرات يمكنهم رفع الدهون إلى 40% من السعرات، لكن يجب أن يضمنوا بقاء البروتين عند حده الأدنى أولاً.

## تعديل التقسيمات لأهداف محددة

لفقدان الدهون، أعطِ الأولوية للبروتين عند 35-40% للحفاظ على كتلة العضلات خلال العجز، ابقِ الدهون عند 25-30%، ودع الكربوهيدرات تملأ الباقي. لاكتساب العضلات، حوّل الكربوهيدرات إلى 45-50% لوقود التدريب والتعافي، ابقِ البروتين عند 25-30%، والدهون عند 20-25%. للصيانة، التقسيم الافتراضي 30/40/30 يعمل بشكل جيد لمعظم الأشخاص النشطين باعتدال. الحاسبة تعطيك خط الأساس — من هناك، اضبط بناءً على كيفية استجابة جسمك على مدى 2-3 أسابيع.

## التتبع دون هوس

لا تحتاج إلى ميزان طعام وجدول بيانات لإصابة عناصرك الغذائية ضمن 10%. قراءة ملصقات التغذية وتقدير أحجام الحصص يوصلك لقرب كافٍ لمعظم الأهداف. مخرج حاسبة السعرات يعطيك أهدافاً يومية؛ اقسم على عدد وجباتك المعتاد للحصول على أهداف لكل وجبة. يوم بـ 2,200 سعرة عبر أربع وجبات يعني تقريباً 550 سعرة، 40 غرام بروتين، 55 غرام كربوهيدرات، و18 غرام دهون لكل وجبة — أرقام يمكنك تقديرها بالعين مع الممارسة.

## خاتمة

التغذية الكلية ليست عن الدقة الصارمة — بل عن وجود إطار يطابق أهدافك باختياراتك الغذائية. حاسبة السعرات تقوم بالعمل الشاق لترجمة إحصائيات جسمك ومستوى نشاطك إلى أهداف يومية محددة بالغرام. من هناك، التنفيذ المستمر يهم أكثر بكثير من الدقة المثالية.`
  },
  {
    slug: "home-renovation-math",
    title: "رياضيات تجديد المنزل: حساب المواد والتكاليف بدقة",
    excerpt: "كيف تستخدم حسابات الهندسة لتقدير المواد للأرضيات والطلاء والبلاط وتنسيق الحدائق — وتتجنب الخطأ المكلف لو缺乏 الطلب.",
    date: "2026-07-20",
    readTime: "6 دقائق",
    category: "الأعمال اليدوية والتجديد",
    content: `## قاعدة الـ 10% التي تنقذ ميزانيات التجديد

كل مشروع تجديد يبدأ بحساب مساحة السطح، وكل مقاول ذو خبرة يضيف 10% على النتيجة قبل طلب المواد. تلك الوسادة تغطي القصص والكسر ومطابقة الأنماط والخطأ الحتمي. غرفة معيشة قياسها 5.2 م × 4.1 م تعطي 21.32 م² — لكنك تطلب لـ 23.45 م². حاسبة المساحة تعطيك الرقم الأساسي الدقيق فوراً، والضرب في 1.10 يستغرق ثواني. تخطَّ هذه الخطوة وستقوم برحلة ثانية لمتجر الأدوات في منتصف المشروع، غالباً دفعاً رسوم توصيل مرتين.

## الأرضيات: مستطيلات وعوامل الهدر

معظم الغرف مستطيلة، مما يجعل الرياضيات مباشرة: الطول × العرض = المساحة. لكن الغرف نادراً ما تكون بزوايا مربعة تمامة، والخزائن والمحارم والأبواب تعقد التخطيط. قسّم الغرفة إلى مستطيلات أصغر، احسب كل واحد على حدة، واجمعها. للغرف على شكل L، قسّم إلى مستطيلين عند الزاوية الداخلية. للأرضيات ذات النمط الاتجاهي (مثل ألواح الخشب)، ارفع عامل الهدر إلى 15% لأن القصاصات من صف واحد نادراً ما تناسب الصف التالي.

## الطلاء: المساحة ÷ معدل التغطية

لتر قياسي من طلاء الداخل يغطي تقريباً 10 م² لكل طبقة. جدار بعرض 4 م وارتفاع 2.7 م مساحته 10.8 م² — لتر واحد يغطيه بطبقة واحدة. لكن معظم الجدران تحتاج طبقتين، لذا خطط لـ 2.2 لتر لكل 10 م² من سطح الجدار. لا تنسَ طرح الأبواب والنوافذ: باب قياسي حوالي 1.9 م² ونافذة حوالي 1.5 م². احسب المساحة الإجمالية للجدار، اطرح الفتحات، ثم اقسم على معدل التغطية واضرب في عدد الطبقات.

## البلاط: عندما تلتقي الدوائر والمستطيلات

أرضيات الحمامات غالباً تجمع مساحات أرضية مستطيلة مع عناصر منحنية أو مائلة. احسب الأرضية الرئيسية كمستطيل، ثم أضف أو اطرح المساحات الدائرية لعناصر مثل مصرف دائري أو قاعدة دش منحنية. لتبليط الجدران، قس كل جدار على حدة — لا تحاول دمجها في حساب واحد. حمام 2 م × 2.5 م بسقف 2.4 م له أربعة جدران بإجمالي تقريباً 21.6 م²، ناقص الباب (1.9 م²) وأي نافذة. البلاط يُباع بالصندوق، عادة يغطي 1-1.5 م² لكل صندوق، لذا قرّب إلى صناديق كاملة بعد إضافة عامل هدر 10%.

## تنسيق الحدائق: أشكال غير منتظمة ببساطة

أحواض الحديقة نادراً ما تكون مستطيلات مثالية. لحوض مثلث، قس القاعدة والارتفاع ودع الحاسبة تقوم بالعمل: نصف القاعدة × الارتفاع. لعشب دائري، قس القطر عبر أوسع نقطة، صُفِّه للحصول على نصف القطر، واحسب المساحة. النشارة والتربة تُباع بالمتر المكعب، لذا بمجرد أن لديك المساحة بالمتر المربع، اضرب في العمق المطلوب (عادة 0.05-0.1 م للنشارة) للحصول على الحجم.

## خاتمة

رياضيات التجديد ليست معقدة، لكنها لا ترحم. خطأ قياس بـ 20 سم على جدار 5 متر يترجم إلى فرق مساحة 4% — يكفي ليجعلك تنفد من البلاط أو الطلاء. حاسبة المساحة والهندسة تُلغي أخطاء الحساب so يمكنك التركيز على إصابة القياسات. قس مرتين، احسب مرة، وأضف دائماً وسادة الـ 10% تلك.`
  },
  {
    slug: "navigating-the-complexities-of-credit-scores",
    title: "مصفوفة الائتمان: تفكيك مخطط قوة الاقتراض الحديثة",
    excerpt: "فحص تفصيلي لكيفية عمل درجات الائتمان، وما العوامل التي تشكلها، ولماذا الحفاظ على ائتمان قوي يهم للمرونة المالية طويلة الأمد.",
    date: "2026-07-15",
    readTime: "7 دقائق",
    category: "التمويل الشخصي",
    content: `## فهم بنية درجة الائتمان

درجة الائتمان ليست رقماً ثابتاً؛ بل تعمل كبصمة مالية ديناميكية تؤثر على إمكانية الوصول طويل الأمد للموارد. تقيّم المؤسسات المالية أنماط سلوكك التاريخية للتنبؤ بمتغيرات المخاطرة على تمويل العقارات. الحفاظ على جداول دفع ممتازة وإدارة نسب الاستخدام بشكل فعال يحمي خيارات اقتراضك الشخصية. عندما يسحب المقرض تقريرك، هم لا ينظرون فقط إلى رقم — بل يقرؤون رواية عن كيفية تعاملك مع الالتزامات مع الوقت.

## الأعمدة الخمسة لتقييم الائتمان

معظم نماذج التقييم تقسم ملفك إلى خمس فئات مرجحة. تاريخ الدفع يحمل الوزن الأثقل بحوالي 35%، لأن دفعة فائتة واحدة يمكن أن تبقى في تقريرك لسبع سنوات. استخدام الائتمان — نسبة ما تدين به إلى حدودك المتاحة — يمثل حوالي 30%. إبقاء تلك النسبة تحت 30% يشير إلى الانضباط. الـ 35% المتبقية تتوزع عبر طول تاريخ الائتمان، مزيج الائتمان، واستفسارات الائتمان الجديدة، كل منها يساهم بشريحة أصغر لكن ذات معنى.

## مفاهيم خاطئة شائعة تكلف المقترضين

كثير من الناس يفترضون أن إغلاق الحسابات القديمة يساعد درجتهم. العكس صحيح: إغلاق بطاقة طويلة الأمد يقصر متوسط عمر حسابك ويقلل إجمالي ائتمانك المتاح، كلاهما يمكن أن يخدش درجتك. خطأ آخر متكرر هو حمل رصيد لـ "بناء الائتمان أسرع". لا توجد فائدة تقييمية لدفع الفائدة — كشوف الحسابات المدفوعة بالكامل كل شهر تبني الائتمان بشكل فعال بنفس القدر مع توفير مالك.

## خطوات عملية لتقوية ملفك

ابدأ بسحب تقاريرك المجانية من المكاتب الثلاثة سنوياً وطعن في أي عدم دقة. اضبط الدفعات التلقائية لـ الحد الأدنى على الأقل لكل حساب لإلغاء الفوات العرضية. إذا كان استخدامك مرتفعاً، اطلب زيادات حد الائتمان أو وزع الأرصدة عبر بطاقات متعددة لخفض النسب الفردية. تجنب التقدم لائتمان جديد في الأشهر الستة قبل طلب قرض كبير، لأن كل استفسار صعب يخفض درجتك مؤقتاً ببضع نقاط.

## خاتمة

درجة ائتمانك مقياس حي يستجيب لسلوكك في الوقت الفعلي. فهم الميكانيكا خلفها يحولها من حكم غامض إلى أداة يمكنك تشكيلها بنشاط. العادات المتسقة والمتعمدة — الدفع في الوقت، إبقاء الاستخدام منخفضاً، وترك الحسابات تتقدم في العمر — تنتج ملفاً يفتح أبواباً بدلاً من إغلاقها.`
  },
  {
    slug: "tax-efficiency-strategies-for-beginners",
    title: "الاحتفاظ بالثروة: أطر استراتيجية لتحسين الأصول المشروع",
    excerpt: "كيف تساعد الحسابات المواتية ضريبياً واستراتيجيات التوقيت الكاسب العاديين على الاحتفاظ بأكثر مما يكسبون دون مخالفة اللوائح.",
    date: "2026-07-10",
    readTime: "8 دقائق",
    category: "التمويل الشخصي",
    content: `## الفرق بين التهرب الضريبي والكفاءة الضريبية

توليد دخل قوي هو نصف المعركة فقط؛ إدارة الالتزامات المالية اللاحقة تحدد الحفاظ الحقيقي على رأس المال. تطوير نماذج كفئة ضريبياً يتيح للكاسب العاديين إعادة توجيه الأموال نحو أدوات استثمار مركبة بشكل نظيف. استخدام الحسابات المسجلة يحمي عوائد الاستثمار المبكرة من الاحتكاك المركب الفوري مع الوقت. الكفاءة الضريبية تعني استخدام الهياكل المتاحة قانونياً لتقليل ما تدين به — مفهوم مختلف اختلافاً جوهرياً عن التهرب، الذي يتضمن إخفاء الدخل أو تحريف الأرقام.

## الحسابات المسجلة: خط دفاعك الأول

حسابات التقاعد مثل 401(k) وIRA في الولايات المتحدة، أو RRSP وTFSA في كندا، تقدم مزايا مميزة. حسابات التقاعد التقليدية تقلل دخلك الخاضع للضريبة في سنة المساهمة، مما يخفض فاتورتك الفورية. حسابات Roth تقبل دولارات بعد الضرائب لكنها تسمح لكل النمو المستقبلي بالسحب معفى من الضريبة. القرار بينها يعتمد على ما إذا كنت تتوقع أن شريحتك الضريبية الحالية ستكون أعلى أم أقل من شريحة تقاعدك.

## موضع الأصول: وضع الاستثمارات حيث تنتمي

ليس كل الاستثمارات تنتمي في نفس نوع الحساب. السندات وصناديق REIT تنتج دخلاً عادياً يُفرض عليه بمعدلات أعلى، مما يجعلها مرشحين مثاليين للحسابات المؤجلة ضريبياً. صناديق المؤشرات والأسهم ذات الأرباح المؤهلة تتلقى بالفعل معاملة ضريبية مواتية، لذا تناسب أفضل في الحسابات الخاضعة للضريبة. هذه الاستراتيجية، المسماة موضع الأصول، يمكن أن تضيف 0.25-0.75% إلى عائدك السنوي بعد الضريبة دون تغيير استثماراتك الأساسية.

## حصاد الخسائر الضريبية كممارسة مستمرة

عندما ينخفض استثمار دون سعر شرائك، فإن بيعه يحقق خسارة يمكن أن تعوض المكاسب في مكان آخر في محفظتك. يمكنك إعادة شراء صندوق مشابه (لكن غير مطابق) فوراً للحفاظ على تعرضك للسوق مع التقاط الفائدة الضريبي. هذه الممارسة، المسماة حصاد الخسائر الضريبية، تكون أكثر قيمة في السنوات المتقلبة عندما تنخفض بعض الحيازات بينما ترتفع أخرى. على أفق استثمار بـ 20 سنة، الحصاد المنهجي يمكن أن يوفر آلاف الدولارات في الضرائب.

## خاتمة

الكفاءة الضريبية ليست قراراً لمرة واحدة بل انضباطاً مستمراً. الأدوات المتاحة — حسابات التقاعد، موضع الأصول، حصاد الخسائر — كل منها يساهم بشكل تدريجي. مجتمعة، تتراكم إلى فرق ذي معنى بين عوائدك الإجمالية والصافية. استشر مستشاراً ضريبياً مؤهلاً لتكييف هذه الاستراتيجيات مع وضعك المحدد، لكن فهم الأساسيات يضعك في控制 المحادثة.`
  },
  {
    slug: "the-hidden-risks-of-payday-loans",
    title: "فخ السيولة: تقييم التكاليف الفلكية للنقد المتقدم قصير الأجل",
    excerpt: "نظرة قريبة على ميكانيكا التركيب وراء قروض يوم الدفع ولماذا غالباً تخلق دورات دين أعمق بدلاً من تخفيفها.",
    date: "2026-07-05",
    readTime: "6 دقائق",
    category: "التمول الشخصي",
    content: `## ميكانيكا الإقراض قصير الأجل

عندما تصل نقص النقد، تبدو مركبات رأس المال سريعة الوصول كهياكل إغاثة مريحة. لكن هذه الآليات تخفي معدلات مركبة تتجاوز معايير السوق القياسية. الوقوع في دورات تجديد ائتمان محلية يمكن أن يستهلك بسرعة خطوط الدخل المتاح الشهرية، مما يتطلب استراتيجيات دمج منهجية للهروب. قرض يوم دفع نموذجي يفرض رسماً بـ 15-30 دولار لكل 100 دولار اقترضت لفترة أسبوعين. مترجماً إلى نسبة مئوية سنوية، ذلك الرقم يتراوح من 300% إلى 780%.

## لماذا تخلق التجديدات حلزوناً نازلاً

الخطر الهيكلي يكمن في ما يحدث عندما تنتهي مدة الأسبوعين. معظم المقترضين لا يستطيعون سداد المبلغ الكامل بالإضافة إلى الرسوم من راتب واحد، لذا يجددون القرض — يدفعون الرسم فقط ويمددون الأصل. كل تجديد يضيف رسماً آخر دون تقليل الرصيد الأصلي. بعد ستة تجديدات على قرض بـ 400 دولار، يمكن أن تتجاوز الرسوم المتراكمة 360 دولار، مما يعني أنك دفعت تقريباً المبلغ الأصلي في الرسوم فقط وما زلت مديناً بالأصل الكامل.

## العدوى المالية الأوسع

الاعتماد على يوم الدفع نادراً ما يبقى معزولاً. المقترضون الذين يعتمدون على هذه المنتجات غالباً ينظمون قروضاً متعددة في وقت واحد، كل واحد بجدول رسوم خاص به. النزيف النقدي الناتج يجبر على تخفيضات في الأساسيات مثل البقالة والمرافق، مما يخلق العجز الذي يقود القرض التالي. الخروج من هذا النمط يتطلب إما قرض دمج بسعر معقول أو خطة سداد منظمة تتفاوض عليها مباشرة مع الدائنين.

## بدائل تستحق الاستكشاف

قروض بديلة ليوم الدفع من اتحادات الائتمان (PALs) تحد الأسعار عند 28% APR وتقدم شروط سداد أطول. برامج التقديم النقدي من صاحب العمل توفر الوصول للأجور المكتسبة دون فائدة. التفاوض على خطط دفع مع مزودي المرافق أو العيادات الطبية غالباً يشتري وقتاً دون اقتراض أصلاً. صندوق طوارئ صغير حتى بـ 500-1,000 دولار يلغي الحاجة للاقتراض قصير الأجل في معظم السيناريوهات.

## خاتمة

راحة إقراض يوم الدفع تخفي هيكل تكلفة معاقب مصمم لاستخراج رسوم متكررة من المقترضين المضطهدين نقدياً. فهم الرياضيات وراء هذه المنتجات — APR الفعلي، ميكانيكا التجديد، حمل الرسوم التراكمي — هو الخطوة الأولى لتجنبها. إذا كنت عالقاً بالفعل في الدورة، أعطِ الأولوية للدمج واطلب استشارة ائتمانية غير ربحية لإعادة بناء إطار تدفق نقدي مستدام.`
  },
  {
    slug: "diversification-vs-market-timing",
    title: "المحفظة المتوازنة: لماذا تتفوق توزيع الأصول على التخمين المضارب للسوق",
    excerpt: "مقارنة تحليلية بين التنويع وتوقيت السوق، تُظهر لماذا توزيع الأصول ينتج نتائج طويلة الأمد أكثر موثوقية.",
    date: "2026-06-28",
    readTime: "7 دقائق",
    category: "التمويل الشخصي",
    content: `## إغراء ووههم توقيت السوق

محاولة توقيت تقلبات السوق نهج شديد عدم الكفاءة لبناء محافظ رأس مال متعددة الأجيال. الاستقرار الاقتصادي الحقيقي يرتكز على تنويع استراتيجي سليم عبر قطاعات صناعية وجغرافية غير مرتبطة بالكامل. إطار مخصص جيد يقلل التصحيحات النظامية، ضامناً نمو رأس مال ثابت طويل الأمد. إغراء توقيت الأسواق مفهوم: لا أحد يريد مشاهدة محفظته تنخفض 20% في تصحيح. لكن الدراسات تُظهر باستمرار أن تفويت أفضل عشسة أيام سوق فقط على مدى 20 سنة يمكن أن يقطع عوائدك الإجمالية إلى النصف تقريباً.

## ما يحققه التنويع فعلياً

التنويع ليس عن امتلاك أسهم كثيرة — بل عن امتلاك أصول لا تتحرك في تخالف. محفظة مقسمة بين الأسهم المحلية والأسواق الدولية والسندات والعقارات تصمد أفضل خلال الانعطافات القطاعية لأن المكونات غير المرتبطة تمتص أنواعاً مختلفة من الصدمات. عندما انخفضت أسهم التكنولوجيا 30% في 2022، المحافظ الثقيلة بالسندات عانت انعطافات أخف بكثير. الرياضيات بسيطة: عندما تكون المكونات غير مرتبطة بشكل كامل، تقلب المحفظة الإجمالي ينخفض دون تقليل العوائد المتوقعة بالضرورة.

## الأدلة على أداء التوقيت

بحث من مؤسسات مالية كبرى يُظهر بشكل متكرر أن مديري الصناديق المحترفين يفشلون في التغلب على استراتيجيات المؤشر البسيطة على آفاق متعددة السنوات. إذا لم يستطع المحللون بدوام كامل مع فرق باحثين توقيت الدخول والخروج بشكل موثوق، فإن المستثمرين الأفراد يواجهون احتمالات أكثر صعوبة. دراسة بواسطة Dalbar وجدت أن مستثمري صناديق الأسهم العاديين كسبوا تقريباً 6% سنوياً على مدى 20 سنة بينما عاد S&P 500 بحوالي 10% — الفجوة تعزى بالكامل تقريباً إلى الدخول والخروج ضعيف التوقيت مدفوعاً بردود الفعل العاطفية.

## بناء توزيع مرن

إطار عملي: ابدأ بتقسيم أسهم-سندات يطابق أفقك الزمني وتسامحك مع المخاطرة. شخص عمره 30 سنة يدخر للتقاعد قد يحمل 80% أسهم و20% سندات. ضمن الأسهم، قسم بين المحلي والدولي بنسبة 60-40 تقريباً. أضف ذراع عقارات أو سلع بـ 5-10% لتنويع إضافي. أعد الموازنة سنوياً لإعادة التوزيعات للهدف، مما يجبرك على البيع مرتفعاً والشراء منخفضاً تلقائياً.

## خاتمة

الجدال بين التوقيت والتنويع تمت تسويته منذ زمن طويل بالبيانات. التوزيع، لا التنبؤ، يقود النتائج طويلة الأمد. بناء محفظة متنوعة والحفاظ عليها عبر دورات السوق — مع إعادة موازنة دورية — ليست جذابة ولا مثيرة. لكنها تعمل، ولا تتطلب منك التنبؤ بما لا يمكن التنبؤ به.`
  },
  {
    slug: "the-role-of-crypto-in-modern-banking",
    title: "اللامركزية الرقمية: كيف تشكل بروتوكولات التشفير إدارة الأصول الحديثة",
    excerpt: "نظرة مبنية على أساس لكيفية إعادة تشكيل بنية البلوكتشين لأنظمة البنوك، وماذا يجب أن يفهم المستثمرون قبل التخصيص.",
    date: "2026-06-20",
    readTime: "8 دقائق",
    category: "التمويل الشخصي",
    content: `## التحول الهيكلي في البنية المالية

قطاع البنوك يمر بتطور هيكلي عميق مدفوع بسجلات البرمجيات اللامركزية وعقود الشبكة الذكية. بينما يجعل التقلب النظامي العالي التخصيص المباشر مضاربياً، فإن فهم آليات المعاملات الأساسية يصبح أساسياً. حماية الأصول المنتجة تدمج بشكل متزايد إعدادات الأمان التقليدية مع هياكل التشفير الحديثة. البنوك التي خدمت يوماً كمقاصات مركزية تواجه الآن منافسة من بروتوكولات تسوية المعاملات دون وسطاء، مما يقلل التكلفة ووقت التسوية.

## ما يحله البلوكتشين فعلياً

في جوهره، البلوكتشين سجل موزع يسجل المعاملات بطريقة شفافة وثابتة وقابلة للتحقق دون طرف ثالث موثوق. هذا يحل مشكلة حقيقية: المدفوعات العابرة للحدود التي تستغرق تقليدياً 3-5 أيام عمل وتشمل بنوك مراسلين متعددين يمكن أن تسوى في دقائق. العقود الذكية — كود ذاتي التنفيذ على السلسلة — تلائم اتفاقات مالية معقدة مثل تحرير الضمان وإدارة الضمانات دون الحاجة لوسطاء قانونيين.

## فصل البنية التحتية عن المضاربة

التكنولوجيا الكامنة وراء أصول التشفير والرموز المضاربة المتداولة في البورصات ليست نفس الشيء. بنك يمكنه استخدام تقنية السجل الموزع للتسوية الداخلية دون لمس مستثمر التجزئة لعملة مشفرة. العملات الرقمية للبنوك المركزية (CBDCs) تمثل هذا النهج المركز على البنية التحتية أولاً: تستخدم تكنولوجيا مستوحاة من البلوكتشين مع الحفاظ على تحكم نقدي مركزي. فهم هذا التمييز يمنع الخلط بين تحول بنية تحتية مشروع وهوس مضارب.

## اعتبارات عملية للمستثمرين الفضوليين

إذا اخترت تخصيص نسبة صغيرة من محفظتك لأصول التشفير، تعامل معها كموضع أقمار صناعي عالي المخاطرة — عادة 1-5% من إجمالي الأصول القابلة للاستثمار. استخدم بورصات منظمة، فعّل المصادقة الثنائية، وفكر في محافظ الأجهزة للحيازات الأكبر. لا تستثمر أبداً مالاً لا تستطيع تحمل خسارته بالكامل. تتبع أساس تكاليفك بعناية، لأن المعاملة الضريبية لمعاملات التشفير معقدة وتختلف حسب الاختصاص القضائي.

## خاتمة

بروتوكولات التشفير ليست بدعة عابرة — بل تمثل تحسناً حقيقياً في البنية التحتية لحالات استخدام مالية معينة. لكن قيمة البنية التحتية لا تترجم تلقائياً إلى قيمة الرموز، والطبقة المضاربية تبقى متقلبة وضعيفة التنظيم. تعامل مع الفضاء بفضول وحذر بقدر متساوٍ. التكنولوجيا ستنضج بغض النظر عما إذا كانت الرموز الفردية ستبقى.`
  },
  {
    slug: "the-myth-of-spot-reduction",
    title: "حقائق بيولوجية: لماذا فقد الدهون الموجه استحالة فسيولوجية",
    excerpt: "التفسير العلمي لماذا تمرين البطن لا يحرق دهون البطن، وما الذي يقود فقدان الدهون في مناطق محددة فعلياً.",
    date: "2026-06-15",
    readTime: "6 دقائق",
    category: "الصحة واللياقة",
    content: `## أسطورة فقد الدهون الموجه المستمرة

سوق اللياقة يُغمر باستمرار بتصاميم روتينية موعودة بفقد دهون فوري في مناطق جسم معزولة. الأنظمة البيولوجية تستنزف الاحتياطيات الأيضية عالمياً، متحددة بالكامل بأطر جينية نظامية وعجز سعرات. التركيز على تقدم المركبات ومستوى النشاط اليومي الإجمالي يضمن تكيفاً هيكلياً مستداماً. فكرة أن أداء تمارين البطن يحرق دهون البطن تبدو بديهية — لكنها تناقض كل ما نعرفه عن فسيولوجيا الإنسان.

## كيف يعمل تحريك الدهون فعلياً

الدهون مخزنة في خلايا تسمى الخلايا الدهنية كثلاثي الغليسريد. عندما يحتاج جسمك للطاقة، يطلق هرمونات مثل الأدرينالين ونورأدرينالين تشير للخلايا الدهنية لتكسير ثلاثي الغليسريد إلى أحماض دهنية حرة. هذه العملية تحدث شاملة — الهرمونات تنتشر عبر دمك وتؤثر على الخلايا الدهنية في جميع أنحاء جسمك. لا يمكنك توجيه الإشارة لمنطقة محددة أكثر مما يمكنك توجيه العرق ليأتي من جبهتك فقط.

## ما تُظهره الأبحاث عن دراسات فقد الدهون الموجه

دراسات مضبوطة متعددة اختبرت فقد الدهون الموجه مباشرة. في تجربة تمثيلية، أدى المشاركون تدريباً بطنياً موجهاً لستة أسابيع. قياسات الموجات فوق الصوتية أظهرت لا فرق جوهري في دهون البطن مقارنة بمجموعة تحكم. دراسة أخرى جعلت المشاركين يؤدون تدريباً بساق واحدة ووجدت لا فرق في فقد الدهون بين الساق المدربة وغير المدربة. الأدلة واضحة ومتسقة: التمرين الموضعي لا ينتج فقد دهون موضعي.

## الجينات تحدد من أين تغادر الدهون أولاً

حيث يخزن جسمك ويطلق الدهون تحكمه الجينات والهرمونات. بعض الناس يفقدون دهون الوجه أولاً؛ آخرون يلاحظون تغييرات في ذراعيهم أو ساقيهم قبل وسطهم. النساء يميلن للاحتفاظ بدهون الورك والفخذ بسبب تأثير الإستروجين، بينما الرجال غالباً يراكمون دهوناً حشوية حول البطن بسبب انخفاض التستوستيرون مع العمر. يمكنك التأثير على معدل الفقد الإجمالي عبر الحمية والتمرين، لكن لا يمكنك اختيار التسلسل.

## ما يعمل فعلياً لتعريف العضلات المرئي

إذا كان هدفك تعريفاً بطنياً مرئياً، فالمسار بسيط لكن ليس سهلاً: حافظ على عجز سعرات عبر مزيج من تقليل المدخول وزيادة النشاط. أعطِ الأولوية للتمارين المركبة مثل القرفصاء والرفعة والضغط التي تشغل مجموعات عضلية كبيرة وتحرق سعرات أكثر من تمارين العزل. درّب قلبك للقوة والثبات، لكن افهم أن البطن ستصبح مرئية فقط عندما ينخفض دهون الجسم الإجمالي إلى حوالي 10-12% للرجال و16-19% للنساء.

## خاتمة

فقد الدهون الموجه أحد أكثر الأساطير عناداً في اللياقة لأن البديل — فقد دهون كامل الجسم بصبر — أقل تسويقاً. لا مكمل أو جهاز أو تسلسل تمرين يمكنه تجاوز عملية تحريك الدهون الشاملة لجسمك. تقبّل البيولوجيا، اعتمد العجز السعرات، ودع جيناتك تحدد الترتيب الذي يكشف به جسمك عن شكله.`
  },
  {
    slug: "understanding-glycemic-index-variations",
    title: "ميكانيكا سكر الدم: كيف تملي الكربوهيدرات الغذائية الأداء المعرفي اليومي",
    excerpt: "دليل عملي للمؤشر الجلايسيمي، كيف تؤثر الكربوهيدرات المختلفة على مستويات الطاقة، ولماذا إقران الأطعمة يهم أكثر من تجنبها.",
    date: "2026-06-10",
    readTime: "7 دقائق",
    category: "الصحة واللياقة",
    content: `## شرح المؤشر الجلايسيمي

ارتفاع وانخفاض الطاقة الذي تختبره خلال روتين العمل الكثيف مرتبط بشدة باختياراتك الغذائية اليومية. المقياس الجلايسيمي يصنف الطعام بناءً على سرعة تحويله إلى جلوكوز أيضي. موازنة الكربوهيدرات السريعة بمصادر الألياف الغنية يثبت إنتاج الطاقة، محسناً التركيز المهني عبر أيام مطلوبة. المؤشر الجلايسيمي (GI) يرتب الكربوهيدرات من 0 إلى 100 بناءً على سرعة رفعها لسكر الدم مقارنة بالجلوكوز النقي.

## أطعمة GI العالية ودورة الانهيار

الأطعمة بـ GI فوق 70 — الأرز الأبيض والخبز الأبيض ومعظم حبوب الإفطار والبطاطس — تهضم بسرعة وتفرغ الجلوكوز في مجرى الدم خلال 20-30 دقيقة. بنكرياسك يستجيب باندفاع أنسولين لانتقال ذلك الجلوكوز للخلايا. النتيجة ارتفاع سريع في الطاقة يتبعه انخفاض سريع بنفس القدر حيث يزيل الأنسولين السكر بكفاءة عالية جداً، تاركاً إياك بطيئاً وجائعاً مرة أخرى خلال 90 دقيقة. هذه الدورة تقود انخفاض طاقة بعد الظهر الذي يجعل الناس يمدون أيديهم للقهوة أو الحلوى.

## أطعمة GI المنخفضة لإنتاج مستدام

الأطعمة بـ GI تحت 55 — الشوفان والبقوليات ومعظم الفواكه والبطاطا الحلوة والحبوب الكاملة — تهضم ببطء وتطلق الجلوكوز تدريجياً على مدى 2-3 ساعات. هذا التوريد الأثبت يمنع اندفاع الأنسولين ويدعم صفاء ذهني وطاقة جسدية عبر كتل عمل طويلة. إفطار من شوفان مقطوع بالصلب مع توت ومكسرات يوفر نافذة طاقة بـ 3-4 ساعات، بينما طبب حبوب سكرية قد يتركك متذبذباً قبل أن تنتهي اجتماعك الأول.

## الحمل الجلايسيمي: مقياس أكثر فائدة

المؤشر الجلايسيمي له حد: يقيس تأثير 50 غرام من الكربوهيدرات من طعام محدد، لكنه لا يحسب أحجام الحصص النموذجية. البطيخ له GI بـ 72، مما يبدو مقلقاً — لكن حصة نموذجية تحتوي على حوالي 6 غرام فقط من الكربوهيدرات، لذا تأثيرها الفعلي على سكر الدم ضئيل. هذا ملتقط بالحمل الجلايسيمي (GL)، الذي يضرب GI في كمية الكربوهيدرات لكل حصة. GL يعطي صورة أدق للتأثير الفعلي.

## استراتيجيات إقران عملية

لا تحتاج لاستبعاد أطعمة GI العالية تماماً. إقرانها بالبروتين أو الدهون أو الألياف يبطئ إفراغ المعدة ويخفت استجابة الجلوكوز. خبز_bagel وحده (GI 70) يسبب ارتفاعاً سريعاً؛ نفس الـ bagel مع بيض وأفوكادو ينتج منحنى أكثر تسطحاً بكثير. إضافة ملعقة كبيرة من زيت الزيتون للباستا، أو إقران الأرز بالدجاج والخضروات، يحقق تأثيراً مشابهاً. التركيبة تهم أكثر من أي مكون واحد.

## خاتمة

إدارة استجابتك الجلايسيمية ليست عن اتباع حمية مقيدة — بل عن فهم العلاقة الميكانيكية بين الطعام وسكر الدم. اختيار كربوهيدرات أقل GI، إقرانها بذكاء، وتوقيتها حول النشاط يخلق طاقة ثابتة تدعم الأداء المعرفي المستمر. حاسبة السعرات يمكن أن تساعدك في تتبع مدخولك الإجمالي، لكن جودة تلك السعرات تحدد مدى شعورك بالطاقة باستمرار طوال اليوم.`
  },
  {
    slug: "the-importance-of-micronutrient-density",
    title: "التغذية الدقيقة: المعادن النادرة الحيوية التي تشغل آلاتك الأيضية اليومية",
    excerpt: "لماذا تهم الفيتامينات والمعادن بقدر الكروب، وكيف تضمن أن تغطي حميتك الطيف الكامل دون تعقيد تخطيط الوجبات.",
    date: "2026-06-05",
    readTime: "6 دقائق",
    category: "الصحة واللياقة",
    content: `## بعد السعرات والكروب

بينما تهيمن حدود السعرات على تتبع الدهون، فإن الصحة الوظيفية تعتمد بعمق على تنوع العناصر الغذائية الدقيقة والمعادن. كميات ضئيلة من الفيتامينات الأساسية تعمل كحوافز لاستجابات إنزيمية رئيسية وعمليات معرفية. تنظيم اختيارات وجباتك حول الأطعمة الكاملة الطازجة يبقي خط قاعك الفسيولوجي يعمل بسلاسة. حمية يمكن أن تصيب كل هدف كربو تماماً ومع ذلك تتركك يعاني نقصاً في المركبات التي تشغل أيضك فعلياً.

## المعادن النادرة التي لا تستطيع تحمل تفويتها

الحديد يحمل الأكسجين في الهيموغلوبين؛ بدون مدخول كافٍ، يتدهور الأداء المعرفي والقدرة البدنية بشكل ملحوظ. الزنك يدعم وظيفة المناعة وشفاء الجروح — حتى النقص الخفيف يطيل وقت التعافي من الأمراض الشائعة. المغنيسيوم يشارك في أكثر من 300 تفاعل إنزيمي، بما في ذلك تلك التي تحكم انقباض العضلات وإشارات الأعصاب. السيلينيوم يحمي وظيفة الغدة الدرقية. النحاس يساعد امتصاص الحديد. هذه المعادن مطلوبة بكميات بالمليغرام، لكن غيابها ينتج تأثيرات استثنائية.

## طيف الفيتامينات ومصادر الطعام

فيتامين A من البطاطا الحلوة والخضروات الورقية يدعم الرؤية ووظيفة المناعة. فيتامينات B المركبة من الحبوب الكاملة والبيض والبقوليات تقود إنتاج الطاقة على المستوى الخلوي. فيتامين C من الحمضيات والفلفل الحار يُمكن تخليق الكولاجين ويعمل كمضاد أكسدة. فيتامين D من التعرض للشمس والأسماك الدهنية ينظم امتصاص الكالسيوم والمزاج. فيتامين K من الخضروات الداكنة يحكم تخثر الدم وأيض العظام. فيتامين E من المكسرات والبذور يحمي أغشية الخلايا من ضرر الأكسدة.

## علامات قد تكون منخفضاً

نقص العناصر الغذائية الدقيقة نادراً ما يتجذر بشكل درامي. بدلاً من ذلك، يتجلى كأعراض منخفضة الدرجةة مستمرة: تع غير عادي رغم النوم الكافي، أظافر هشة، تساقط شعر، عدوى طفيفة متكررة، شفاء بطيء للجروح، تقلصات عضلية، أو تنميل في الأطراف. إذا اختبرت عدة من هذه في وقت واحد، فقد يكشف تدقيق غذائي أو لوحة دم عن فجوات. الفئات ذات المخاطرة المرتفعة تشمل النباتيين والنباتيين النقيين (B12، الحديد، الزنك)، البالغين الأكبر سناً (B12، فيتامين D)، ونساء سن الإنجاب (الحديد).

## استراتيجية الطعام أولاً

بدلاً من الاعتماد على المكملات، ابنِ حميتك حول أطعمة غنية بالعناصر الدقيقة. اللحوم العضوية مثل الكبد هي فيتامين متعدد الطبيعة. المأكولات البحرية توفر الزنك وB12 بتركيزات استثنائية. الخضروات الورقية الداكنة توفر فيتامين K والفولات والمغنيسيوم. التوت يقدم مضادات الأكسدة. البيض يوفر الكولين والبيوتين واللوتين. بأكل مجموعة واسعة من الأطعمة الكاملة الملونة، تغطي الطيف بشكل طبيعي. المكملات يمكن أن تملأ فجوات محددة لكن يجب أن تكمل، لا تستبدل، أساساً غنياً بالعناصر الغذائية.

## خاتمة

العناصر الغذائية الدقيقة هي القوة العاملة الخفية وراء كل عملية أيضية في جسمك. لا تظهر على عداد سعرات أو رسم بياني للكروب، لكن غيابها يجعل نفسه معروفاً عبر تراجع الطاقة وضعف المناعة وضعف الإدراك. إعطاء الأولوية لتنوع الطعام وجودته — ليس فقط الكمية — هو الفرق بين حمية تُغذي فقط وواحدة تحسّن فعلياً.`
  },
  {
    slug: "hydration-and-cognitive-focus",
    title: "توازن الترطيب: كيف يحد الجفاف سرعة المعالجة العصبية",
    excerpt: "التكاليف المعرفية القابلة للقياس للجفاف الخفيف واستراتيجيات عملية للحفاظ على توازن السوائل طوال يوم العمل.",
    date: "2026-05-28",
    readTime: "5 دقائق",
    category: "الصحة واللياقة",
    content: `## التكلفة الخفية للجفاف الخفيف

التركيز الذهني البطيء خلال فترات بعد الظهر غالباً يعالج بجرعات عالية من الكافيين، مما يخفي عجز سوائل بسيط. انخفاض صغير في مستويات ترطيب الخلايا يسبب انخفاضات قابلة للقياس في المعالجة المنطقية والتنسيق البدني. شرب الماء بانتظام طوال اليوم يحمي التركيز المعرفي دون الاعتماد على منشطات كيميائية. تُظهر الأبحاث أن جفافاً بـ 1-2% فقط من وزن الجسم — مستوى يصل إليه معظم عمال المكاتب بحلول منتصف النهار دون شرب واعٍ — يضعف الذاكرة قصيرة المدى والانتباه ووقت رد الفعل.

## كيف يستجيب الدم لفقد السوائل

الدم تقريباً 73% ماء. حتى الجفاف الخفيف يقلل حجم السوائل المحيطة بخلايا الدم، مما يبطئ الإشارات الكهربائية التي تحمل الأفكار. دراسات MRI الوظيفية تُظهر أن الأشخاص الجافين يُظهرون جهداً عصبياً متزايداً لإكمال نفس المهام — الدم يعمل بجهد أكبر لكن يؤدي أسوأ. هذا يفسر لماذا يشعر الجفاف كضباب دماغ: الخلايا العصبية تتشقى حرفياً ضد توصيل مخفض.

## بعد الماء: الإلكتروليتات والامتصاص

شرب الماء العادي ضروري لكن ليس كافياً دائماً. الإلكتروليتات — الصوديوم والبوتاسيوم والكلوريد — تنظم الضغط الاسموزي الذي يحدد ما إذا كان الماء يدخل خلاياك أو يمر ببساطة. إذا شربت كميات كبيرة من الماء العادي دون مدخول إلكتروليت كافٍ، فإن الكثير منه يُفرز دون ترطيب الأنسجة. رشة ملح في زجاجة مائك، أو حفنة مكسرات مملحة بجانب روتين ترطيبك، يحسن امتصاص الخلايا بشكل كبير.

## عادات ترطيب عملية

ابدأ الصباح بـ 500 مل ماء قبل القهوة — تستيقظ جافاً من 7-8 ساعات دون سوائل. ابق زجاجة معلمة على مكتبك وأعد ملأها مرتين بحلول الغداء ومرتين أخريين قبل مغادرة العمل. اقرن كل وجبة بكأس ممتلئ. خلال التمرين، اشرب 200-300 مل كل 20 دقيقة. راقب لون البول: الأصفر الباهت يشير لترطيب كافٍ، بينما الأصفر الداكن يشير لعجز. هذه المعايير البسيطة تزيل التخمين.

## خاتمة

الترطيب هو التدخل الأقل جهداً والأعلى تأثيراً للأداء المعرفي اليومي. لا مكمل أو كومة نوتروبيكس أو تطبيق إنتاجية يعوض عن دم يعمل على سوائل غير كافية. الاستراتيجية بسيطة: اشرب مبكراً، اشرب كثيراً، включل الإلكتروليتات، ودع لون البول يكون دليلك. تركيزك وذاكرتك ووقت رد فعلك ستستفيد جميعاً من شيء يكاد لا يكلف شيئاً.`
  },
  {
    slug: "the-science-of-muscle-hypertrophy",
    title: "التكيف الهيكلي: مبادئ الحمل الميكانيكي التي تحكم النمو العضلي",
    excerpt: "شرح واضح للآليات الثلاث لتضخم العضلات وكيفية برمجة التدريب لنمو عضلي ثابت وقابل للقياس.",
    date: "2026-05-20",
    readTime: "8 دقائق",
    category: "الصحة واللياقة",
    content: `## أسس النمو العضلي

بناء القوة البدنية يتطلب التحولخارج التمارين العشوائية لتطبيق حمل تدريجي منظم على جداول زمنية ممتدة. إجبار الأنسجة العضلية على التكيف يتطلب توتراً ميكانيكياً ثابتاً وتكسيراً مضبوطاً يتبعه تخليق بروتين سليم. موازنة حجم التدريب مع مراحل استشفاء مكثفة هو ما يفتح التطور البدني المستدام. تضخم العضلات — زيادة حجم ألياف العضلات — ليس منتجاً عرضياً للتمرين؛ بل استجابة بيولوجية محددة لنوع محدد من الإجهاد.

## الآليات الثلاث لتضخم العضلات

يحدد البحث ثلاثة محركات أساسية لنمو العضلات. التوتر الميكانيكي، القوة المطبقة على ألياف العضلات أثناء المقاومة، هو الأهم. رفع أحمال ثقيلة عبر مدى حركي كامل يولد أعلى توتر. الإجهاد الأيضي، الإحساس بالحرق خلال مجموعات التكرار العالي، يراكم المستقلبات التي تطلق إشارات النمو. ضرر العضلات، التمزقات الدقيقة من الخفض اللامركزي، يحفز استجابة إصلاح التهابية تضيف نسيجاً. برنامج جيد التصميم يدمج الثلاثة.

## الحمل التدريجي: المبدأ غير القابل للتفاوض

عضلاتك تتكيف مع المطالب الموضوعة عليها. بمجرد أن تتمكن من التعامل مع وزن معين لعدد معين من التكرارات، يتوقف النمو ما لم تزد الحافز. هذا هو الحمل التدريجي، ويمكن تطبيقه بطرق متعددة: إضافة وزن، إضافة تكرارات، إضافة مجموعات، تقليل وقت الراحة، أو تحسين التقنية. المفتاح هو تتبع أرقامك وضمان أن بعض المقاييس تتجه صعوداً مع الوقت. حتى زيادة 2.5 رطل أسبوعياً تتراكم إلى مكاسب قوة كبيرة على مدى سنة.

## الحجم والكثافة والتكرار

الحجم (إجمالي المجموعات لكل مجموعة عضلية أسبوعياً) هو أقوى متنبئ بتضخم العضلات. معظم الأبحاث تشير إلى 10-20 مجموعة لكل عضلة أسبوعياً كالنطاق المنتج. الكثافة (القرب من الفشل في كل مجموعة) تهم لكن لا تتطلب التدريب للفشل المطلق — ترك 1-3 تكرارات في الاحتياطي ينتج نمواً مكافئاً بإرهاق أقل. التكرار (كم مرة تُدرب كل عضلة) يجب أن يوزع الحجم عبر 2-3 جلسات أسبوعياً بدلاً من إبادة عضلة مرة واحدة بـ 20 مجموعة.

## الاستشفاء: حيث يحدث النمو فعلياً

التدريب يكسر العضلات؛ الاستشفاء يبنيها من جديد. دون استشفاء كافٍ، تدخل حالة تقويضية حيث يتجاوز التكسير التخليق. النوم هو أهم متغير استشفاء واحد — أقل من 7 ساعات يقلل التستوستيرون ويزيد الكورتيزول، كلاهما يضعف التضخم. مدخول البروتين يجب أن يستهدف 1.6-2.2 غرام لكل كجم من وزن الجسم. أيام الراحة ليست كسلاً؛ بل عندما يحدث التكيف. برنامج يتجاهل الاستشفاء هو برنامج ينتج عوائد متناقصة.

## خاتمة

تضخم العضلات يتبع مبادئ واضحة مدعومة بالبحث: طبق توتراً ميكانيكياً عبر حمل تدريجي، راكم حجماً كافياً، درّب كل عضلة 2-3 مرات أسبوعياً، وأعطِ الأولوية للاستشفاء بقدر التدريب. لا يوجد تمرين سري أو مكمل يحل محل هذه الأساسيات. الرياضيون الذين يبنون أجساداً دائمة هم من ينفذون الأساسيات بثبات لسنوات، لا من يطاردون الجدة كل تمرين.`
  },
  {
    slug: "spatial-planning-for-compact-spaces",
    title: "مخطط الكفاءة: تطبيق أنماط تخطيط هندسي على التصاميم الصغيرة",
    excerpt: "كيف يمكن لمبادئ الهندسة تحويل مساحات المعيشة الصغيرة إلى بيئات وظيفية ومريحة عبر تخطيط تخطيطي مقصود.",
    date: "2026-05-15",
    readTime: "6 دقائق",
    category: "الأعمال اليدوية والتجديد",
    content: `## الهندسة كأداة تصميم

تعظيم الفائدة القابلة للعيش داخل تخطيطات محدودة يتطلب فهماً عميقاً للهندسة الهيكلية والتوجه المكاني. استخدام مسارات أثاث متعددة الأغراض استراتيجية يخلي ممرات وظيفية حيوية دون خلق فوضى بصرية. تصميم المساحات الصغيرة بمبادئ حساب معماري يحول الغرف الضيقة إلى أماكن مريحة. كل متر مربع في تصميم داخلي صغير يجب أن يكسب مكانه عبر تخطيط مقصود بدلاً من ترتيب عرضي.

## مشكلة تدفق المرور

الاعتبار الهندسي الأول في أي مساحة صغيرة هو الدورة — المسار الذي يتخذه الناس للتحرك عبر الغرفة. مسافة خالية لا تقل عن 75 سم بين قطع الأثاث مطلوبة للمرور المريح. في غرفة معيشة 3 م × 4 م، وضع أريكة على طول جدار واحد وحامل تلفاز مقابل الجدار المقابل يخلق ممراً مركزياً يبدو طبيعياً. لكن تدوير الأريكة 45 درجة في ذلك الممر يقلص المسار القابل للاستخدام تحت 60 سم، خالقاً إحساساً ثابتاً بالضغط. الترتيبات ذات الخطوط المستقيمة تحافظ على التدفق؛ التنسيبات القطرية تستهلكه.

## المساحة العمودية: البعد المنسي

عندما تكون مساحة الأرضية محدودة، تصبح الجدران سطح التوسع الأساسي. سقف بارتفاع 2.7 م في غرفة 12 م يعطيك 32.4 م من مساحة حجمية — لكن معظم الناس يستخدمون فقط القاع 1.5 م. رفوف من الأرض للسقف، مكاتب مثبتة على الجدار، وتخزين معلق يضاعف ثلاث مرات قدرتك الفعالة دون لمس البصمة. الهندسة بسيطة: ضرب استخدام الارتفاع من 1.5 م إلى 2.4 م يزيد حجم التخزين بنسبة 60%.

## رياضيات الأثاث متعدد الوظائف

سرير مورفي يطوى في خزانة جدار يشغل 0.4 م عند التخزين لكن يوفر سطح نوم كامل عند النشر. طاولة بورقة قابلة للطي تبدأ عند 0.3 م مقابل جدار وتتسع إلى 0.9 م للطعام. عثمانية بتخزين داخلي تستبدل طاولة القهوة وصندوق البطانيات معاً. الحساب جمعي: كل قطعة متعددة الوظائف تزيل بصمة قطعة ثانية، مضاعفة الكفاءة المكانية فعلياً.

## خاتمة

تصميم المساحات الصغيرة هو في جوهره مشكلة هندسة. بحساب مسافات تدفق المرور، استغلال الحجم العمودي، اختيار قطع متعددة الوظائف، واستخدام حيل بصرية مبنية على انعكاس الضوء، يمكنك جعل استوديو 25 م يشعر كشقة 40 م. حاسبة المساحة والهندسة رفيق مفيد لهذه المشاريع — قس أبعادك، احسب مساحات أرضياتك وجدرانك، ودع الأرقام ترشد قرارات تخطيطك.`
  },
  {
    slug: "the-evolution-of-mathematical-symbols",
    title: "لغة المنطق: تتبع الرحلة التاريخية للرياضيات المجردة",
    excerpt: "مسح تاريخي لكيفية تطور الترميز الرياضي من أوصاف مطولة إلى اللغة الرمزية الفعالة المستخدمة اليوم.",
    date: "2026-05-10",
    readTime: "7 دقائق",
    category: "الرياضيات الأساسية",
    content: `## حقبة الرياضيات بالكلمات

الرموز الحسابية التي نستخدمها اليوم طُورت عبر قرون من التبادل العلمي الدولي والمواءمة. اعتمد الباحثون الأوائل على أوصاف مكتوبة طويلة لحل معادلات معقدة، مما أبطأ التقدم التعاوني. التحول إلى ترميز رياضي موحد عالمياً أتاح للمبتكرين نمذجة العالم المادي بكفاءة. قبل القرن الخامس عشر، معادلة تربيعية نكتبها بإيجاز الآن كانت ستُعبر عنها كفقرة من النثر. كل ثقافة كان لها أسلوبها البلاغي الخاص، مما جعل التواصل الرياضي عبر الحدود مستحيلاً تقريباً.

## ولادة الرموز التشغيلية

ظهرت علامتا الجمع والطرح في 1489 في مخطوطة بواسطة يوهانس ويدمان، عالم رياضيات ألماني استخدمها في الحساب التجاري. علامة التساوي قُدمت في 1557 بواسطة روبرت ريكورد، الذي كتب أنه اختار خطين متوازيين لأنه "لا يمكن أن يكون شيئان أكثر تساوياً." رمز الضرب جاء من ويليام أوغتريد في 1631، ورمز القسمة من يوهان ران في 1659. كل ابتكار كان فعلاً متعمداً للضغط — استبدال الكلمات بعلامات تعبر حواجز اللغة.

## المتغيرات والثورة الجبرية

فرانسوا فييت قدم استخدام الحروف لتمثيل الكميات المعروفة وغير المعروفة في أواخر القرن السادس عشر. رينيه ديكارت لاحقاً حسّن هذا النظام في 1637، مؤسساً اتفاقية استخدام حروف أوائل الأبجدية للكميات المعروفة وحروف أواخره للمجهولة — اتفاقية تُتبع حتى اليوم. هذا الابتكار حول الجبر من مجموعة تقنيات محددة لحل المشكلات إلى لغة رمزية معممة قادرة على التعبير عن العلاقات الكونية.

## ترميز التفاضل والتكامل: نظامان متنافسان

نيوتن ولايبنتز طورا التفاضل والتكامل بشكل مستقل في أواخر القرن السابع عشر، كل منهما بترميزه الخاص. نيوتن استخدم ترميز النقطة — نقطة فوق متغير لتدل على معدل تغيره. لايبنتز استخدم ترميز d/dx الذي نُدرسه حتى اليوم. نظام لايبنتز أثبت أنه أكثر تعبيراً وقابلية للتطبيق، خاصة للتفاضل والتكامل متعدد المتغيرات، وأزاح تدريجياً نظام نيوتن. الدرس: الترميز الأفضل لا يسجل الأفكار فقط — بل يمكّن أفكاراً جديدة.

## خاتمة

الرموز الرياضية ليست اتفاقيات اعتباطية؛ بل تكنولوجيا فكرية. كل رمز جديد ضغط مفهوماً كان يتطلب سابقاً فقرات للتعبير عنه، وذلك الضغط مكّن الطبقة التالية من التجريد. تاريخ الترميز الرياضي هو تاريخ قدرة الإنسانية على التفكير بوضوح أكبر والتواصل بتلك الأفكار بكفاءة أكبر عبر الثقافات والقرون.`
  },
  {
    slug: "game-theory-and-strategic-thinking",
    title: "المصفوفات الاستراتيجية: كيف تملي نظرية الألعاب تكتيكات التفاوض اليومية",
    excerpt: "مقدمة سهلة المنال لمفاهيم نظرية الألعاب وكيف تنطبق على مفاوضات الراتب والصفقات التجارية والقرارات اليومية.",
    date: "2026-05-05",
    readTime: "8 دقائق",
    category: "الرياضيات الأساسية",
    content: `## أسس التفاعل الاستراتيجي

من الاستحواذات المؤسسية عالية المخاطرة إلى الاتفاقيات اليومية البسيطة، إدارة النتائج تعتمد على تحليل متغيرات المصالح المتعارضة. نظرية الألعاب تبني شبكات منطقية استراتيجية للتنبؤ بخيارات المنافسين بناءً على المكافآت المتبادلة. نمذجة السلوك البشري عبر أطر الاحتمالات توضح المسارات نحو النتائج المثلى. في جوهرها، نظرية الألعاب تدرس المواقف حيث أفضل حركة لك تعتمد على ما يفعله شخص آخر — وهذا يصف معظم القرارات الواقعية.

## معضلة السجين: التعاون مقابل المصلحة الذاتية

أشهر نموذج في نظرية الألعاب يضع مشتبه بهم في غرف استجواب منفصلة. كل واحد يمكنه التعاون أو الخيانة. إذا تعاون كلاهما، يحصل كل واحد على عقوبة خفيفة. إذا خان كلاهما، يحصل كل واحد على عقوبة ثقيلة. إذا خان أحدهما بينما تعاون الآخر، الخائن يطلق سراحه والمتعاون يحصل على العقوبة القصوى. المصلحة الذاتية العقلانية تدفع كليهما للخيانة، منتجة نتيجة أسوأ لكليهما مما لو تعاونا. هذا النموذج يفسر كل شيء من سباقات التسلح إلى حروب الأسعار إلى جمود سياسة المناخ.

## توازن ناش: عندما لا أحد يريد التحرك

يحدث توازن ناش عندما لا يستطيع أي لاعب تحسين نتيجته بتغيير استراتيجيته، بالنظر لما يفعله الجميع else. ليس بالضرورة أفضل نتيجة جماعية — في معضلة السجين، توازن ناش هو الخيانة المتبادلة، وهي أسوأ لكليهما من التعاون المتبادل. فهم التوازنات يساعدك على تحديد متى يكون الموقف مستقراً حتى لو كان دون المستوى الأمثل، ومتى يكون الموقف غير مستقر لأن شخصاً ما يمكنه الاستفادة بالتحول.

## تطبيقات عملية في مفاوضات الراتب

عند مفاوضة الراتب، أنت وصاحب العمل في لعبة. راتب الحجز لديك هو الحد الأدنى الذي ستقبله؛ راتب الحجز لديهم هو الحد الأقصى الذي سيدفعونه. منطقة الاتفاق تقع بين هذين الرقمين. نظرية الألعاب تقترح تكتيكين: أولاً، أسس خياراتك البديلة لتحويل التوازن لصالحك. ثانياً، قدم التزامات موثوقة — إذا قلت إنك ستمشي عند رقم معين، كن مستعداً لفعل ذلك فعلاً.

## خاتمة

نظرية الألعاب لا تجعل الناس عقلانيين أو متنبئين، لكنها تقدم إطاراً منظماً لتحليل المواقف الاستراتيجية. بتحديد اللاعبين وخياراتهم وتفضيلاتهم وما إذا كانت اللعبة لمرة واحدة أو متكررة، يمكنك توقع النتائج المحتملة واختيار استراتيجيات تتناسب الحوافز. الحدس الأساسي — أن أفضل حركة لك تعتمد على حركات الآخرين المحتملة — متاح لأي شخص مستعد للتفكير بضع خطوات للأمام.`
  },
  {
    slug: "the-geometry-of-nature-fractals",
    title: "الكود اللانهائي: التعرف على التشكيلات الهندسية الكسرية عبر الطبيعة",
    excerpt: "كيف تظهر الأنماط الهندسية ذاتية التشابه في جميع أنحاء العالم الطبيعي وماذا تكشف عن البنية الرياضية للنمو البيولوجي.",
    date: "2026-04-28",
    readTime: "6 دقائق",
    category: "الرياضيات الأساسية",
    content: `## النظام الخفي في الأشكال الطبيعية

الطبيعة تبدو فوضوية للوهلة الأولى، لكن الملاحظة الدقيقة تكشف خوارزميات هندسية متكررة تعمل خلف الكواليس. من سواحل السواحل إلى الهياكل النباتية، التشكيلات الكسرية ذاتية التشابه تُظهر كيف تتطور الأشكال البيولوجية بكفاءة. تفرع دلتا نهر يعكس تفرع شجرة، الذي يعكس تفرع نظامك الدوراني — ليس لأن هذه الأنظمة تشترك في آلية بيولوجية، بل لأنها جميعاً تحل نفس المشكلة الهندسية: توزيع الموارد عبر سطح بكفاءة قصوى.

## ما يجعل النمط كسرياً

الكسر شكل يُظهر ذاتية التشابه في كل مقياس. كبر قسمعاً صغيراً من ساحل كسري ويبدو متعرجاً بنفس قدر الكل. كل جزء يحتوي نسخة مصغرة من النمط الكامل. هذه الخاصية تُقاس بالبعد الكسري — رقم بين 1 و 2 لكسر يشبه الخط. الخط الأملس له بعد 1؛ المربع المملوء له بعد 2. ساحل طبيعي له بعد كسري حوالي 1.25، مما يعني أنه أكثر تعقيداً من خط لكن ليس سطح تماماً.

## متتالية فيبوناتشي وأنماط الحلزون

كثير من الهياكل الكسرية في الطبيعة تتبع حلزونات مشتقة من فيبوناتشي. صدفة الناؤوتيلس، ترتيب بذور دوار الشمس، وتقشير الصنوبر جميعها تُظهر حلزونات لوغاريتمية حيث كل دورة تتدرج بعامل ثابت. نمط النمو هذا يسمح للكائنات بالتوسع دون تغيير الشكل — الصدفة تنمو أعرض لكن تحافظ على نفس النسب. النسبة الذهبية تظهر بشكل طبيعي من هذا التدرج لأنها ترتيب التعبئة الأكثر كفاءة للنمو المتسلسل.

## لماذا تفضل الكسوريات الانتخاب الطبيعي

الانتخاب الطبيعي يفضل الهياكل التي تعظيم مساحة السطح الوظيفية داخل حجم مقيد. رئتاك تحزم مساحة سطح ملعب تنس في صدرك عبر 23 جيلاً من التفرع الكسري. مظلة شجرة تلتقط ضوء الشمس بتقسيم وإعادة تقسيم الفروع حتى عروق الأوراق. الكسوريات ليست حوادث جمالية — بل حلول لمشاكل توزيع الموارد اكتشفها الانتخاب عبر ملايين السنين من التجربة والخطأ.

## خاتمة

الكسرية تكشف أن تعقيد الطبيعة الظاهر غالباً ينبثق من قواعد بسيطة مطبقة بشكل متكرر في مقاييس مختلفة. نفس المبادئ الهندسية التي تشكل ساحلاً تشكل أيضاً رئتيك ونظامك الدوراني. التعرف على هذه الأنماط يوفر أدوات عملية ل مجالات تتراوح من الطب إلى العلوم البيئية. الرياضيات أنيقة، لكن التداعيات عميقة: الكون يبني التعقيد من البساطة عبر التكرار.`
  },
  {
    slug: "applied-statistics-in-sports-analytics",
    title: "الميزة التحليلية: كيف أعادت نماذج البيانات تشكيل الرياضة الاحترافية",
    excerpt: "كيف حول التحليل الإحصائي تقييم اللاعبين واستراتيجية اللعبة وبناء التشكيلات عبر دوريات الرياضة الاحترافية.",
    date: "2026-04-20",
    readTime: "7 دقائق",
    category: "الرياضيات الأساسية",
    content: `## ثورة البيانات في الرياضة

تتبع الرياضة الاحترافية تطور من حدس الكشافين البسيط إلى محركات تنبؤ أداء خوارزمية متقدمة. نماذج إحصائية برمجية معقدة تتبع حركات اللاعبين ومتغيرات الملعب للعثور على مزايا كفاءة هامشية. استخدام نماذج البيانات يقلل مخاطر التوظيف المكلفة ويحول التكتيكات التنافسية. التحول بدأ في البيسبول مع sabermetrics لبيل جيمس في السبعينيات، اكتسب اعترافاً رئيسياً عبر أوكلاند أثليتيكس في أوائل العقد الأول من الألفية، والآن يتغلغل في كل دوري احترافي رئيسي.

## بعد صندوق النتائج التقليدي

الإحصائيات التقليدية — متوسط الضرب في البيسبول، النقاط لكل مباراة في كرة السلة — تخبرك بما حدث لكن ليس لماذا. التحليلات الحديثة تحفر أعمق. في كرة السلة، نسبة التسديد الميداني الفعالة تعدل للقيمة الأعلى للرميات الثلاثية. في كرة القدم، الأهداف المتوقعة (xG) تنمذج احتمالية أن أي تسديدة ستسجل بناءً على موقع التسديدة وزاويتها والضغط الدفاعي. هذه المقاييس تكشف قيمة تفتقدها الإحصائيات التقليدية.

## تكنولوجيا التتبع والبيانات المكانية

أنظمة التتبع البصري المثبتة في الملاعب الرئيسية تلتقط مواقع اللاعبين 25 مرة في الثانية، مولدة تيرابايت من البيانات المكانية لكل مباراة. هذا يمكن مقاييس كانت مستحيلة سابقاً: كفاءة الاستلام والتسديد في كرة السلة، شدة الضغط في كرة القدم، كفاءة المسار في كرة القدم الأمريكية. توظف الفرق علماء بيانات يبنون نماذج تُحدد القيمة المكانية للتموضع.

## اقتصاديات الميزة التحليلية

التأثير المالي للتحليلات كبير. دراسة لاختيارات درافت NBA وجدت أن الفرق التي تستخدم مقاييس متقدمة اختارت باستمرار لاعبين أكثر إنتاجية من الفرق التي تعتمد على الكشافة التقليدية فقط، مع الفرق يتراكم على مدى سنوات إلى ملايين الدولارات من قيمة الفائض. في البيسبول، التحولات الدفاعية أنقذت ما يقدر بـ 400 نقض عبر الدوري في موسم واحد، مترجمة مباشرة إلى انتصارات إضافية لا تكلف شيئاً في الرواتب.

## خاتمة

تحليلات الرياضة غيرت بشكل دائم كيف تقيّم الفرق المواهب وتبني التشكيلات وتضع استراتيجية المباراة. الميزة التنافسية الآن تنتمي للمنظمات التي يمكنها جمع البيانات الصحيحة وبناء النماذج الصحيحة وتوصيل الرؤى لصناع القرار في الوقت المناسب للتصرف. مع تحسن تكنولوجيا التتبع، ستن移 الميزة نحو الفرق التي يمكنها دمج النتائج الكمية مع العناصر البشرية التي لا تُعوض للتدريب والقيادة.`
  },
  {
    slug: "the-psychology-of-procrastination",
    title: "عتبة الفعل: التغلب على التجنب العاطفي في الروتينات المطلوبة",
    excerpt: "الآليات النفسية وراء التسويف واستراتيجيات مبنية على الأدلة لكسر دائرة التجنب.",
    date: "2026-04-15",
    readTime: "6 دقائق",
    category: "الإنتاجية",
    content: `## التسويف ليس الكسل

تأجيل العمل نادراً ما ينشأ من كسل بسيط؛ بل عادة رد فعل عاطفي لمهام معقدة أو ساحقة. الدماغ البشري يبحث عن الراحة الفورية باختيار راحة قصيرة المدى على أهداف إنتاجية طويلة المدى. كسر المواعيد النهائية الضخمة إلى خطوات صغيرة واضحة يتجاوز هذا المقاومة الداخلية، باني زخم سير عمل سلس. أثبت البحث أن التسويف في جوهره مشكلة تنظيم عاطفة، وليس إدارة وقت. نتجنب المهام التي تثير مشاعر سلبية — ملل، قلق، إحباط، شك ذاتي — وننجذب نحو مهام توفر تغذية راجعة إيجابية فورية.

## حساب المكافأة الخاطئ للدماغ

القشرة الجبهية تخطط للفوائد طويلة المدى، لكن الجهاز الحوفي — خاصة اللوزة — يعطي الأولوية لتجنب التهديد الفوري. عندما تبدو مهمة شاقة، تستجيب اللوزة كما لو كانت المهمة نفسها تهديداً، ويفوز الجهاز الحوفي في حبل الجذب. هذا هو السبب في أنك تعلم أنه يجب عليك بدء التقرير لكن تجد نفسك تنظم صندوق الوارد بدلاً منه. سلوك التجنب يقلل العاطفة السلبية الفورية، مما يعزز النمط.

## قاعدة الدقيقتين وتفكيك المهام

تدخل فعال واحد هو تقليل الحجم المدرك للمهمة حتى يقع تحت عتبة تهديد الدماغ. قاعدة الدقيقتين تقول: إذا استغرقت مهمة أقل من دقيقتين، افعلها الآن. للمهام الأكبر، التزم بدقيقتين فقط من البدء — افتح المستند، اكتب جملة واحدة، اقرأ صفحة واحدة. بمجرد أن يسجل الدماغ أن المهمة جارية والصعوبة المتوقعة لم تتجسد، تنخفض المقاومة العاطفية ويصبح الاستمرار أسهل من التوقف.

## نيات التنفيذ

بحث بواسطة بيتر غولفيتزر يُظهر أن خطط if-then محددة تزيد معدلات الإنجاز بشكل كبير. بدلاً من "سأعمل على العرض غداً،" الصياغة هي "إذا كانت الساعة 9 صباحاً غداً، فسأفتح العرض وأكتب المخطط." هيكل if-then ينزله القرار إلى مطلق ملتزم مسبقاً، مزيل تفاوض الإرادة الذي يستغله التسويف. تُظهر الدراسات أن نيات التنفيذ تزيد إنجاز الأهداف بـ 2-3 مرات عبر مجالات من التمرين لعادات الدراسة.

## خاتمة

التسويف استجابة عاطفية، لا عيب شخصية. فهم الآلية الأساسية — محاولة الجهاز الحوفيتجنب العاطفة السلبية — يعيد تأطير المشكلة من "أحتاج مزيداً من الانضباط" إلى "أحتاج تقليل الوزن العاطفي للبدء." الالتزامات الصغيرة، المطلقات المحددة، وتصميم البيئة تدخلات مبنية على الأدلة تعمل لأنها تعالج السبب الفعلي. ابدأ بدقيقتين. الزخم سيحملك أبعد مما تستطيع الإرادة أبداً.`
  },
  {
    slug: "the-mathematics-of-music-theory",
    title: "معادلات صوتية: النسب الرياضية الدقيقة التي تصوغ التآلفات",
    excerpt: "كيف تخلق العلاقات الرياضية بين ترددات الصوت الهياكل التآلفية التي تقوم عليها كل الموسيقى الغربية.",
    date: "2026-04-10",
    readTime: "7 دقائق",
    category: "الرياضيات الأساسية",
    content: `## فيزياء الصوت والنغمة

الموسيقى تحركنا عاطفياً، لكن أساسها الجوهري مبني على فيزياء دقيقة وعلاقات رقمية. السلالم الهيكلية وتحولات الأوتار تعتمد على تقسيمات تردد صارمة اكتشفها علماء مبكرون. الترتيبات اللحنية تُظهر كيف تخلق الكسور الرياضية التوازن، ممزجة حسابات مجردة مع تعبير فني. كل نغمة تسمعها موجة صوتية تهتز بتردد محدد، تُقاس بالهرتز. النغمة A فوق middle C تهتز عند 440 هرتز — معيار دولي يربط كل ضبط موسيقي.

## الأوكتاف كنسبة 2:1

عندما تعزف نغمة ثم نفس النغمة أوكتاف أعلى، النغمة الأعلى تهتز بتردد ضعفه بالضبط. A4 هي 440 هرتز؛ A5 هي 880 هرتز. هذه النسبة 2:1 كونية عبر الثقافات وتُدرك كـ "نفس النغمة، أعلى" بواسطة كل أذن بشرية. الأوكتاف هو الفاصل التأسيسي للموسيقى، ونقاؤه الرياضي — مضاعفة نظيفة — يفسر لماذا يبدو محلولاً وطبيعياً للغاية.

## السلسلة التوافقية ونسب الفترات

بين أي نغمة وأوكتافها يقع طيف من الفترات، كل واحد محدد بنسبة تردد. الخامس الكامل له نسبة 3:2. الرابع الكامل هو 4:3. الثالث الكبير هو 5:4. هذه النسب البسيطة للأعداد الصحيحة تتطابق مع التجاوزات الطبيعية التي ينتجها أي وتر مهتز أو عمود هواء. عندما تشترك نغمتان في نسبة بسيطة، أشكالهما الموجية تتماشى بشكل متكرر، منتجة صوتاً توافقياً. النسب المعقدة تنتج تنافراً — الأشكال الموجية تتصادم، خالقة نبضات مسموعة يفسرها الأذن كتوتر.

## المزاج المتساوي: الحل الوسط الذي مكن كل المقامات

النسب النقية تعمل بشكل مثالي في مقام واحد لكنها تنتج فترات غير مضبوطة قليلاً في مقامات أخرى. للسماح بالتحويل بين المقامات، اعتمدت الموسيقى الغربية المزاج المتساوي، الذي يقسم الأوكتاف إلى 12 فترة نصف نغمية متساوية. كل نصف نغمة له نسبة تردد الجذر الـ 12 لـ 2 (تقريباً 1.0595). هذا يعني كل مقام يبدو جيداً بالتساوي. المقايضة: لا فترة ما عدا الأوكتاف مضبوطة تماماً، لكن الفروق صغيرة بما يكفي ليقبلها الأذن.

## خاتمة

الموسيقى غالباً ما توصف بأنها أكثر أشكال الفن عاطفية، لكنها أيضاً الأكثر هيكلة رياضياً. الفترات التي تحركنا — الأوكتاف المحلول، التريتون المتوتر، الخامس المريح — كلها نسب تردد يعالجها الأذن كعلاقات بين أرقام. فهم الرياضيات لا يقلل التجربة العاطفية؛ بل يعمقها، كاشفاً أن المشاعر التي تستحثها الموسيقى هي ردود على علاقات رقمية قديمة وكونية في آن واحد.`
  },
  {
    slug: "cryptography-from-caesar-to-blockchain",
    title: "كود الأمان: التطور التاريخي لأنظمة الاتصال الآمن",
    excerpt: "رحلة تاريخية من شفرات العصور القديمة إلى التشفير الحديث، متتبعة كيف حمت الرياضيات المعلومات لآلاف السنين.",
    date: "2026-04-05",
    readTime: "8 دقائق",
    category: "التكنولوجيا والأدوات",
    content: `## الحاجة القديمة للاتصال السري

الرغبة في إبقاء المعلومات خاصة قديمة قدم الاتصال نفسه. القادة العسكريون والدبلوماسيون والتجار احتاجوا دائماً لطرق لحماية رسائلهم من الاعتراض. أقدم شفرة مسجلة هي تحويل القيصر، استخدمه يوليوس قيصر للمراسلات العسكرية. كل حرف في النص العادي يُزاح بعدد ثابت من المواضع في الأبجدية. كانت كافية ضد المعترضين شبه الأميين لكن قابلة للكسر تافهة بتحليل التردد، تقنية وثقها عالم عربي الكندي في القرن التاسع.

## التطورات في العصور الوسطى وعصر النهضة

الشفرات متعددة الأبجدية، خاصة شفرة فيجينير المقدمة في القرن السادس عشر، قاومت تحليل التردد باستخدام قيم إزاحة متعددة محددة بكلمة مفتاحية. لـ 300 سنة، اعتُبرت غير قابلة للكسر. الاختراق جاء في القرن التاسع عشر عندما طور تشارلز باباج وفريدريش كاسيسكي بشكل مستقل طرقاً لتحديد طول المفتاح، وبعده يمكن كسر الشفرة عموداً بعمود. الدرس كان دائماً: الأمان من خلال الغموض مؤقت؛ الأمان من خلال الصعوبة الرياضية هو النهج المستدام الوحيد.

## القرن العشرون: الآلات والرياضيات

جلبت الحرب العالمية الثانية آلات شفراء كهروميكانيكية، أشهرها إنجيما الألمانية. تعقيدها أنتج 159 كوينتيليون تكوين ممكن. الجهد Allied في Bletchley Park، بقيادة آلان تورينغ، بنى آلة Bombe لاستغلال الأنماط المتنبأ بها في الرسائل الألمانية. أظهرت الحرب أن التشفير أصبح فرعاً للرياضيات التطبيقية، لا حرفة من طرق سرية. نتائج المعارك تتوقف على من يستطيع الحساب أسرع.

## تشفير المفتاح العام: التحول الثوري

في 1976، نشر ويتفيلد ديفي ومارتن هيلمان مفهوماً حول التشفير: بدلاً من مفتاح سري مشترك، استخدم زوجاً من المفاتيح — واحد عام، واحد خاص. خوارزمية RSA نفذت هذا المفهوم باستخدام الصعوبة الرياضية لتحليل أعداد أولية كبيرة. يمكنك نشر مفتاحك العام بحرية؛ أي شخص يمكنه تشفير رسالة لك به، لكن فقط مفتاحك الخاص يمكنه فك تشفيرها. هذا حل مشكلة توزيع المفاتيح التي ابتلت التشفير لـ 2,000 سنة.

## خاتمة

من تحويل الحروف البسيط لقيصر إلى خوارزميات مقاومة للكم، التشفير كان دائماً حواراً بين الرياضيات والطموح البشري. أمان كل حقبة بُني على أفضل رياضيات متاحة، وكلها تجاوزت في النهاية. فهم هذا التاريخ عملي أساسي — الأنظمة التي تحمي بنكك واتصالاتك وهويتك اليوم هي أحدث فصل في قصة بدأت قبل ألفي عام.`
  },
  {
    slug: "biological-clocks-and-circadian-rhythms",
    title: "الساعة الداخلية: كيف تحكم بيولوجيا الإيقاع اليومي على الطاقة اليومية وجودة النوم",
    excerpt: "علم إيقاعات الساعة البيولوجية، كيف تنظم الطاقة طوال اليوم، واستراتيجيات عملية لمواءمة جدولك مع بيولوجيتك.",
    date: "2026-03-28",
    readTime: "7 دقائق",
    category: "الصحة واللياقة",
    content: `## الساعة الرئيسية في دماغك

كل خلية بشرية لا تعمل على جدولها الخاص — بل تتبع قائداً. النواة فوق التصالبية، عنقود من حوالي 20,000 خلية عصبية في ما تحت المهاد، تعمل كساعة الجسم الرئيسية. تتلقى إشارات ضوء من عينيك وتنسق إطلاق الهرمونات وتنظيم حرارة الجسم وتوقيت دورات النوم والاستيقاظ عبر كل نظام أعضاء. هذه الساعة تعمل على دورة حوالي 24 ساعة — سirkadian، من اللاتينية circa (حوالي) وdiem (يوم).

## كيف يضبط الضوء الوتيرة

ضوء الصباح الذي يضرب خلايا متخصصة في شبكيتك يرسل إشارة تكبح إنتاج الميلاتونين وتطلق ارتفاعاً في الكورتيزول، أيقظك تدريجياً. الضوء الساطع بين 6 صباحاً و10 صباحاً ينتج أقوى تأثير ضبط للساعة. بالعكس، الضوء في الطيف الأزرق (المنبعث من الشاشات ومصابيح LED) بعد الغروب يخدع الساعة لتأخير إطلاق الميلاتونين، مزحزاً دورتك بأكملها لاحقاً. هذا هو السبب في أن استخدام الشاشة قبل النوم يرتبط بصعوبة النوم وانخفاض جودة النوم.

## سلسلة الهرمونات عبر اليوم

الكورتيزول يبلغ ذروته في أول 30-45 دقيقة بعد الاستيقاظ وينخفض تدريجياً عبر اليوم، مبلغاً أدنى نقطة له حوالي منتصف الليل. الميلاتونين يبدأ بالارتفاع 2-3 ساعات قبل وقت نومك المعتاد، محضراً الجسم للراحة. هرمون النمو يُفرض بشكل أساسي خلال النوم العميق في الثلث الأول من الليل. فهم هذه السلسلة يفسر لماذا تعمل أنشطة معينة أفضل في أوقات محددة: تدريب القوة أكثر فعالية في فترة بعد الظهر عندما تبلغ حرارة الجسم ذروتها، بينما المهام الإبداعية غالباً تتدفق أفضل في الصباح عندما الكورتيزول مرتفع.

## الأنماط الزمنية: لماذا جدول واحد لا يناسب الجميع

ساعة الجميع لا تعمل على نفس الجدول. حوالي 40% من الناس "أنواع صباحية" يستيقظون مبكراً ويبلغون الذروة في النصف الأول من اليوم. حوالي 30% "أنواع مسائية" ساعتهم تعمل لاحقاً. الـ 30% المتبقية يقعون في مكان ما في المنتصف. هذه الأنماط الزمنية جزئياً جينية. إجبار بومة ليلية على الإنتاجية في 7 صباحاً مضاد للإنتاجية البيولوجية بقدر إجبار طائر صباحي على عمل إبداعي في 10 مساءً.

## خاتمة

إيقاعك السircadian ليس تفضيلاً — بل نظام بيولوجي يحكم طاقتك وإدراكك وصحتك. مواءمة جدولك اليومي مع ساعتك الداخلية لا تتطلب مكملات مكلفة أو أجهزة. تتطلب الاتساق: تعرض منتظم للضوء، توقيت منتظم للنوم، وتوقيت منتظم للوجبات. عندما تتطابق سلوكياتك مع بيولوجيتك، تصبح الطاقة موثوقة بدلاً من شيء تطارده بالكافيين والإرادة.`
  },
  {
    slug: "the-economics-of-time-management",
    title: "الوقت كعملة: الأطر الاقتصادية التي تعظم الإنتاجية اليومية",
    excerpt: "كيف يمكن تطبيق التفكير الاقتصادي — التكلفة البديلة والعوائد الحدية والميزة المقارنة — على قرارات إدارة الوقت الشخصية.",
    date: "2026-03-20",
    readTime: "7 دقائق",
    category: "الإنتاجية",
    content: `## الوقت كمورد محدود

الوقت هو المورد الوحيد الذي لا يمكنك تصنيعه أو شراءه أو استعادته. كل ساعة تنفق على نشاط واحد هي ساعة محولة بشكل دائم عن كل نشاط آخر ممكن. هذا يجعل التكلفة البديلة — قيمة أفضل بديل تالٍ — المفهوم المركزي في اقتصاد الوقت. إذا قضيت ساعتين في تنظيف منزلك، التكلفة البديلة هي كل ما كنت ستنتجه أو تختبره في تلك الساعتين بدلاً من ذلك. التفكير بهذه المصطلحات يحول مشاعر غامضة بـ "لا يوجد وقت كافٍ" إلى مقايضات ملموسة يمكنك تقييمها.

## العوائد الحدية وقيمة الساعات المتناقصة

الساعة الأولى من العمل المركز على مشروع تنتج عادة قيمة أكبر من الساعة السادسة أو السابعة. هذا قانون تناقص العوائد الحدية المطبق على الإنتاجية الشخصية. بعد حوالي 4-5 ساعات من عمل عميق حقيقي، ينخفض الأداء المعرفي بشكل قابل للقياس — أوقات رد الفعل تتباطأ، معدلات الخطأ تتسلق، والإنتاج الإبداعي يتسطح. الدفع بعد هذه النقطة يبدو منتظماً لأنك حاضر جسدياً على مكتبك، لكن الإنتاج الحدي لكل ساعة ينخفض بشدة. التعرف على هذا المنحنى يعني جدولة أكثر أعمالك متطلباً أولاً وتوفير المهام الإدارية للنوافذ الأقل طاقة.

## الميزة المقارنة في التفويض الشخصي

المبدأ الاقتصادي للميزة المقارنة يقول إنك يجب أن تتخصص في الأنشطة حيث إنتاجيتك النسبية أعلى، حتى لو كنت تستطيع أداء مهام أخرى أفضل من شخص آخر. قد تكون أسرع في تحضير الوجبات من خدمة التوصيل، لكن لو كانت تلك الساعة يمكن أن تولد دخلاً أو تعليماً أكثر من تكلفة التوصيل، فالخيار الكفؤ هو تفويض الطبخ. هذا الإطار يساعدك على التمييز بين المهام التي تستحق وقتك والمهام التي تبدو منتظمة فقط لأنك جيد فيها.

## مغالطة التكلفة الغارقة في استثمار الوقت

علم الاقتصاد يعلم أن التكاليف الغارقة — الموارد المنفقة بالفعل — لا ينبغي أن تؤثر على القرارات المستقبلية. في إدارة الوقت، هذا يعني أن مشروعاً استثمرت فيه 50 ساعة لا ينبغي أن يتلقى تلقائياً 50 ساعة أخرى ببساطة بسبب الاستثمار السابق. السؤال دائماً: بالنظر إلى حيث أنا الآن، هل هذا أفضل استخدام للساعة القادمة؟ الاستمرار في مشروع فاشل بسبب استثمار الوقت الماضي هو أحد أكثر أخطاء إدارة الوقت شيوعاً وكلفة. الساعات الماضية ذهبت بغض النظر؛ فقط الساعات المستقبلية تحت سيطرتك.

## خاتمة

إدارة الوقت ليست عن حشو أنشطة أكثر في يومك — بل عن تخصيص ساعات محدودة لأعلى استخدامات قيمة. المفاهيم الاقتصادية مثل التكلفة البديلة والعوائد الحدية والميزة المقارنة وتكاليف المعاملات توفر إطاراً صارمًا لاتخاذ قرارات التخصيص هذه. الهدف ليس الانشغال الأقصى بل القيمة القصوى: ساعات أقل على أنشطة عائد منخفض، ساعات أكثر على العمل الذي يحرك أهدافك فعلاً، وراحة متعمدة تستعيد قدرتك للقيام بكليهما.`
  }
];
const blogArticlesByLang = {
  en: indexBySlug(enBlogArticles),
  ar: indexBySlug(arBlogArticles),
  es: indexBySlug(enBlogArticles),
  fr: indexBySlug(enBlogArticles),
  de: indexBySlug(enBlogArticles)
};
function indexBySlug(articles) {
  const dict = {};
  for (const a of articles) dict[a.slug] = a;
  return dict;
}
function getArticleBySlug(slug, lang) {
  return blogArticlesByLang[lang][slug];
}
function getArticleList(lang) {
  const list = blogArticlesByLang[lang];
  return Object.values(list);
}
function BlogPage() {
  const { t, lang } = useApp();
  const articles = getArticleList(lang);
  return /* @__PURE__ */ jsxs("div", { className: "animate-fade-in", children: [
    /* @__PURE__ */ jsxs("div", { className: "mb-8 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-8 text-center text-white sm:p-12", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold sm:text-4xl", children: t.pages.blogTitle }),
      /* @__PURE__ */ jsx("p", { className: "mx-auto mt-3 max-w-2xl text-brand-50", children: t.pages.blogSubtitle })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid gap-6 sm:grid-cols-2", children: articles.map((article) => /* @__PURE__ */ jsx(ArticleCard, { article, readMoreLabel: t.pages.readMore }, article.slug)) })
  ] });
}
function ArticleCard({ article, readMoreLabel }) {
  return /* @__PURE__ */ jsxs(
    "a",
    {
      href: `/blog/${article.slug}`,
      className: "group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 text-start transition hover:border-brand-400 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:hover:border-brand-500",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "mb-3 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400", children: [
          /* @__PURE__ */ jsx("span", { className: "rounded-full bg-brand-50 px-3 py-1 font-medium text-brand-600 dark:bg-brand-900/30 dark:text-brand-300", children: article.category }),
          /* @__PURE__ */ jsx("span", { children: article.readTime })
        ] }),
        /* @__PURE__ */ jsx("h2", { className: "mb-2 text-lg font-bold text-slate-800 transition group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400", children: article.title }),
        /* @__PURE__ */ jsx("p", { className: "mb-4 flex-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400", children: article.excerpt }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm font-medium text-brand-600 dark:text-brand-400", children: [
          readMoreLabel,
          /* @__PURE__ */ jsx("svg", { className: "h-4 w-4 transition group-hover:translate-x-1 rtl:group-hover:-translate-x-1", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 5l7 7-7 7" }) })
        ] })
      ]
    }
  );
}
function BlogArticlePage({ article }) {
  const { t, dir } = useApp();
  const renderContent = (content) => {
    const lines = content.split("\n");
    const elements = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.startsWith("## ")) {
        elements.push(
          /* @__PURE__ */ jsx("h2", { className: "mt-8 mb-4 text-2xl font-bold text-slate-800 dark:text-white", children: line.replace("## ", "") }, i)
        );
      } else if (line.startsWith("### ")) {
        elements.push(
          /* @__PURE__ */ jsx("h3", { className: "mt-6 mb-3 text-xl font-semibold text-slate-700 dark:text-slate-200", children: line.replace("### ", "") }, i)
        );
      } else if (line.trim() === "") {
        continue;
      } else {
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        const rendered = parts.map((part, j) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return /* @__PURE__ */ jsx("strong", { className: "font-semibold text-slate-700 dark:text-slate-200", children: part.slice(2, -2) }, j);
          }
          return part;
        });
        elements.push(
          /* @__PURE__ */ jsx("p", { className: "mb-4 leading-relaxed text-slate-600 dark:text-slate-300", children: rendered }, i)
        );
      }
    }
    return elements;
  };
  return /* @__PURE__ */ jsxs("div", { className: "animate-fade-in mx-auto max-w-3xl", children: [
    /* @__PURE__ */ jsxs(
      "a",
      {
        href: "/blog",
        className: "mb-6 flex items-center gap-1.5 text-sm font-medium text-brand-600 transition hover:text-brand-700 dark:text-brand-400",
        children: [
          /* @__PURE__ */ jsx("svg", { className: "h-4 w-4 flip-x", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 19l-7-7 7-7" }) }),
          t.pages.backToBlog
        ]
      }
    ),
    /* @__PURE__ */ jsxs("article", { className: "rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-6 flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400", children: [
        /* @__PURE__ */ jsx("span", { className: "rounded-full bg-brand-50 px-3 py-1 font-medium text-brand-600 dark:bg-brand-900/30 dark:text-brand-300", children: article.category }),
        /* @__PURE__ */ jsx("span", { children: article.date }),
        /* @__PURE__ */ jsx("span", { children: "·" }),
        /* @__PURE__ */ jsx("span", { children: article.readTime })
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "mb-4 text-3xl font-bold text-slate-800 dark:text-white sm:text-4xl", children: article.title }),
      /* @__PURE__ */ jsx("p", { className: "mb-8 text-lg leading-relaxed text-slate-500 dark:text-slate-400", children: article.excerpt }),
      /* @__PURE__ */ jsx("div", { className: "border-t border-slate-200 pt-6 dark:border-slate-700", children: renderContent(article.content) })
    ] })
  ] });
}
function BlogArticleContent({ article }) {
  const renderContent = (content) => {
    const lines = content.split("\n");
    const elements = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.startsWith("## ")) {
        elements.push(
          /* @__PURE__ */ jsx("h2", { className: "mt-8 mb-4 text-2xl font-bold text-slate-800 dark:text-white", children: line.replace("## ", "") }, i)
        );
      } else if (line.startsWith("### ")) {
        elements.push(
          /* @__PURE__ */ jsx("h3", { className: "mt-6 mb-3 text-xl font-semibold text-slate-700 dark:text-slate-200", children: line.replace("### ", "") }, i)
        );
      } else if (line.trim() === "") {
        continue;
      } else {
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        const rendered = parts.map((part, j) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return /* @__PURE__ */ jsx("strong", { className: "font-semibold text-slate-700 dark:text-slate-200", children: part.slice(2, -2) }, j);
          }
          return part;
        });
        elements.push(
          /* @__PURE__ */ jsx("p", { className: "mb-4 leading-relaxed text-slate-600 dark:text-slate-300", children: rendered }, i)
        );
      }
    }
    return elements;
  };
  return /* @__PURE__ */ jsxs("article", { className: "mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-10", children: [
    /* @__PURE__ */ jsxs("div", { className: "mb-6 flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400", children: [
      /* @__PURE__ */ jsx("span", { className: "rounded-full bg-brand-50 px-3 py-1 font-medium text-brand-600 dark:bg-brand-900/30 dark:text-brand-300", children: article.category }),
      /* @__PURE__ */ jsx("span", { children: article.date }),
      /* @__PURE__ */ jsx("span", { children: "·" }),
      /* @__PURE__ */ jsx("span", { children: article.readTime })
    ] }),
    /* @__PURE__ */ jsx("h2", { className: "mb-4 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl", children: article.title }),
    /* @__PURE__ */ jsx("p", { className: "mb-8 text-lg leading-relaxed text-slate-500 dark:text-slate-400", children: article.excerpt }),
    /* @__PURE__ */ jsx("div", { className: "border-t border-slate-200 pt-6 dark:border-slate-700", children: renderContent(article.content) })
  ] });
}
function LegalPage({ content }) {
  const { t } = useApp();
  return /* @__PURE__ */ jsxs("div", { className: "animate-fade-in mx-auto max-w-3xl", children: [
    /* @__PURE__ */ jsxs(
      "a",
      {
        href: "/",
        className: "mb-6 flex items-center gap-1.5 text-sm font-medium text-brand-600 transition hover:text-brand-700 dark:text-brand-400",
        children: [
          /* @__PURE__ */ jsx("svg", { className: "h-4 w-4 flip-x", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 19l-7-7 7-7" }) }),
          content.title
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-10", children: [
      /* @__PURE__ */ jsx("h1", { className: "mb-2 text-3xl font-bold text-slate-800 dark:text-white sm:text-4xl", children: content.title }),
      /* @__PURE__ */ jsxs("p", { className: "mb-8 text-sm text-slate-500 dark:text-slate-400", children: [
        t.pages.lastUpdated,
        ": ",
        content.lastUpdated
      ] }),
      /* @__PURE__ */ jsx("div", { className: "space-y-8", children: content.sections.map((section, i) => /* @__PURE__ */ jsxs("section", { children: [
        /* @__PURE__ */ jsx("h2", { className: "mb-3 text-xl font-bold text-slate-700 dark:text-slate-200", children: section.heading }),
        /* @__PURE__ */ jsx("p", { className: "leading-relaxed text-slate-600 dark:text-slate-300", children: section.body })
      ] }, i)) })
    ] })
  ] });
}
const WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";
async function sendContactMessage(data) {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `Calculator Pro contact: ${data.subject}`,
      from_name: data.name,
      email: data.email,
      name: data.name,
      message: data.message
    })
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !(body == null ? void 0 : body.success)) {
    throw new Error("Message delivery failed");
  }
}
function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sendError, setSendError] = useState(null);
  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "الرجاء إدخال اسمك";
    if (!form.email.trim()) {
      newErrors.email = "الرجاء إدخال بريدك الإلكتروني";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "البريد الإلكتروني غير صالح";
    }
    if (!form.subject.trim()) newErrors.subject = "الرجاء إدخال الموضوع";
    if (!form.message.trim()) {
      newErrors.message = "الرجاء إدخال رسالتك";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "الرسالة قصيرة جداً (10 أحرف على الأقل)";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSendError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      await sendContactMessage(form);
      setSubmitted(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setSendError("تعذر إرسال رسالتك الآن. يرجى المحاولة مرة أخرى لاحقاً.");
    } finally {
      setSubmitting(false);
    }
  };
  const fieldClass = (field) => `w-full rounded-lg border bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:ring-2 dark:bg-slate-700 dark:text-white ${errors[field] ? "border-red-400 focus:border-red-500 focus:ring-red-200" : "border-slate-200 focus:border-brand-500 focus:ring-brand-200 dark:border-slate-600"}`;
  return /* @__PURE__ */ jsx("div", { className: "animate-fade-in mx-auto max-w-2xl", children: /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8", children: [
    /* @__PURE__ */ jsx("h1", { className: "mb-2 text-3xl font-bold text-slate-800 dark:text-white", children: "اتصل بنا" }),
    /* @__PURE__ */ jsx("p", { className: "mb-2 text-slate-500 dark:text-slate-400", children: "نرحب بأسئلتك واقتراحاتك وملاحظاتك. املأ النموذج أدناه وسنرد عليك في أقرب وقت ممكن." }),
    /* @__PURE__ */ jsxs("p", { className: "mb-8 text-sm text-slate-600 dark:text-slate-300", children: [
      "أو راسلنا مباشرة على:",
      " ",
      /* @__PURE__ */ jsx("a", { href: "mailto:contact@calculatorpro.world", className: "font-medium text-brand-600 underline underline-offset-2 transition hover:text-brand-700 dark:text-brand-400", children: "contact@calculatorpro.world" })
    ] }),
    submitted ? /* @__PURE__ */ jsxs("div", { className: "rounded-xl border border-green-200 bg-green-50 p-6 text-center dark:border-green-800 dark:bg-green-900/20", children: [
      /* @__PURE__ */ jsx("svg", { className: "mx-auto mb-3 h-12 w-12 text-green-500", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" }) }),
      /* @__PURE__ */ jsx("h3", { className: "mb-1 text-lg font-bold text-green-700 dark:text-green-300", children: "تم إرسال رسالتك بنجاح!" }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-green-600 dark:text-green-400", children: "شكراً لتواصلك معنا. سنرد عليك في أقرب وقت ممكن." }),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => setSubmitted(false),
          className: "mt-4 rounded-lg bg-green-600 px-6 py-2 text-sm font-semibold text-white transition hover:bg-green-700",
          children: "إرسال رسالة أخرى"
        }
      )
    ] }) : /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", dir: "rtl", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: "الاسم" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "text",
            value: form.name,
            onChange: (e) => setForm({ ...form, name: e.target.value }),
            className: fieldClass("name"),
            placeholder: "اسمك الكامل"
          }
        ),
        errors.name && /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-red-500", children: errors.name })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: "البريد الإلكتروني" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "email",
            value: form.email,
            onChange: (e) => setForm({ ...form, email: e.target.value }),
            className: fieldClass("email"),
            placeholder: "example@email.com",
            dir: "ltr"
          }
        ),
        errors.email && /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-red-500", children: errors.email })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: "الموضوع" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "text",
            value: form.subject,
            onChange: (e) => setForm({ ...form, subject: e.target.value }),
            className: fieldClass("subject"),
            placeholder: "موضوع رسالتك"
          }
        ),
        errors.subject && /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-red-500", children: errors.subject })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300", children: "الرسالة" }),
        /* @__PURE__ */ jsx(
          "textarea",
          {
            value: form.message,
            onChange: (e) => setForm({ ...form, message: e.target.value }),
            rows: 5,
            className: fieldClass("message"),
            placeholder: "اكتب رسالتك هنا..."
          }
        ),
        errors.message && /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-red-500", children: errors.message })
      ] }),
      sendError && /* @__PURE__ */ jsx("div", { role: "alert", className: "rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300", children: sendError }),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "submit",
          disabled: submitting,
          className: "w-full rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60",
          children: submitting ? "جاري الإرسال..." : "إرسال الرسالة"
        }
      )
    ] })
  ] }) });
}
const STORAGE_KEY = "cookie-consent";
function CookieConsentBanner() {
  const { t, dir } = useApp();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);
  const handleChoice = (choice) => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
    }
    setVisible(false);
  };
  if (!visible) return null;
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: "fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur-sm shadow-lg dark:border-slate-700 dark:bg-slate-900/95",
      role: "dialog",
      "aria-label": "Cookie consent",
      children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6", children: [
        /* @__PURE__ */ jsxs("p", { className: "text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:max-w-2xl", children: [
          t.cookie.message,
          " ",
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "/privacy",
              className: "font-medium text-brand-600 underline underline-offset-2 transition hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300",
              children: t.cookie.privacyLink
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex shrink-0 flex-col gap-2 sm:flex-row", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => handleChoice("declined"),
              className: "rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800",
              children: t.cookie.decline
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => handleChoice("accepted"),
              className: "rounded-lg bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700",
              children: t.cookie.acceptAll
            }
          )
        ] })
      ] })
    }
  );
}
const enPrivacyPolicy = {
  title: "Privacy Policy",
  lastUpdated: "November 18, 2026",
  sections: [
    {
      heading: "Introduction",
      body: "At CalculatorPro, we take your privacy seriously. This policy explains how we collect, use, and protect your information when you use our website. By using this site, you agree to the practices described in this policy."
    },
    {
      heading: "Information We Collect",
      body: "We collect two types of information: information you provide voluntarily, such as your name and email when filling out the contact form, and information collected automatically, such as your IP address, browser type, operating system, the pages you visit, and the duration of your visit. We do not collect sensitive information such as credit card numbers or ID numbers."
    },
    {
      heading: "How We Use Your Information",
      body: "We use the collected information to improve the user experience on our website, to respond to your inquiries and messages via the contact form, to analyze site usage and improve content and services, and to ensure site security and prevent fraud and unauthorized use."
    },
    {
      heading: "Cookies",
      body: "Our website uses cookies to enhance your browsing experience. Cookies are small text files stored on your device to remember your preferences, such as your selected language and display mode. You can disable cookies in your browser settings, but this may affect some functionality of the site."
    },
    {
      heading: "Google AdSense and the DoubleClick DART Cookie",
      body: "This site displays advertisements served by Google AdSense, a third-party advertising vendor. Google AdSense uses the DoubleClick DART cookie to serve ads to users based on their previous visits to this site and other sites on the internet. The DART cookie enables Google to serve personalized ads based on your interests and browsing history. Users may opt out of personalized advertising by visiting Google Ads Settings at ads.google.com/settings/ads or by visiting www.aboutads.info/choices to manage opt-outs across multiple advertising networks. For more information about how Google uses data, visit policies.google.com/technologies/partner-sites."
    },
    {
      heading: "Disclosure of Data to Third Parties",
      body: "We do not sell or rent your personal information to third parties. We may share aggregated, non-identifiable information with analytics partners to improve our services. We may disclose your information if required by law or if we believe in good faith that disclosure is necessary to protect our rights or the safety of our users."
    },
    {
      heading: "Data Security",
      body: "We take reasonable security measures to protect your information from unauthorized access, modification, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, so we cannot guarantee absolute security."
    },
    {
      heading: "Your Rights",
      body: "You have the right to access, correct, or delete your personal information stored with us. To exercise these rights, contact us via the contact form on our site. We will respond to your request within 30 days."
    },
    {
      heading: "Changes to This Policy",
      body: 'We may update this privacy policy from time to time. We will post any changes on this page with an updated "Last updated" date above. We recommend you review this page periodically to stay informed of any changes.'
    },
    {
      heading: "Contact Us",
      body: "If you have any questions about this privacy policy, you can contact us via the Contact Us page on our site. We strive to respond to all inquiries as soon as possible."
    }
  ]
};
const enTermsOfService = {
  title: "Terms of Service",
  lastUpdated: "November 18, 2026",
  sections: [
    {
      heading: "Introduction",
      body: "Welcome to CalculatorPro. By using our website, you agree to abide by the following terms and conditions. If you do not agree with any of these terms, please do not use the site."
    },
    {
      heading: "Service Description",
      body: "CalculatorPro offers free online calculation tools including Age Calculator, GPA Calculator, BMI Calculator, Mortgage Calculator, Compound Interest Calculator, Loan Calculator, Calories Calculator, and Geometry Calculator. All tools are available free of charge for personal, non-commercial use."
    },
    {
      heading: "Use of the Site",
      body: "You agree to use the site for legitimate purposes only and not in a way that may harm or disrupt the site. Use of the site tools for commercial purposes without prior permission is not permitted. Unauthorized access to site systems or databases is not permitted."
    },
    {
      heading: "Intellectual Property",
      body: "All content on this site, including text, designs, logos, and code, is the property of CalculatorPro and is protected by intellectual property laws. Copying or redistributing site content without prior written permission is not permitted."
    },
    {
      heading: "Disclaimer",
      body: "Calculator results are provided for informational purposes only and are not financial, medical, or legal advice. The results are mathematically accurate but do not take your personal circumstances into account. For financial advice, consult a licensed financial advisor. For medical advice, consult a qualified physician. We assume no responsibility for decisions you make based on our calculator results."
    },
    {
      heading: "Advertisements",
      body: "The site displays advertisements from third parties such as Google AdSense to cover operational costs. We do not control the content of displayed ads and do not guarantee the accuracy of advertised products or services. Clicking on ads may take you to external sites that we do not control."
    },
    {
      heading: "External Links",
      body: "The site may contain links to external websites. We do not control the content or practices of these sites and are not responsible for their privacy policies or content. A link does not imply our endorsement of the linked site."
    },
    {
      heading: "Limitation of Liability",
      body: 'The site and services are provided "as is" without any express or implied warranties. We are not liable for any direct, indirect, incidental, or consequential damages arising from your use of or inability to use the site.'
    },
    {
      heading: "Changes to Terms",
      body: "We reserve the right to modify these terms at any time. Changes take effect immediately upon posting on this page. Your continued use of the site after changes means you agree to the modified terms."
    },
    {
      heading: "Governing Law",
      body: "These terms are governed by the laws applicable in the country where the site is operated. Any dispute arising from the use of the site is resolved in accordance with these laws."
    },
    {
      heading: "Contact Us",
      body: "For any questions about the terms of service, contact us via the Contact Us page on our site."
    }
  ]
};
const enAboutUs = {
  title: "About Us",
  lastUpdated: "November 18, 2026",
  sections: [
    {
      heading: "Our Vision",
      body: "At CalculatorPro, we believe that accurate calculation tools should be accessible to everyone, for free and in every language. Our vision is to become the go-to reference for users worldwide who need fast, accurate, and reliable calculation tools, without the need to install apps or pay subscriptions. We strive to make financial, health, and academic mathematics understandable and accessible to everyone, regardless of their background or language."
    },
    {
      heading: "Our Mission",
      body: "Our mission is to simplify the everyday calculations that everyone needs. Whether you are a student calculating your GPA, a family planning to buy a home, or a person tracking their health and weight, we provide accurate, easy-to-use tools that save time and give you confidence in your decisions. Each of our calculators is carefully designed to be intuitive, fast, and works in your native language."
    },
    {
      heading: "What We Offer",
      body: "We offer eight specialized calculators covering the widest range of everyday needs: Age & Date Calculator with Hijri-Gregorian converter, GPA Calculator for students, BMI & Ideal Weight Calculator, Mortgage Calculator with full amortization schedule, Compound Interest Calculator for long-term investing, general Loan Calculator, Calories & Macro Calculator, and Geometry Calculator. All tools support five languages: Arabic, English, Spanish, French, and German."
    },
    {
      heading: "Why CalculatorPro?",
      body: "There are many calculators on the internet, but what sets us apart is attention to detail. Each of our calculators does not just give you the final number — it explains the mathematical formula, provides practical examples, and shares expert tips. We add rich educational content under each calculator to help you understand what you are calculating and why. We fully support the Arabic language with right-to-left layout, making the experience natural for Arabic users. Our site is fast, responsive, and works on all devices."
    },
    {
      heading: "Our Commitment to Quality",
      body: "We are committed to providing accurate and up-to-date content. All mathematical formulas and equations used in our calculators are reviewed to ensure accuracy. We regularly update the educational content and blog with new articles covering financial, health, and mathematical topics. We welcome your feedback and suggestions for improving the site, which you can send via the contact page."
    },
    {
      heading: "Reach Us",
      body: "We are happy to hear from you for any reason: a question, suggestion, bug report, or just a word of thanks. Use the contact form on the Contact Us page and we will get back to you as soon as possible. Our team reads every message and takes every piece of feedback into consideration to improve your experience."
    }
  ]
};
const arPrivacyPolicy = {
  title: "سياسة الخصوصية",
  lastUpdated: "18 نوفمبر 2026",
  sections: [
    {
      heading: "مقدمة",
      body: "نحن في CalculatorPro نولي أهمية قصوى لخصوصية مستخدمينا. توضح هذه السياسة كيف نجمع المعلومات ونستخدمها ونحميها عند استخدامك لموقعنا. باستخدامك للموقع، فإنك توافق على الممارسات الموضحة في هذه السياسة."
    },
    {
      heading: "المعلومات التي نجمعها",
      body: "نجمع نوعين من المعلومات: المعلومات التي تقدمها طوعاً مثل اسمك وبريدك الإلكتروني عند ملء نموذج الاتصال، والمعلومات المجمعة تلقائياً مثل عنوان IP ونوع المتصفح ونظام التشغيل وصفحاتك التي تزورها ومدة زيارتك. لا نجمع أي معلومات حساسة مثل أرقام بطاقات الائتمان أو أرقام الهوية."
    },
    {
      heading: "كيف نستخدم معلوماتك",
      body: "نستخدم المعلومات المجمعة لتحسين تجربة المستخدم في موقعنا، وللرد على استفساراتك ورسائلك عبر نموذج الاتصال، ولتحليل استخدام الموقع وتحسين محتواه وخدماته، ولضمان أمن الموقع ومنع الاحتيال والاستخدام غير المصرح به."
    },
    {
      heading: "ملفات تعريف الارتباط (Cookies)",
      body: "يستخدم موقعنا ملفات تعريف الارتباط لتحسين تجربة التصفح. ملفات تعريف الارتباط هي ملفات نصية صغيرة تُخزن على جهازك لتذكر تفضيلاتك مثل اللغة المختارة ووضع العرض. يمكنك تعطيل ملفات تعريف الارتباط في إعدادات متصفحك، لكن ذلك قد يؤثر على بعض وظائف الموقع."
    },
    {
      heading: "Google AdSense وملف تعريف الارتباط DoubleClick DART",
      body: "يعرض هذا الموقع إعلانات تقدمها Google AdSense، وهي شركة إعلانية تابعة لطرف ثالث. تستخدم Google AdSense ملف تعريف الارتباط DoubleClick DART لعرض الإعلانات للمستخدمين بناءً على زياراتهم السابقة لهذا الموقع ومواقع أخرى على الإنترنت. يتيح ملف تعريف الارتباط DART لـ Google عرض إعلانات مخصصة بناءً على اهتماماتك وسجل التصفح. يمكن للمستخدمين إلغاء الاشتراك في الإعلانات المخصصة من خلال زيارة إعدادات إعلانات Google على ads.google.com/settings/ads أو من خلال زيارة www.aboutads.info/choices لإدارة عمليات إلغاء الاشتراك عبر شبكات إعلانية متعددة. لمزيد من المعلومات حول كيفية استخدام Google للبيانات، تفضل بزيارة policies.google.com/technologies/partner-sites."
    },
    {
      heading: "الإفصاح عن البيانات للأطراف الثالثة",
      body: "لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلومات مجمعة وغير محددة الهوية مع شركاء تحليليين لتحسين خدماتنا. قد نكشف عن معلوماتك إذا طلب منا ذلك قانونياً أو إذا اعتقدنا بحسن نية أن الكشف ضروري لحماية حقوقنا أو سلامة مستخدمينا."
    },
    {
      heading: "أمن البيانات",
      body: "نتخذ تدابير أمنية معقولة لحماية معلوماتك من الوصول غير المصرح به أو التعديل أو الإفصاح أو الإتلاف. ومع ذلك، لا يمكن ضمان أمن أي طريقة نقل عبر الإنترنت أو تخزين إلكتروني بنسبة 100%، لذلك لا يمكننا ضمان الأمن المطلق."
    },
    {
      heading: "حقوقك",
      body: "لديك الحق في الوصول إلى معلوماتك الشخصية المخزنة لدينا وتصحيحها أو حذفها. لطلب ممارسة هذه الحقوق، اتصل بنا عبر نموذج الاتصال في موقعنا. سنستجيب لطلبك خلال 30 يوماً."
    },
    {
      heading: "التغييرات على هذه السياسة",
      body: 'قد نُحدّث سياسة الخصوصية من وقت لآخر. سننشر أي تغييرات على هذه الصفحة مع تحديث تاريخ "آخر تحديث" أعلاه. ننصحك بمراجعة هذه الصفحة دورياً للبقاء على اطلاع بأي تغييرات.'
    },
    {
      heading: "الاتصال بنا",
      body: 'إذا كان لديك أي أسئلة حول سياسة الخصوصية، يمكنك الاتصال بنا عبر صفحة "اتصل بنا" في موقعنا. نسعى للرد على جميع الاستفسارات في أقرب وقت ممكن.'
    }
  ]
};
const arTermsOfService = {
  title: "شروط الاستخدام",
  lastUpdated: "18 نوفمبر 2026",
  sections: [
    {
      heading: "مقدمة",
      body: "مرحباً بك في CalculatorPro. باستخدامك لموقعنا، فإنك توافق على الالتزام بالشروط والأحكام التالية. إذا كنت لا توافق على أي من هذه الشروط، فيرجى عدم استخدام الموقع."
    },
    {
      heading: "وصف الخدمة",
      body: "يقدم CalculatorPro أدوات حساب مجانية عبر الإنترنت تشمل حاسبة العمر، حاسبة المعدل التراكمي، حاسبة مؤشر كتلة الجسم، حاسبة الرهن العقاري، حاسبة الفائدة المركبة، حاسبة القروض، حاسبة السعرات الحرارية، وحاسبة الأشكال الهندسية. جميع الأدوات متاحة مجاناً للاستخدام الشخصي وغير التجاري."
    },
    {
      heading: "استخدام الموقع",
      body: "تتعهد باستخدام الموقع لأغراض مشروعة فقط وعدم استخدامه بطريقة قد تضر بالموقع أو تعطله. لا يُسمح باستخدام أدوات الموقع لأغراض تجارية دون إذن مسبق. لا يُسمح بمحاولة الوصول غير المصرح به إلى أنظمة الموقع أو قواعد بياناته."
    },
    {
      heading: "الملكية الفكرية",
      body: "جميع المحتويات في الموقع بما في ذلك النصوص والتصاميم والشعارات والأكواد البرمجية هي ملك CalculatorPro ومحمية بموجب قوانين الملكية الفكرية. لا يُسمح بنسخ أو إعادة توزيع محتوى الموقع دون إذن كتابي مسبق."
    },
    {
      heading: "إخلاء المسؤولية",
      body: "تُقدم نتائج الحواسب لأغراض معلوماتية فقط وليست نصيحة مالية أو طبية أو قانونية. النتائج دقيقة رياضياً لكنها لا تأخذ في الاعتبار ظروفك الشخصية. للحصول على نصيحة مالية، استشر مستشاراً مالياً مرخصاً. للحصول على نصيحة طبية، استشر طبيباً مختصاً. لا نتحمل أي مسؤولية عن قرارات تتخذها بناءً على نتائج حواسبنا."
    },
    {
      heading: "الإعلانات",
      body: "يعرض الموقع إعلانات من أطراف ثالثة مثل Google AdSense لتغطية تكاليف التشغيل. لا نتحكم في محتوى الإعلانات المعروضة ولا نضمن دقة المنتجات أو الخدمات المعلن عنها. النقر على الإعلانات قد ينقلك إلى مواقع خارجية لا نتحكم فيها."
    },
    {
      heading: "الروابط الخارجية",
      body: "قد يحتوي الموقع على روابط إلى مواقع خارجية. لا نتحكم في محتوى أو ممارسات هذه المواقع ولا نتحمل مسؤولية سياسات الخصوصية أو المحتوى الخاص بها. وجود رابط لا يعني تأييدنا للموقع المرتبط."
    },
    {
      heading: "حدود المسؤولية",
      body: 'يُقدم الموقع والخدمات "كما هو" دون أي ضمانات صريحة أو ضمنية. لا نتحمل مسؤولية أي أضرار مباشرة أو غير مباشرة أو عرضية أو تبعية تنشأ عن استخدامك للموقع أو عدم قدرتك على استخدامه.'
    },
    {
      heading: "التعديلات على الشروط",
      body: "نحتفظ بالحق في تعديل هذه الشروط في أي وقت. تسري التعديلات فور نشرها على هذه الصفحة. استمرارك في استخدام الموقع بعد التعديلات يعني موافقتك على الشروط المعدلة."
    },
    {
      heading: "القانون المطبق",
      body: "تخضع هذه الشروط للقوانين المطبقة في بلد تشغيل الموقع. أي نزاع ينشأ عن استخدام الموقع يُحل وفقاً لهذه القوانين."
    },
    {
      heading: "الاتصال بنا",
      body: 'لأي أسئلة حول شروط الاستخدام، اتصل بنا عبر صفحة "اتصل بنا" في موقعنا.'
    }
  ]
};
const arAboutUs = {
  title: "من نحن",
  lastUpdated: "18 نوفمبر 2026",
  sections: [
    {
      heading: "رؤيتنا",
      body: "في CalculatorPro، نؤمن بأن الأدوات الحسابية الدقيقة يجب أن تكون في متناول الجميع، مجاناً وبكل لغة. رؤيتنا هي أن نصبح المرجع الأول للمستخدمين حول العالم الذين يحتاجون إلى أدوات حساب سريعة ودقيقة وموثوقة، دون الحاجة لتثبيت تطبيقات أو دفع اشتراكات. نسعى لجعل الرياضيات المالية والصحية والأكاديمية مفهومة ومتاحة لكل شخص، بصرف النظر عن خلفيته أو لغته."
    },
    {
      heading: "رسالتنا",
      body: "رسالتنا هي تبسيط الحسابات اليومية التي يحتاجها كل شخص. سواء كنت طالباً يحسب معدله التراكمي، أو أسرة تخطط لشراء منزل، أو شخصاً يتابع صحته ووزنه، نقدم لك أدوات دقيقة وسهلة الاستخدام تختصر الوقت وتمنحك الثقة في قراراتك. كل حاسبة لدينا مصممة بعناية لتكون بديهية وسريعة وتعمل بلغتك الأم."
    },
    {
      heading: "ما نقدمه",
      body: "نقدم ثماني حواسب متخصصة تغطي أوسع نطاق من الاحتياجات اليومية: حاسبة العمر والتاريخ مع محول هجري-ميلادي، حاسبة المعدل التراكمي للطلاب، حاسبة مؤشر كتلة الجسم والوزن المثالي، حاسبة الرهن العقاري مع جدول إطفاء كامل، حاسبة الفائدة المركبة للاستثمار طويل الأجل، حاسبة القروض العامة، حاسبة السعرات الحرارية والعناصر الغذائية، وحاسبة الأشكال الهندسية. جميع الأدوات تدعم خمس لغات: العربية والإنجليزية والإسبانية والفرنسية والألمانية."
    },
    {
      heading: "لماذا CalculatorPro؟",
      body: "هناك الكثير من الحواسب على الإنترنت، لكن ما يميزنا هو الاهتمام بالتفاصيل. كل حاسبة لدينا لا تعطيك الرقم النهائي فقط، بل تشرح لك الصيغة الرياضية وتقدم أمثلة عملية ونصائح خبراء. نضيف محتوى تعليمياً غنياً تحت كل حاسبة لمساعدتك على فهم ما تحسبه ولماذا. ندعم اللغة العربية بشكل كامل مع تخطيط من اليمين إلى اليسار، مما يجعل التجربة طبيعية للمستخدم العربي. موقعنا سريع ومتجاوب ويعمل على جميع الأجهزة."
    },
    {
      heading: "التزامنا بالجودة",
      body: "نلتزم بتقديم محتوى دقيق ومحدث. تُراجع جميع الصيغ الرياضية والمعادلات المستخدمة في حواسبنا للتأكد من دقتها. نُحدّث المحتوى التعليمي والمدونة بانتظام بمقالات جديدة تغطي مواضيع مالية وصحية ورياضية. نرحب بملاحظاتك واقتراحاتك لتحسين الموقع، ويمكنك إرسالها عبر صفحة الاتصال."
    },
    {
      heading: "الوصول إلينا",
      body: 'يسعدنا تواصلك معنا لأي سبب: سؤال، اقتراح، تقرير خطأ، أو مجرد كلمة شكر. استخدم نموذج الاتصال في صفحة "اتصل بنا" وسنرد عليك في أقرب وقت ممكن. فريقنا يقرأ كل رسالة ويأخذ كل ملاحظة بعين الاعتبار لتحسين تجربتك.'
    }
  ]
};
const enDisclaimer = {
  title: "Disclaimer",
  lastUpdated: "November 18, 2026",
  sections: [
    {
      heading: "General Information Only",
      body: "All calculators and content on CalculatorPro are provided for general informational and educational purposes only. They do not constitute professional advice of any kind. While our results are mathematically accurate based on the inputs you provide, they are estimates that do not account for your personal circumstances, and they should never be treated as a substitute for advice from a qualified professional."
    },
    {
      heading: "Not Medical or Health Advice",
      body: "The BMI Calculator, Calorie & Macro Calculator, and all health-related content are provided for informational purposes only. They are not medical advice and are not a substitute for consultation with a qualified physician, registered dietitian, or other licensed healthcare provider. BMI in particular is a screening tool with known limitations: it does not distinguish muscle from fat and may misclassify athletes, older adults, and pregnant women. Always consult a healthcare professional before starting a diet, exercise program, or weight-loss plan, or before making decisions based on any health metric produced by this site."
    },
    {
      heading: "Not Financial Advice",
      body: "The Mortgage Calculator, Loan Calculator, Compound Interest Calculator, and all finance-related content are provided for educational purposes only. They are not financial, investment, tax, or legal advice, and using them does not create an advisor-client relationship of any kind. Calculated payments, interest totals, and investment projections are estimates based on the figures you enter and assumptions such as a fixed interest rate; actual results will vary due to fees, taxes, market fluctuations, and lender terms. Before making any borrowing, investing, or home-purchase decision, consult a licensed financial advisor, accountant, or other qualified professional who can evaluate your complete situation."
    },
    {
      heading: "No Liability for Decisions Based on Results",
      body: "CalculatorPro assumes no responsibility or liability for any loss, damage, or inconvenience arising from decisions made, or actions taken, based on the results or content of this site. Your use of the calculators is entirely at your own risk. If you rely on a result, you do so at your own discretion and should verify it independently before acting on it."
    },
    {
      heading: "Accuracy and Availability",
      body: "We review our formulas carefully and update content regularly, but we do not warrant that any calculation, article, or tool is complete, accurate, or free of errors, nor that the site will always be available or uninterrupted. Content may change without notice."
    },
    {
      heading: "Questions",
      body: "If you are unsure whether a result applies to your situation, ask us via the Contact Us page — or, better, consult an appropriately licensed professional in the relevant field."
    }
  ]
};
const arDisclaimer = {
  title: "إخلاء مسؤولية",
  lastUpdated: "18 نوفمبر 2026",
  sections: [
    {
      heading: "معلومات عامة فقط",
      body: "جميع الحواسب والمحتوى في CalculatorPro مقدم لأغراض المعلومات والتعليم العام فقط، ولا يشكل بأي حال استشارة مهنية. ورغم أن نتائجنا دقيقة رياضياً بناءً على البيانات التي تدخلها، فهي تقديرات لا تأخذ ظروفك الشخصية في الاعتبار، ولا ينبغي أبداً اعتبارها بديلاً عن استشارة مختص مؤهل."
    },
    {
      heading: "ليست نصيحة طبية أو صحية",
      body: "حاسبة مؤشر كتلة الجسم وحاسبة السعرات والعناصر الغذائية وكل المحتوى الصحي تُقدم لأغراض معلوماتية فقط. وهي ليست نصيحة طبية ولا بديلاً عن استشارة طبيب مؤهل أو أخصائي تغذية مسجل أو أي مقدم رعاية صحية مرخص. مؤشر كتلة الجسم تحديداً أداة فرز لها حدود معروفة: فهو لا يميز بين العضلات والدهون وقد يصنف الرياضيين وكبار السن والحوامل بشكل خاطئ. استشر دائماً مختصاً في الرعاية الصحية قبل بدء أي نظام غذائي أو برنامج تمارين أو خطة لإنقاص الوزن، أو قبل اتخاذ أي قرار بناءً على أي مؤشر صحي ينتج عن هذا الموقع."
    },
    {
      heading: "ليست نصيحة مالية",
      body: "حاسبة الرهن العقاري وحاسبة القروض وحاسبة الفائدة المركبة وكل المحتوى المالي تُقدم لأغراض تعليمية فقط. وهي ليست استشارة مالية أو استثمارية أو ضريبية أو قانونية، ولا ينشأ عن استخدامها أي علاقة مع مستشار مالي. الدفعات المحسوبة وإجماليات الفائدة وتوقعات الاستثمار تقديرات مبنية على الأرقام التي تدخلها وافتراضات مثل سعر الفائدة الثابت؛ وستختلف النتائج الفعلية بسبب الرسوم والضرائب وتقلبات السوق وشروط المُقرض. قبل اتخاذ أي قرار بشأن الاقتراض أو الاستثمار أو شراء منزل، استشر مستشاراً مالياً مرخصاً أو محاسباً أو أي مختص مؤهل يمكنه تقييم وضعك الكامل."
    },
    {
      heading: "لا مسؤولية عن القرارات المبنية على النتائج",
      body: "لا يتحمل CalculatorPro أي مسؤولية عن أي خسارة أو ضرر أو إزعاج ينشأ عن قرارات تُتخذ أو إجراءات تُت بناءً على نتائج أو محتوى هذا الموقع. استخدامك للحسابات يقع على مسؤوليتك الخاصة بالكامل. إذا اعتمدت على نتيجة ما، فذلك بتقديرك الخاص وعليك التحقق منها بشكل مستقل قبل التصرف بناءً عليها."
    },
    {
      heading: "الدقة والتوفر",
      body: "نراجع صيغنا بعناية ونحدث المحتوى بانتظام، لكننا لا نضمن أن أي حساب أو مقال أو أداة كاملة أو خالية من الأخطاء، ولا أن الموقع سيكون متاحاً دائماً دون انقطاع. قد يتغير المحتوى دون إشعار مسبق."
    },
    {
      heading: "استفسارات",
      body: "إذا لم تكن متأكداً من مدى ملاءمة أي نتيجة لوضعك، اسألنا عبر صفحة الاتصال بنا — أو الأفضل من ذلك، استشر مختصاً مرخصاً في المجال المعني."
    }
  ]
};
const legalByLang = {
  en: { privacyPolicy: enPrivacyPolicy, termsOfService: enTermsOfService, aboutUs: enAboutUs, disclaimer: enDisclaimer },
  ar: { privacyPolicy: arPrivacyPolicy, termsOfService: arTermsOfService, aboutUs: arAboutUs, disclaimer: arDisclaimer },
  es: { privacyPolicy: enPrivacyPolicy, termsOfService: enTermsOfService, aboutUs: enAboutUs, disclaimer: enDisclaimer },
  fr: { privacyPolicy: enPrivacyPolicy, termsOfService: enTermsOfService, aboutUs: enAboutUs, disclaimer: enDisclaimer },
  de: { privacyPolicy: enPrivacyPolicy, termsOfService: enTermsOfService, aboutUs: enAboutUs, disclaimer: enDisclaimer }
};
function getLegalContent(type, lang) {
  return legalByLang[lang][type];
}
const SITE_URL = "https://calculatorpro.world";
const TRACKING_PARAMS = [
  "ref",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "fbclid",
  "gclid"
];
function stripTrackingParams(search) {
  const params = new URLSearchParams(search);
  let removed = false;
  for (const key of TRACKING_PARAMS) {
    if (params.has(key)) {
      params.delete(key);
      removed = true;
    }
  }
  const qs = params.toString();
  return { search: qs ? `?${qs}` : "", removed };
}
function normalizeCanonicalPath(rawPathname) {
  let path = rawPathname.replace(/\/+$/, "");
  if (!path) return "/";
  if (path === "/blog" || path === "/blog/index.html") return "/blog/";
  if (path.startsWith("/blog/") && !path.endsWith(".html")) path += ".html";
  if (path === "/privacy" || path === "/terms" || path === "/about") path += ".html";
  return path;
}
function canonicalPathForRoute(route) {
  switch (route.name) {
    case "home":
      return "/";
    case "blog":
      return "/blog/";
    case "blog-article":
      return `/blog/${route.slug}.html`;
    case "privacy":
      return "/privacy.html";
    case "terms":
      return "/terms.html";
    case "about":
      return "/about.html";
    case "disclaimer":
      return "/disclaimer";
    case "contact":
      return "/contact";
    case "calculator":
      return normalizeCanonicalPath(calculatorPath(route.id));
  }
}
function canonicalUrl(pathname, search = "") {
  const { search: cleanSearch } = stripTrackingParams(search);
  return `${SITE_URL}${normalizeCanonicalPath(pathname)}${cleanSearch ? cleanSearch : ""}`;
}
function upsertMetaProperty(property, content) {
  let meta = document.querySelector(`meta[property="${property}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("property", property);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}
function setCanonical(rawPathname, search = "") {
  const url = canonicalUrl(rawPathname, search);
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
  upsertMetaProperty("og:url", url);
  return url;
}
function cleanAddressBar() {
  const { search, removed } = stripTrackingParams(window.location.search);
  if (!removed) return;
  window.history.replaceState({}, "", window.location.pathname + search + window.location.hash);
}
function CalculatorView({ id }) {
  switch (id) {
    case "age":
      return /* @__PURE__ */ jsx(AgeCalculator, {});
    case "gpa":
      return /* @__PURE__ */ jsx(GPACalculator, {});
    case "bmi":
      return /* @__PURE__ */ jsx(BMICalculator, {});
    case "mortgage":
      return /* @__PURE__ */ jsx(MortgageCalculator, {});
    case "compound":
      return /* @__PURE__ */ jsx(CompoundCalculator, {});
    case "loan":
      return /* @__PURE__ */ jsx(LoanCalculator, {});
    case "calories":
      return /* @__PURE__ */ jsx(CaloriesCalculator, {});
    case "geometry":
      return /* @__PURE__ */ jsx(GeometryCalculator, {});
  }
}
function HomeView() {
  const { t } = useApp();
  return /* @__PURE__ */ jsxs("div", { className: "animate-fade-in", children: [
    /* @__PURE__ */ jsxs("section", { className: "relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 px-6 py-16 text-center text-white sm:px-12 sm:py-20", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-10", style: { backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px)", backgroundSize: "24px 24px" } }),
      /* @__PURE__ */ jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold sm:text-5xl", children: t.hero.title }),
        /* @__PURE__ */ jsx("p", { className: "mx-auto mt-4 max-w-2xl text-base text-brand-50 sm:text-lg", children: t.hero.subtitle }),
        /* @__PURE__ */ jsx(
          "a",
          {
            href: calculatorPath("age"),
            className: "mt-8 inline-block rounded-xl bg-white px-8 py-3 font-semibold text-brand-700 shadow-lg transition hover:bg-brand-50",
            children: t.hero.cta
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", children: CALCULATORS.map((calc) => /* @__PURE__ */ jsxs(
      "a",
      {
        href: calculatorPath(calc.id),
        className: "group rounded-2xl border border-slate-200 bg-white p-6 text-start transition hover:border-brand-400 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:hover:border-brand-500",
        children: [
          /* @__PURE__ */ jsx("div", { className: "mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-2xl transition group-hover:bg-brand-100 dark:bg-brand-900/30 dark:group-hover:bg-brand-900/50", children: calc.icon }),
          /* @__PURE__ */ jsx("h2", { className: "text-lg font-bold text-slate-800 dark:text-white", children: t.calculators[calc.id].name }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-slate-500 dark:text-slate-400", children: t.calculators[calc.id].shortDesc })
        ]
      },
      calc.id
    )) })
  ] });
}
function CalculatorPage({ id }) {
  const { lang } = useApp();
  const articleSlug = getCalculatorArticleSlug(id);
  const article = getArticleBySlug(articleSlug, lang);
  return /* @__PURE__ */ jsxs("div", { className: "animate-fade-in", children: [
    /* @__PURE__ */ jsx(CalculatorView, { id }),
    article && /* @__PURE__ */ jsx(BlogArticleContent, { article })
  ] });
}
function AppContent() {
  const { theme, lang } = useApp();
  const [route, setRoute] = useState(
    () => parsePath(
      typeof window !== "undefined" ? window.__INITIAL_PATH__ ?? window.location.pathname : globalThis.__SSR_PATH__ ?? "/"
    )
  );
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);
  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);
  useEffect(() => {
    const onClick = (e) => {
      var _a;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (_a = e.target) == null ? void 0 : _a.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("#") || href.startsWith("blob:")) return;
      if (anchor.hasAttribute("download") || anchor.target === "_blank") return;
      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin) return;
      e.preventDefault();
      window.history.pushState({}, "", url.pathname);
      setRoute(parsePath(url.pathname));
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  useEffect(() => {
    cleanAddressBar();
    setCanonical(window.location.pathname, window.location.search);
  }, []);
  useEffect(() => {
    const meta = getRouteMeta(route);
    document.title = meta.title;
    setCanonical(window.location.pathname);
    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement("meta");
      descTag.setAttribute("name", "description");
      document.head.appendChild(descTag);
    }
    descTag.setAttribute("content", meta.description);
  }, [route]);
  const activeRoutePath = routeToPath(route);
  let content;
  if (route.name === "calculator") {
    content = /* @__PURE__ */ jsx(CalculatorPage, { id: route.id });
  } else if (route.name === "blog") {
    content = /* @__PURE__ */ jsx(BlogPage, {});
  } else if (route.name === "blog-article") {
    const article = getArticleBySlug(route.slug, lang);
    content = article ? /* @__PURE__ */ jsx(BlogArticlePage, { article }) : /* @__PURE__ */ jsx(BlogPage, {});
  } else if (route.name === "privacy") {
    content = /* @__PURE__ */ jsx(LegalPage, { content: getLegalContent("privacyPolicy", lang) });
  } else if (route.name === "terms") {
    content = /* @__PURE__ */ jsx(LegalPage, { content: getLegalContent("termsOfService", lang) });
  } else if (route.name === "about") {
    content = /* @__PURE__ */ jsx(LegalPage, { content: getLegalContent("aboutUs", lang) });
  } else if (route.name === "disclaimer") {
    content = /* @__PURE__ */ jsx(LegalPage, { content: getLegalContent("disclaimer", lang) });
  } else if (route.name === "contact") {
    content = /* @__PURE__ */ jsx(ContactPage, {});
  } else {
    content = /* @__PURE__ */ jsx(HomeView, {});
  }
  return /* @__PURE__ */ jsxs("div", { className: "flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950", children: [
    /* @__PURE__ */ jsx(Navbar, { activeRoute: activeRoutePath }),
    /* @__PURE__ */ jsx("main", { className: "mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8", children: content }),
    /* @__PURE__ */ jsx(Footer, {}),
    /* @__PURE__ */ jsx(CookieConsentBanner, {})
  ] });
}
function App() {
  return /* @__PURE__ */ jsx(AppProvider, { children: /* @__PURE__ */ jsx(AppContent, {}) });
}
function prerenderRoute(path) {
  globalThis.__SSR_PATH__ = path;
  const html = renderToString(/* @__PURE__ */ jsx(App, {}));
  const route = parsePath(path);
  const meta = getRouteMeta(route);
  return {
    path,
    canonical: canonicalPathForRoute(route),
    title: meta.title,
    description: meta.description,
    html
  };
}
function getPrerenderRoutes() {
  const calculators = [
    "/age-calculator",
    "/gpa-calculator",
    "/bmi-calculator",
    "/mortgage-calculator",
    "/compound-interest-calculator",
    "/loan-calculator",
    "/calorie-calculator",
    "/area-calculator"
  ];
  return ["/", "/blog", "/contact", "/disclaimer", ...calculators];
}
export {
  getPrerenderRoutes,
  prerenderRoute
};
//# sourceMappingURL=entry-prerender.js.map
