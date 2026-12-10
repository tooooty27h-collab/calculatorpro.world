import { useState } from 'react';
import { useApp } from '../AppContext';
import { SEOContent } from '../SEOContent';
import { calculateCompound, type CompoundResult } from '../../lib/compound';

export function CompoundCalculator() {
  const { t } = useApp();
  const [principal, setPrincipal] = useState('');
  const [monthly, setMonthly] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('10');
  const [result, setResult] = useState<CompoundResult | null>(null);

  const handleCalculate = () => {
    const p = parseFloat(principal) || 0;
    const m = parseFloat(monthly) || 0;
    const r = parseFloat(rate) || 0;
    const y = parseInt(years) || 1;
    setResult(calculateCompound(p, m, r, y));
  };

  const fmt = (n: number) => n.toLocaleString(undefined, { maximumFractionDigits: 2 });
  const maxBalance = result?.yearlyData.length ? Math.max(...result.yearlyData.map((d: typeof result.yearlyData[number]) => d.balance)) : 1;

  return (
    <div className="animate-fade-in">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">{t.compound.title}</h1>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.compound.initialInvestment}</label>
            <input type="number" value={principal} onChange={(e) => setPrincipal(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.compound.monthlyContribution}</label>
            <input type="number" value={monthly} onChange={(e) => setMonthly(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.compound.annualRate}</label>
            <input type="number" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.compound.years}</label>
            <input type="number" value={years} onChange={(e) => setYears(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
        </div>

        <button onClick={handleCalculate}
          className="mt-4 rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700">
          {t.compound.calculate}
        </button>

        {result && (
          <div className="mt-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-brand-50 p-4 dark:bg-brand-900/20">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.compound.futureValue}</div>
                <div className="mt-1 text-xl font-bold text-brand-700 dark:text-brand-300">{fmt(result.futureValue)}</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.compound.totalContributions}</div>
                <div className="mt-1 text-xl font-bold text-slate-700 dark:text-slate-200">{fmt(result.totalContributions)}</div>
              </div>
              <div className="rounded-xl bg-green-50 p-4 dark:bg-green-900/20">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.compound.totalInterest}</div>
                <div className="mt-1 text-xl font-bold text-green-700 dark:text-green-400">{fmt(result.totalInterest)}</div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="mb-3 text-lg font-semibold text-slate-700 dark:text-slate-200">{t.compound.growthChart}</h3>
              <div className="space-y-1.5">
                {result.yearlyData.map((d: typeof result.yearlyData[number]) => (
                  <div key={d.year} className="flex items-center gap-3">
                    <span className="w-12 text-sm text-slate-500 dark:text-slate-400">{t.compound.year} {d.year}</span>
                    <div className="flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                      <div className="h-6 rounded-full bg-gradient-to-r from-brand-400 to-brand-600 transition-all" style={{ width: `${(d.balance / maxBalance) * 100}%` }} />
                    </div>
                    <span className="w-24 text-end text-sm font-medium text-slate-600 dark:text-slate-300">{fmt(d.balance)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      <SEOContent calculatorId="compound" />
    </div>
  );
}
