export type BMIClassification = 'underweight' | 'normal' | 'overweight' | 'obese';

export interface BMIResult {
  bmi: number;
  classification: BMIClassification;
  idealWeightMin: number;
  idealWeightMax: number;
}

export function calculateBMI(heightCm: number, weightKg: number): BMIResult {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const rounded = Math.round(bmi * 10) / 10;

  let classification: BMIClassification;
  if (rounded < 18.5) classification = 'underweight';
  else if (rounded < 25) classification = 'normal';
  else if (rounded < 30) classification = 'overweight';
  else classification = 'obese';

  const idealWeightMin = Math.round(18.5 * heightM * heightM * 10) / 10;
  const idealWeightMax = Math.round(24.9 * heightM * heightM * 10) / 10;

  return { bmi: rounded, classification, idealWeightMin, idealWeightMax };
}

export function imperialToMetric(feet: number, inches: number, lbs: number): { heightCm: number; weightKg: number } {
  const totalInches = feet * 12 + inches;
  const heightCm = totalInches * 2.54;
  const weightKg = lbs * 0.453592;
  return { heightCm, weightKg };
}
