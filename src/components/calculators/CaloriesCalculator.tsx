import { useState } from 'react';
import { useApp } from '../AppContext';
import { SEOContent } from '../SEOContent';
import { calculateCalories, type Gender, type ActivityLevel, type Goal, type CalorieResult } from '../../lib/calories';

export function CaloriesCalculator() {
  const { t } = useApp();
  const [gender, setGender] = useState<Gender>('male');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [activity, setActivity] = useState<ActivityLevel>('moderate');
  const [goal, setGoal] = useState<Goal>('maintain');
  const [result, setResult] = useState<CalorieResult | null>(null);

  const handleCalculate = () => {
    const a = parseInt(age) || 0;
    const w = parseFloat(weight) || 0;
    const h = parseFloat(height) || 0;
    if (!a || !w || !h) return;
    setResult(calculateCalories(gender, a, w, h, activity, goal));
  };

  const activityOptions: ActivityLevel[] = ['sedentary', 'light', 'moderate', 'active', 'veryActive'];
  const goalOptions: Goal[] = ['lose', 'maintain', 'gain'];

  return (
    <div className="animate-fade-in">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">{t.calories.title}</h1>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.calories.gender}</label>
            <div className="flex gap-2">
              <button onClick={() => setGender('male')}
                className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition ${gender === 'male' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>
                {t.calories.male}
              </button>
              <button onClick={() => setGender('female')}
                className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition ${gender === 'female' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>
                {t.calories.female}
              </button>
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.calories.age}</label>
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.calories.weight}</label>
            <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.calories.height}</label>
            <input type="number" value={height} onChange={(e) => setHeight(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.calories.activityLevel}</label>
            <select value={activity} onChange={(e) => setActivity(e.target.value as ActivityLevel)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white">
              {activityOptions.map((a) => (
                <option key={a} value={a}>{t.calories.activityLevels[a]}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.calories.goal}</label>
            <select value={goal} onChange={(e) => setGoal(e.target.value as Goal)}
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white">
              {goalOptions.map((g) => (
                <option key={g} value={g}>{t.calories.goals[g]}</option>
              ))}
            </select>
          </div>
        </div>

        <button onClick={handleCalculate}
          className="mt-4 rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700">
          {t.calories.calculate}
        </button>

        {result && (
          <div className="mt-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-brand-50 p-4 text-center dark:bg-brand-900/20">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.calories.dailyCalories}</div>
                <div className="mt-1 text-3xl font-bold text-brand-700 dark:text-brand-300">{result.dailyCalories} kcal</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 text-center dark:bg-slate-700/50">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.calories.tdee}</div>
                <div className="mt-1 text-2xl font-bold text-slate-700 dark:text-slate-200">{result.tdee} kcal</div>
              </div>
            </div>
            <div className="mt-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-700/50">
              <div className="text-xs text-slate-500 dark:text-slate-400">{t.calories.bmr}</div>
              <div className="mt-1 text-lg font-bold text-slate-700 dark:text-slate-200">{result.bmr} kcal</div>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-red-50 p-4 text-center dark:bg-red-900/20">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.calories.protein}</div>
                <div className="mt-1 text-xl font-bold text-red-700 dark:text-red-400">{result.protein}g</div>
              </div>
              <div className="rounded-xl bg-amber-50 p-4 text-center dark:bg-amber-900/20">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.calories.carbs}</div>
                <div className="mt-1 text-xl font-bold text-amber-700 dark:text-amber-400">{result.carbs}g</div>
              </div>
              <div className="rounded-xl bg-blue-50 p-4 text-center dark:bg-blue-900/20">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.calories.fats}</div>
                <div className="mt-1 text-xl font-bold text-blue-700 dark:text-blue-400">{result.fats}g</div>
              </div>
            </div>
          </div>
        )}
      </div>
      <SEOContent calculatorId="calories" />
    </div>
  );
}
