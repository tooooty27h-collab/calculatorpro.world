import { useState } from 'react';
import { useApp } from '../AppContext';
import { SEOContent } from '../SEOContent';
import { calculateLoan, type LoanResult } from '../../lib/loan';

export function LoanCalculator() {
  const { t } = useApp();
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [term, setTerm] = useState('60');
  const [termUnit, setTermUnit] = useState<'months' | 'years'>('months');
  const [result, setResult] = useState<LoanResult | null>(null);

  const handleCalculate = () => {
    const a = parseFloat(amount) || 0;
    const r = parseFloat(rate) || 0;
    const tm = parseInt(term) || 1;
    const months = termUnit === 'years' ? tm * 12 : tm;
    if (a <= 0) return;
    setResult(calculateLoan(a, r, months));
  };

  const fmt = (n: number) => n.toLocaleString(undefined, { maximumFractionDigits: 2 });

  return (
    <div className="animate-fade-in">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">{t.loan.title}</h1>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.loan.loanAmount}</label>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.loan.interestRate}</label>
            <input type="number" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.loan.loanTerm}</label>
            <input type="number" value={term} onChange={(e) => setTerm(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Type</label>
            <div className="flex gap-2">
              <button onClick={() => setTermUnit('months')}
                className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition ${termUnit === 'months' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>
                {t.loan.months}
              </button>
              <button onClick={() => setTermUnit('years')}
                className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition ${termUnit === 'years' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>
                {t.loan.years}
              </button>
            </div>
          </div>
        </div>

        <button onClick={handleCalculate}
          className="mt-4 rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700">
          {t.loan.calculate}
        </button>

        {result && (
          <div className="mt-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-brand-50 p-4 dark:bg-brand-900/20">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.loan.monthlyPayment}</div>
                <div className="mt-1 text-xl font-bold text-brand-700 dark:text-brand-300">{fmt(result.monthlyPayment)}</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.loan.totalPayment}</div>
                <div className="mt-1 text-xl font-bold text-slate-700 dark:text-slate-200">{fmt(result.totalPayment)}</div>
              </div>
              <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-900/20">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.loan.totalInterest}</div>
                <div className="mt-1 text-xl font-bold text-amber-700 dark:text-amber-400">{fmt(result.totalInterest)}</div>
              </div>
            </div>
            <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50">
              <div className="text-sm font-semibold text-slate-600 dark:text-slate-300">{t.loan.breakdown}</div>
              <div className="mt-2 flex h-6 overflow-hidden rounded-full">
                <div className="flex items-center justify-center bg-brand-500 text-xs font-medium text-white" style={{ width: `${(result.totalPayment - result.totalInterest) / result.totalPayment * 100}%` }}>
                  {Math.round((result.totalPayment - result.totalInterest) / result.totalPayment * 100)}%
                </div>
                <div className="flex items-center justify-center bg-amber-400 text-xs font-medium text-amber-900" style={{ width: `${result.totalInterest / result.totalPayment * 100}%` }}>
                  {Math.round(result.totalInterest / result.totalPayment * 100)}%
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <SEOContent calculatorId="loan" />
    </div>
  );
}
