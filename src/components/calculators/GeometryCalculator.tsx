import { useState } from 'react';
import { useApp } from '../AppContext';
import { SEOContent } from '../SEOContent';
import { calculateGeometry, type ShapeType, type GeometryResult } from '../../lib/geometry';

export function GeometryCalculator() {
  const { t } = useApp();
  const [shape, setShape] = useState<ShapeType>('rectangle');
  const [dims, setDims] = useState<Record<string, number>>({ length: 0, width: 0 });
  const [result, setResult] = useState<GeometryResult | null>(null);

  const shapes: ShapeType[] = ['rectangle', 'triangle', 'circle', 'trapezoid', 'parallelogram', 'square'];

  const shapeFields: Record<ShapeType, { key: string; label: string }[]> = {
    rectangle: [{ key: 'length', label: t.geometry.length }, { key: 'width', label: t.geometry.width }],
    triangle: [{ key: 'base', label: t.geometry.base }, { key: 'height', label: t.geometry.height }, { key: 'sideA', label: t.geometry.sideA }, { key: 'sideB', label: t.geometry.sideB }],
    circle: [{ key: 'radius', label: t.geometry.radius }],
    trapezoid: [{ key: 'sideA', label: t.geometry.sideA }, { key: 'sideB', label: t.geometry.sideB }, { key: 'height', label: t.geometry.height }, { key: 'length', label: t.geometry.length }, { key: 'width', label: t.geometry.width }],
    parallelogram: [{ key: 'base', label: t.geometry.base }, { key: 'height', label: t.geometry.height }, { key: 'sideA', label: t.geometry.sideA }],
    square: [{ key: 'side', label: t.geometry.side }],
  };

  const handleShapeChange = (s: ShapeType) => {
    setShape(s);
    const newDims: Record<string, number> = {};
    shapeFields[s].forEach((f) => { newDims[f.key] = 0; });
    setDims(newDims);
    setResult(null);
  };

  const handleCalculate = () => {
    setResult(calculateGeometry(shape, dims));
  };

  return (
    <div className="animate-fade-in">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">{t.geometry.title}</h1>

        <div className="mb-4">
          <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{t.geometry.selectShape}</label>
          <div className="flex flex-wrap gap-2">
            {shapes.map((s) => (
              <button key={s} onClick={() => handleShapeChange(s)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${shape === s ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>
                {t.geometry[s]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shapeFields[shape].map((f) => (
            <div key={f.key}>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{f.label}</label>
              <input type="number" value={dims[f.key] || ''} onChange={(e) => setDims({ ...dims, [f.key]: parseFloat(e.target.value) || 0 })}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white" />
            </div>
          ))}
        </div>

        <button onClick={handleCalculate}
          className="mt-4 rounded-lg bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700">
          {t.geometry.calculate}
        </button>

        {result && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-brand-50 p-4 text-center dark:bg-brand-900/20">
              <div className="text-xs text-slate-500 dark:text-slate-400">{t.geometry.area}</div>
              <div className="mt-1 text-3xl font-bold text-brand-700 dark:text-brand-300">{result.area}</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 text-center dark:bg-slate-700/50">
              <div className="text-xs text-slate-500 dark:text-slate-400">{t.geometry.perimeter}</div>
              <div className="mt-1 text-3xl font-bold text-slate-700 dark:text-slate-200">{result.perimeter}</div>
            </div>
          </div>
        )}
      </div>
      <SEOContent calculatorId="geometry" />
    </div>
  );
}
