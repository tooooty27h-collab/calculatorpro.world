import { useState } from 'react';
import { useApp } from '../AppContext';
import { SEOContent } from '../SEOContent';
import { calculateAge, gregorianToHijri, hijriToGregorian, type AgeResult } from '../../lib/age';

export function AgeCalculator() {
  const { t } = useApp();
  const [birthDate, setBirthDate] = useState('');
  const [targetDate, setTargetDate] = useState(new Date().toISOString().split('T')[0]);
  const [result, setResult] = useState<AgeResult | null>(null);

  const [convMode, setConvMode] = useState<'g2h' | 'h2g'>('g2h');
  const [convInput, setConvInput] = useState('');
  const [convResult, setConvResult] = useState('');

  const handleCalculate = () => {
    if (!birthDate) return;
    const birth = new Date(birthDate);
    const target = new Date(targetDate);
    if (birth > target) return;
    setResult(calculateAge(birth, target));
  };

  const handleConvert = () => {
    if (!convInput) return;
    const parts = convInput.split('-').map(Number);
    if (convMode === 'g2h' && parts.length === 3) {
      const r = gregorianToHijri(parts[0], parts[1], parts[2]);
      setConvResult(`${r.day} / ${r.month} / ${r.year} H`);
    } else if (parts.length === 3) {
      const r = hijriToGregorian(parts[0], parts[1], parts[2]);
      setConvResult(`${r.day} / ${r.month} / ${r.year}`);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">{t.age.title}</h1>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.age.birthDate}</label>
            <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.age.targetDate}</label>
            <input type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
        </div>

        <button onClick={handleCalculate}
          className="mt-4 rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700">
          {t.age.calculate}
        </button>

        {result && (
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl bg-brand-50 p-4 dark:bg-brand-900/20">
              <div className="text-xs text-slate-500 dark:text-slate-400">{t.age.results.age}</div>
              <div className="mt-1 text-2xl font-bold text-brand-700 dark:text-brand-300">
                {result.years} {t.age.results.years}, {result.months} {t.age.results.months}, {result.days} {t.age.results.days}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50">
              <div className="text-xs text-slate-500 dark:text-slate-400">{t.age.results.totalDays}</div>
              <div className="mt-1 text-xl font-bold text-slate-700 dark:text-slate-200">{result.totalDays.toLocaleString()}</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50">
              <div className="text-xs text-slate-500 dark:text-slate-400">{t.age.results.totalWeeks}</div>
              <div className="mt-1 text-xl font-bold text-slate-700 dark:text-slate-200">{result.totalWeeks.toLocaleString()}</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50">
              <div className="text-xs text-slate-500 dark:text-slate-400">{t.age.results.totalMonths}</div>
              <div className="mt-1 text-xl font-bold text-slate-700 dark:text-slate-200">{result.totalMonths.toLocaleString()}</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50">
              <div className="text-xs text-slate-500 dark:text-slate-400">{t.age.results.birthWeekday}</div>
              <div className="mt-1 text-xl font-bold text-slate-700 dark:text-slate-200">{t.age.weekdays[result.birthWeekday]}</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50">
              <div className="text-xs text-slate-500 dark:text-slate-400">{t.age.results.daysToBirthday}</div>
              <div className="mt-1 text-xl font-bold text-slate-700 dark:text-slate-200">{result.daysToBirthday}</div>
            </div>
            <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-900/20">
              <div className="text-xs text-slate-500 dark:text-slate-400">{t.age.results.zodiacSign}</div>
              <div className="mt-1 text-lg font-bold text-amber-700 dark:text-amber-300">{t.age.zodiacs[result.zodiacIndex]}</div>
            </div>
          </div>
        )}

        <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-700">
          <h3 className="mb-4 text-lg font-semibold text-slate-700 dark:text-slate-200">{t.age.hijriConverter.title}</h3>
          <div className="flex gap-2 mb-4">
            <button onClick={() => setConvMode('g2h')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${convMode === 'g2h' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>
              {t.age.hijriConverter.fromGregorian}
            </button>
            <button onClick={() => setConvMode('h2g')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${convMode === 'h2g' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>
              {t.age.hijriConverter.fromHijri}
            </button>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1">
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">
                {convMode === 'g2h' ? t.age.hijriConverter.gregorianDate : t.age.hijriConverter.hijriDate}
              </label>
              <input type="text" value={convInput} onChange={(e) => setConvInput(e.target.value)} placeholder="YYYY-MM-DD"
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
            </div>
            <button onClick={handleConvert} className="rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700">
              {t.age.hijriConverter.convert}
            </button>
          </div>
          {convResult && (
            <div className="mt-4 rounded-xl bg-brand-50 p-4 dark:bg-brand-900/20">
              <div className="text-xs text-slate-500 dark:text-slate-400">{t.age.hijriConverter.result}</div>
              <div className="mt-1 text-xl font-bold text-brand-700 dark:text-brand-300">{convResult}</div>
            </div>
          )}
        </div>
      </div>
      <SEOContent calculatorId="age" />
    </div>
  );
}
