import { useState } from 'react';
import { useApp } from '../AppContext';
import { SEOContent } from '../SEOContent';
import { calculateMortgage, type MortgageResult } from '../../lib/mortgage';

export function MortgageCalculator() {
  const { t } = useApp();
  const [price, setPrice] = useState('');
  const [downPayment, setDownPayment] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('30');
  const [result, setResult] = useState<MortgageResult | null>(null);

  const handleCalculate = () => {
    const p = parseFloat(price) || 0;
    const d = parseFloat(downPayment) || 0;
    const r = parseFloat(rate) || 0;
    const y = parseInt(years) || 1;
    if (p <= 0) return;
    setResult(calculateMortgage(p, d, r, y));
  };

  const fmt = (n: number) => n.toLocaleString(undefined, { maximumFractionDigits: 2 });

  return (
    <div className="animate-fade-in">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">{t.mortgage.title}</h1>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.mortgage.propertyPrice}</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.mortgage.downPayment}</label>
            <input type="number" value={downPayment} onChange={(e) => setDownPayment(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.mortgage.interestRate}</label>
            <input type="number" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.mortgage.loanTerm} ({t.mortgage.years})</label>
            <input type="number" value={years} onChange={(e) => setYears(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
        </div>

        <button onClick={handleCalculate}
          className="mt-4 rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700">
          {t.mortgage.calculate}
        </button>

        {result && (
          <div className="mt-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl bg-brand-50 p-4 dark:bg-brand-900/20">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.mortgage.monthlyPayment}</div>
                <div className="mt-1 text-xl font-bold text-brand-700 dark:text-brand-300">{fmt(result.monthlyPayment)}</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.mortgage.loanAmount}</div>
                <div className="mt-1 text-xl font-bold text-slate-700 dark:text-slate-200">{fmt(result.loanAmount)}</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.mortgage.totalInterest}</div>
                <div className="mt-1 text-xl font-bold text-slate-700 dark:text-slate-200">{fmt(result.totalInterest)}</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.mortgage.totalPaid}</div>
                <div className="mt-1 text-xl font-bold text-slate-700 dark:text-slate-200">{fmt(result.totalPaid)}</div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="mb-3 text-lg font-semibold text-slate-700 dark:text-slate-200">{t.mortgage.amortization}</h3>
              <div className="max-h-80 overflow-auto rounded-xl border border-slate-200 dark:border-slate-700">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-slate-100 dark:bg-slate-700">
                    <tr>
                      <th className="px-3 py-2 text-start font-semibold text-slate-600 dark:text-slate-300">{t.mortgage.month}</th>
                      <th className="px-3 py-2 text-start font-semibold text-slate-600 dark:text-slate-300">{t.mortgage.principal}</th>
                      <th className="px-3 py-2 text-start font-semibold text-slate-600 dark:text-slate-300">{t.mortgage.interest}</th>
                      <th className="px-3 py-2 text-start font-semibold text-slate-600 dark:text-slate-300">{t.mortgage.balance}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.schedule.map((row: typeof result.schedule[number]) => (
                      <tr key={row.month} className="border-t border-slate-100 dark:border-slate-700">
                        <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{row.month}</td>
                        <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{fmt(row.principal)}</td>
                        <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{fmt(row.interest)}</td>
                        <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{fmt(row.balance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
      <SEOContent calculatorId="mortgage" />
    </div>
  );
}
