export interface CompoundResult {
  futureValue: number;
  totalContributions: number;
  totalInterest: number;
  yearlyData: { year: number; balance: number }[];
}

export function calculateCompound(
  principal: number,
  monthlyContribution: number,
  annualRate: number,
  years: number,
): CompoundResult {
  const monthlyRate = annualRate / 100 / 12;
  const totalMonths = years * 12;
  const yearlyData: { year: number; balance: number }[] = [];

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
