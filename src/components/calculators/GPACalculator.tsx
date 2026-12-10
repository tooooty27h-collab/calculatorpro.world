import { useState } from 'react';
import { useApp } from '../AppContext';
import { SEOContent } from '../SEOContent';
import { calculateGPA, GRADE_POINTS, type Course } from '../../lib/gpa';

export function GPACalculator() {
  const { t } = useApp();
  const [courses, setCourses] = useState<Course[]>([
    { id: '1', name: '', credits: 3, grade: 'A' },
  ]);

  const addCourse = () => {
    setCourses([...courses, { id: Date.now().toString(), name: '', credits: 3, grade: 'A' }]);
  };

  const removeCourse = (id: string) => {
    setCourses(courses.filter((c) => c.id !== id));
  };

  const updateCourse = (id: string, field: keyof Course, value: string | number) => {
    setCourses(courses.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  };

  const { gpa, totalCredits } = calculateGPA(courses);
  const gradeKeys = Object.keys(GRADE_POINTS);

  return (
    <div className="animate-fade-in">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">{t.gpa.title}</h1>

        <div className="space-y-3">
          <div className="hidden grid-cols-12 gap-2 text-xs font-semibold text-slate-500 sm:grid dark:text-slate-400">
            <div className="col-span-5">{t.gpa.courseName}</div>
            <div className="col-span-2">{t.gpa.credits}</div>
            <div className="col-span-3">{t.gpa.grade}</div>
            <div className="col-span-2"></div>
          </div>
          {courses.map((course) => (
            <div key={course.id} className="grid grid-cols-12 gap-2">
              <input
                type="text"
                value={course.name}
                onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                placeholder={t.gpa.courseName}
                className="col-span-12 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-brand-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white sm:col-span-5"
              />
              <input
                type="number"
                value={course.credits}
                min={1}
                onChange={(e) => updateCourse(course.id, 'credits', parseInt(e.target.value) || 0)}
                className="col-span-4 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-brand-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white sm:col-span-2"
              />
              <select
                value={course.grade}
                onChange={(e) => updateCourse(course.id, 'grade', e.target.value)}
                className="col-span-5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-brand-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white sm:col-span-3"
              >
                {gradeKeys.map((g) => (
                  <option key={g} value={g}>{t.gpa.grades[g]}</option>
                ))}
              </select>
              <button
                onClick={() => removeCourse(course.id)}
                className="col-span-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 sm:col-span-2"
              >
                {t.gpa.removeCourse}
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={addCourse}
          className="mt-4 rounded-lg border-2 border-dashed border-brand-300 px-6 py-2.5 text-sm font-semibold text-brand-600 transition hover:border-brand-500 hover:bg-brand-50 dark:border-brand-700 dark:text-brand-400 dark:hover:bg-brand-900/20"
        >
          + {t.gpa.addCourse}
        </button>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-brand-50 p-4 text-center dark:bg-brand-900/20">
            <div className="text-xs text-slate-500 dark:text-slate-400">{t.gpa.semesterGPA}</div>
            <div className="mt-1 text-3xl font-bold text-brand-700 dark:text-brand-300">{gpa.toFixed(2)}</div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 text-center dark:bg-slate-700/50">
            <div className="text-xs text-slate-500 dark:text-slate-400">{t.gpa.cumulativeGPA}</div>
            <div className="mt-1 text-3xl font-bold text-slate-700 dark:text-slate-200">{gpa.toFixed(2)}</div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 text-center dark:bg-slate-700/50">
            <div className="text-xs text-slate-500 dark:text-slate-400">{t.gpa.totalCredits}</div>
            <div className="mt-1 text-3xl font-bold text-slate-700 dark:text-slate-200">{totalCredits}</div>
          </div>
        </div>
      </div>
      <SEOContent calculatorId="gpa" />
    </div>
  );
}
