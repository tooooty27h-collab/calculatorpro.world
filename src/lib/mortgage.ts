export interface MortgageResult {
  monthlyPayment: number;
  totalInterest: number;
  totalPaid: number;
  loanAmount: number;
  schedule: AmortizationEntry[];
}

export interface AmortizationEntry {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

export function calculateMortgage(
  propertyPrice: number,
  downPayment: number,
  annualRate: number,
  years: number,
): MortgageResult {
  const loanAmount = propertyPrice - downPayment;
  const monthlyRate = annualRate / 100 / 12;
  const numPayments = years * 12;

  let monthlyPayment: number;
  if (monthlyRate === 0) {
    monthlyPayment = loanAmount / numPayments;
  } else {
    monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
  }

  const schedule: AmortizationEntry[] = [];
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
      balance: Math.max(0, balance),
    });
  }

  const totalPaid = monthlyPayment * numPayments;
  const totalInterest = totalPaid - loanAmount;

  return {
    monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPaid: Math.round(totalPaid * 100) / 100,
    loanAmount,
    schedule,
  };
}
