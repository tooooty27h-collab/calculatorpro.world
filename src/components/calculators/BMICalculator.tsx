import { useState } from 'react';
import { useApp } from '../AppContext';
import { SEOContent } from '../SEOContent';
import { calculateBMI, imperialToMetric, type BMIResult } from '../../lib/bmi';

export function BMICalculator() {
  const { t } = useApp();
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [feet, setFeet] = useState('');
  const [inches, setInches] = useState('');
  const [lbs, setLbs] = useState('');
  const [result, setResult] = useState<BMIResult | null>(null);

  const handleCalculate = () => {
    if (unit === 'metric') {
      const h = parseFloat(heightCm);
      const w = parseFloat(weightKg);
      if (!h || !w) return;
      setResult(calculateBMI(h, w));
    } else {
      const f = parseFloat(feet) || 0;
      const i = parseFloat(inches) || 0;
      const p = parseFloat(lbs) || 0;
      if (!f && !i) return;
      const { heightCm, weightKg } = imperialToMetric(f, i, p);
      setResult(calculateBMI(heightCm, weightKg));
    }
  };

  const classColors: Record<string, string> = {
    underweight: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400',
    normal: 'text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400',
    overweight: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400',
    obese: 'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400',
  };

  const gaugePercent = result ? Math.min(100, Math.max(0, ((result.bmi - 15) / 25) * 100)) : 0;

  return (
    <div className="animate-fade-in">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">{t.bmi.title}</h1>

        <div className="mb-4">
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.bmi.unitSystem}</label>
          <div className="flex gap-2">
            <button onClick={() => setUnit('metric')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${unit === 'metric' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>
              {t.bmi.metric}
            </button>
            <button onClick={() => setUnit('imperial')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${unit === 'imperial' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>
              {t.bmi.imperial}
            </button>
          </div>
        </div>

        {unit === 'metric' ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.bmi.height} ({t.bmi.cm})</label>
              <input type="number" value={heightCm} onChange={(e) => setHeightCm(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.bmi.weight} ({t.bmi.kg})</label>
              <input type="number" value={weightKg} onChange={(e) => setWeightKg(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
            </div>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.bmi.feet}</label>
              <input type="number" value={feet} onChange={(e) => setFeet(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.bmi.inches}</label>
              <input type="number" value={inches} onChange={(e) => setInches(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.bmi.lbs}</label>
              <input type="number" value={lbs} onChange={(e) => setLbs(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
            </div>
          </div>
        )}

        <button onClick={handleCalculate}
          className="mt-4 rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700">
          {t.bmi.calculate}
        </button>

        {result && (
          <div className="mt-6">
            <div className="mb-4">
              <div className="mb-2 flex items-baseline justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">{t.bmi.yourBMI}</span>
                <span className="text-3xl font-bold text-slate-800 dark:text-white">{result.bmi}</span>
              </div>
              <div className="relative h-4 overflow-hidden rounded-full bg-gradient-to-r from-blue-400 via-green-400 via-amber-400 to-red-500">
                <div className="absolute top-0 h-full w-1 rounded-full bg-slate-800 shadow-md dark:bg-white" style={{ left: `${gaugePercent}%` }} />
              </div>
            </div>
            <div className={`rounded-xl p-4 ${classColors[result.classification]}`}>
              <div className="text-xs opacity-70">{t.bmi.classification}</div>
              <div className="mt-1 text-lg font-bold">{t.bmi.classifications[result.classification]}</div>
            </div>
            <div className="mt-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50">
              <div className="text-xs text-slate-500 dark:text-slate-400">{t.bmi.idealWeight}</div>
              <div className="mt-1 text-lg font-bold text-slate-700 dark:text-slate-200">
                {result.idealWeightMin} - {result.idealWeightMax} {t.bmi.kg}
              </div>
            </div>
          </div>
        )}
      </div>
      <SEOContent calculatorId="bmi" />
    </div>
  );
}
